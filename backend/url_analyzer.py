import re
from urllib.parse import urlparse

SUSPICIOUS_TLDS = (
    ".xyz", ".top", ".info", ".club", ".online",
    ".site", ".tk", ".ml", ".ga", ".cf", ".gq", ".icu"
)

IMPERSONATED_BRANDS = (
    "combank", "boc", "sampath", "hnb", "dialog", "mobitel",
    "slpost", "daraz", "paypal", "netflix", "whatsapp", "facebook"
)


def analyze_url(raw_url: str) -> dict:
    url = raw_url.strip()
    target = url if url.startswith(("http://", "https://")) else f"http://{url}"
    parsed = urlparse(target)
    domain = parsed.netloc.lower()

    score = 0
    reasons: list[str] = []

    if url.startswith("http://"):
        score += 25
        reasons.append("Uses an unencrypted HTTP link instead of secure HTTPS.")

    if re.match(r"^\d{1,3}(\.\d{1,3}){3}", domain):
        score += 45
        reasons.append("Uses a raw IP address instead of an official company website name.")

    for tld in SUSPICIOUS_TLDS:
        if domain.endswith(tld):
            score += 30
            reasons.append(f"Ends with '{tld}', a low-cost domain extension frequently used in scams.")
            break

    for brand in IMPERSONATED_BRANDS:
        official_domains = (f"{brand}.lk", f"{brand}.com", f"www.{brand}.lk", f"www.{brand}.com")
        if brand in domain and not domain.endswith(official_domains):
            score += 40
            reasons.append(f"Imitates a trusted brand name ('{brand}') on an unofficial website.")
            break

    if "@" in url or domain.count("-") >= 2 or len(url) > 75:
        score += 20
        reasons.append("Contains unusual symbols, multiple hyphens, or hidden redirection.")

    return {
        "score": min(score, 100),
        "reasons": reasons,
        "domain": domain,
    }