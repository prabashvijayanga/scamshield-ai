import joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

# Training dataset: (text, label) -> 1 = Scam/Phishing, 0 = Safe
TRAINING_DATA = [
    # --- SCAM / PHISHING SAMPLES (1) ---
    ("Congratulations! You have won a cash prize of Rs. 100,000. Click the link below to claim your reward immediately.", 1),
    ("URGENT: Your Commercial Bank account has been temporarily suspended. Verify your KYC details now at http://combank-lk-verify.xyz", 1),
    ("BOC Alert: Your ATM card is blocked due to unusual activity. Update your OTP and PIN immediately: http://boc-online-sec.com", 1),
    ("Dear customer, your Sampath Vishwa account will be deactivated within 24 hours. Click here to confirm identity.", 1),
    ("You have been selected for a free Dialog 50GB data reload! Claim now before midnight: http://dialog-free-offer.top", 1),
    ("Sri Lanka Post: Your parcel could not be delivered due to incomplete address. Pay Rs. 250 redelivery fee at http://slpost-track.info", 1),
    ("Work from home and earn Rs. 15,000 daily! Like YouTube videos and get paid instantly via WhatsApp.", 1),
    ("Your Netflix payment failed. Update your credit card information immediately to avoid suspension.", 1),
    ("FINAL NOTICE: Unpaid electricity bill. Your CEB power connection will be disconnected tonight. Call or click link.", 1),
    ("Hi, I accidentally sent a 6-digit WhatsApp verification code to your number. Please send it back to me urgently!", 1),
    ("Claim your government relief fund of Rs. 25,000 today. Submit NIC number and bank account details here.", 1),
    ("Security Alert: Someone tried to login to your Facebook account from Russia. Reset password immediately via this link.", 1),
    ("Loan approved up to Rs. 500,000 with zero documents! Transfer Rs. 3,500 processing fee to release funds.", 1),
    ("HNB Online: Unauthorized transaction of LKR 45,000 detected. If not you, cancel immediately at http://hnb-alert.net", 1),
    ("You won an iPhone 16 Pro Max in our lucky draw! Pay only shipping charges to receive your gift.", 1),
    ("Exclusive crypto investment: Double your USDT in 48 hours guaranteed. Join our VIP Telegram group now.", 1),
    ("Your email storage is 99% full. Upgrade for free or lose incoming emails permanently. Click here.", 1),
    ("IRS / Tax Refund Notification: You are eligible for a tax refund. Enter your card details to receive payment.", 1),

    # --- SAFE / LEGITIMATE SAMPLES (0) ---
    ("Hi machan, are we meeting at OUSL Nawala tomorrow morning for the EEI4370 mini project discussion?", 0),
    ("Your OTP for BOC online banking login is 482910. Do not share this code with anyone. Valid for 3 minutes.", 0),
    ("Thank you for shopping at Keells Super. Your total bill is Rs. 3,450.00. Nexus points earned: 34.", 0),
    ("Dear Student, the deadline for submitting the EEI4370 Mini Project report via OULMS is 20th December 2026.", 0),
    ("Amma, I am on my way home from Horana town. Do you need me to bring anything from the pharmacy?", 0),
    ("Your Dialog broadband bill of Rs. 2,890.00 for November has been paid successfully. Thank you.", 0),
    ("Meeting reminder: Project sync scheduled at 4:00 PM today via Google Meet.", 0),
    ("Happy Birthday! Wishing you a wonderful year ahead filled with health and happiness.", 0),
    ("Your Uber ride with Kasun is arriving in 3 minutes in a white Suzuki Wagon R.", 0),
    ("Please find attached the lecture notes for Chapter 5: Cryptography and Network Security.", 0),
    ("Your parcel from Daraz has been handed over to our delivery rider and will arrive today.", 0),
    ("Hi, can you send me the PDF document we discussed yesterday when you are free?", 0),
    ("Reminder: Your dental appointment is confirmed for Saturday at 10:30 AM.", 0),
    ("Commercial Bank: LKR 5,000.00 debited from A/C ending 4521 at Cargills Food City. Avl Bal: LKR 42,150.00.", 0),
    ("Let's grab lunch at the canteen after the lab session finishes at 12:30.", 0),
    ("Your GitHub pull request #14 has been merged into the main branch.", 0),
]

def train_and_save():
    texts = [item[0] for item in TRAINING_DATA]
    labels = [item[1] for item in TRAINING_DATA]

    pipeline = Pipeline([
        ("tfidf", TfidfVectorizer(ngram_range=(1, 2), stop_words="english", lowercase=True)),
        ("clf", LogisticRegression(C=2.0, random_state=42))
    ])

    pipeline.fit(texts, labels)
    joblib.dump(pipeline, "scam_model.joblib")
    print("✅ ScamShield AI model trained and saved to scam_model.joblib")

if __name__ == "__main__":
    train_and_save()