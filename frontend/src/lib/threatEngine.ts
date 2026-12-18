import { ScanResult, ScanType } from "../types/scan";

const SUSPICIOUS_TLDS = [
  ".xyz", ".top", ".info", ".club", ".online",
  ".site", ".tk", ".ml", ".ga", ".cf", ".gq", ".icu",
];

const IMPERSONATED_BRANDS = [
  "combank", "boc", "sampath", "hnb", "dialog", "mobitel",
  "slpost", "daraz", "paypal", "netflix", "whatsapp", "facebook",
];

const URGENCY_WORDS = [
  "urgent", "immediately", "suspended", "blocked", "24 hours", "act now",
  "final notice", "deactivated", "expire", "limited time", "hurry", "disconnected",
];

const REWARD_WORDS = [
  "won", "winner", "cash prize", "free", "lucky draw", "reward", "gift",
  "claim now", "selected", "congratulations", "relief fund", "double your",
];

const CREDENTIAL_WORDS = [
  "otp", "pin", "password", "kyc", "credit card", "bank account",
  "verify your", "nic number", "login", "processing fee", "cvv",
];

const SCAM_PHRASES = [
  "click the link", "click here", "verify your", "confirm identity",
  "redelivery fee", "work from home", "earn rs", "paid instantly",
  "payment failed", "reset password", "processing fee", "lucky draw",
  "double your usdt", "vip telegram", "tax refund", "accidentally sent",
];

function analyzeUrl(rawUrl: string): { score: number; reasons: string[] } {
  const url = rawUrl.trim();
  const target = /^https?:\/\//i.test(url) ? url : `http://${url}`;
  let domain = "";

  try {
    domain = new URL(target).hostname.toLowerCase();
  } catch {
    domain = target.replace(/^https?:\/\//i, "").split("/")[0].toLowerCase();
  }

  let score = 0;
  const reasons: string[] = [];

  if (url.toLowerCase().startsWith("http://")) {
    score += 25;
    reasons.push("Uses an unencrypted HTTP link instead of secure HTTPS.");
  }

  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(domain)) {
    score += 45;
    reasons.push("Uses a raw IP address instead of an official company website name.");
  }

  for (const tld of SUSPICIOUS_TLDS) {
    if (domain.endsWith(tld)) {
      score += 30;
      reasons.push(`Ends with '${tld}', a low-cost domain extension frequently used in scams.`);
      break;
    }
  }

  for (const brand of IMPERSONATED_BRANDS) {
    const official = [`${brand}.lk`, `${brand}.com`, `www.${brand}.lk`, `www.${brand}.com`];
    if (domain.includes(brand) && !official.includes(domain)) {
      score += 40;
      reasons.push(`Imitates a trusted brand name ('${brand}') on an unofficial website.`);
      break;
    }
  }

  const hyphenCount = (domain.match(/-/g) || []).length;
  if (url.includes("@") || hyphenCount >= 2 || url.length > 75) {
    score += 20;
    reasons.push("Contains unusual symbols, multiple hyphens, or hidden redirection.");
  }

  return { score: Math.min(score, 100), reasons };
}

export function evaluateThreat(content: string, scanType: ScanType): Omit<ScanResult, "scan_type" | "input_preview"> {
  const text = content.trim();
  const reasons: string[] = [];
  let riskScore = 0;

  if (scanType === "url") {
    const urlRes = analyzeUrl(text);
    riskScore = urlRes.score;
    reasons.push(...urlRes.reasons);
    if (riskScore === 0) {
      riskScore = 12;
      reasons.push("No known fake link patterns were found, though caution is always smart.");
    }
  } else {
    const lower = text.toLowerCase();
    let score = 10;

    const matchedPhrases = SCAM_PHRASES.filter((p) => lower.includes(p)).length;
    score += matchedPhrases * 18;

    if (URGENCY_WORDS.some((w) => lower.includes(w))) {
      score += 22;
      reasons.push("Creates false panic or urgency (e.g., claiming your account will be blocked).");
    }

    if (REWARD_WORDS.some((w) => lower.includes(w))) {
      score += 25;
      reasons.push("Promises an unexpected cash prize, free data, or unrealistic reward.");
    }

    if (CREDENTIAL_WORDS.some((w) => lower.includes(w))) {
      score += 25;
      reasons.push("Asks for sensitive personal details like an OTP, PIN, password, or fee.");
    }

    const urlMatch = text.match(
      /(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9-]+\.(?:xyz|top|info|tk|ml|online|site)[^\s]*)/i
    );
    if (urlMatch) {
      const urlCheck = analyzeUrl(urlMatch[0]);
      score += Math.max(18, Math.round(urlCheck.score * 0.6));
      reasons.push(...urlCheck.reasons);
      if (urlCheck.reasons.length === 0) {
        reasons.push("Includes an external link asking you to leave the app and sign in.");
      }
    }

    if (
      lower.includes("do not share") &&
      !urlMatch &&
      !["suspended", "blocked", "click"].some((w) => lower.includes(w))
    ) {
      riskScore = 12;
      reasons.length = 0;
      reasons.push("Standard security alert reminding you NOT to share your one-time code.");
    } else {
      riskScore = Math.min(98, score);
    }
  }

  if (reasons.length === 0) {
    reasons.push("The message tone looks normal and does not use pressure tactics.");
  }

  if (riskScore >= 65) {
    return {
      risk_score: riskScore,
      risk_level: "High Risk",
      headline: "Likely a Scam — Do Not Click or Reply",
      summary: "This content shows strong signs of an online scam or phishing attempt.",
      reasons,
      recommendations: [
        "Do not tap any links or download attached files.",
        "Never share your OTP, bank PIN, password, or NIC number.",
        "Call the official customer service number on the back of your bank card.",
        "Block the sender and delete this message.",
      ],
      privacy_notice: "Zero-Storage Verified: Checked in memory and never saved on our server.",
    };
  }

  if (riskScore >= 35) {
    return {
      risk_score: riskScore,
      risk_level: "Medium Risk",
      headline: "Suspicious Signs — Verify Before Acting",
      summary: "Some elements look unusual. Double-check the sender before taking action.",
      reasons,
      recommendations: [
        "Do not use the link inside the message; open the official website yourself.",
        "Ask a trusted family member or contact the company directly to verify.",
        "Never send money or personal information until you are 100% sure.",
      ],
      privacy_notice: "Zero-Storage Verified: Checked in memory and never saved on our server.",
    };
  }

  return {
    risk_score: riskScore,
    risk_level: "Low Risk",
    headline: "Looks Safe — Standard Caution Applies",
    summary: "No common scam patterns were detected in this message or link.",
    reasons,
    recommendations: [
      "Still keep your passwords and OTP codes private at all times.",
      "If someone asks for money unexpectedly, confirm with a phone call first.",
    ],
    privacy_notice: "Zero-Storage Verified: Checked in memory and never saved on our server.",
  };
}