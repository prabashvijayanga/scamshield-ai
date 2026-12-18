import re
import joblib
from schemas import ScanResponse
from url_analyzer import analyze_url

URGENCY_WORDS = (
    "urgent", "immediately", "suspended", "blocked", "24 hours", "act now",
    "final notice", "deactivated", "expire", "limited time", "hurry", "disconnected"
)
REWARD_WORDS = (
    "won", "winner", "cash prize", "free", "lucky draw", "reward", "gift",
    "claim now", "selected", "congratulations", "relief fund", "double your"
)
CREDENTIAL_WORDS = (
    "otp", "pin", "password", "kyc", "credit card", "bank account",
    "verify your", "nic number", "login", "processing fee", "cvv"
)


class ThreatEngine:
    def __init__(self, model_path: str = "scam_model.joblib"):
        try:
            self.model = joblib.load(model_path)
        except Exception:
            from train_model import train_and_save
            train_and_save()
            self.model = joblib.load(model_path)

    def evaluate(self, content: str, scan_type: str) -> ScanResponse:
        text = content.strip()
        reasons: list[str] = []

        if scan_type == "url":
            url_res = analyze_url(text)
            risk_score = url_res["score"]
            reasons.extend(url_res["reasons"])
            if risk_score == 0:
                risk_score = 12
                reasons.append("No known fake link patterns were found, though caution is always smart.")
        else:
            ml_prob = float(self.model.predict_proba([text])[0][1]) * 100
            text_lower = text.lower()
            heuristic_boost = 0

            if any(w in text_lower for w in URGENCY_WORDS):
                heuristic_boost += 15
                reasons.append("Creates false panic or urgency (e.g., claiming your account will be blocked).")

            if any(w in text_lower for w in REWARD_WORDS):
                heuristic_boost += 18
                reasons.append("Promises an unexpected cash prize, free data, or unrealistic reward.")

            if any(w in text_lower for w in CREDENTIAL_WORDS):
                heuristic_boost += 20
                reasons.append("Asks for sensitive personal details like an OTP, PIN, password, or fee.")

            urls_found = re.findall(
                r"(https?://[^\s]+|www\.[^\s]+|[a-zA-Z0-9-]+\.(?:xyz|top|info|tk|ml|online|site)[^\s]*)",
                text,
            )
            if urls_found:
                url_check = analyze_url(urls_found[0])
                heuristic_boost += max(15, int(url_check["score"] * 0.5))
                reasons.extend(url_check["reasons"])
                if not url_check["reasons"]:
                    reasons.append("Includes an external link asking you to leave the app and sign in.")

            if "do not share" in text_lower and not urls_found and not any(
                w in text_lower for w in ("suspended", "blocked", "click")
            ):
                risk_score = min(15, int(ml_prob * 0.3))
                reasons = ["Standard security alert reminding you NOT to share your one-time code."]
            else:
                risk_score = min(98, max(int(ml_prob), int(ml_prob * 0.65 + heuristic_boost)))

        return self._build_guidance(risk_score, reasons)

    def _build_guidance(self, risk_score: int, reasons: list[str]) -> ScanResponse:
        if not reasons:
            reasons.append("The message tone looks normal and does not use pressure tactics.")

        if risk_score >= 65:
            return ScanResponse(
                risk_score=risk_score,
                risk_level="High Risk",
                headline="Likely a Scam — Do Not Click or Reply",
                summary="This content shows strong signs of an online scam or phishing attempt.",
                reasons=reasons,
                recommendations=[
                    "Do not tap any links or download attached files.",
                    "Never share your OTP, bank PIN, password, or NIC number.",
                    "Call the official customer service number on the back of your bank card.",
                    "Block the sender and delete this message.",
                ],
                privacy_notice="Zero-Storage Verified: Checked in memory and never saved on our server.",
            )

        if risk_score >= 35:
            return ScanResponse(
                risk_score=risk_score,
                risk_level="Medium Risk",
                headline="Suspicious Signs — Verify Before Acting",
                summary="Some elements look unusual. Double-check the sender before taking action.",
                reasons=reasons,
                recommendations=[
                    "Do not use the link inside the message; open the official website yourself.",
                    "Ask a trusted family member or contact the company directly to verify.",
                    "Never send money or personal information until you are 100% sure.",
                ],
                privacy_notice="Zero-Storage Verified: Checked in memory and never saved on our server.",
            )

        return ScanResponse(
            risk_score=risk_score,
            risk_level="Low Risk",
            headline="Looks Safe — Standard Caution Applies",
            summary="No common scam patterns were detected in this message or link.",
            reasons=reasons,
            recommendations=[
                "Still keep your passwords and OTP codes private at all times.",
                "If someone asks for money unexpectedly, confirm with a phone call first.",
            ],
            privacy_notice="Zero-Storage Verified: Checked in memory and never saved on our server.",
        )