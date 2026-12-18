export type ScanType = "message" | "url" | "email";

export interface ScanResult {
  id?: string;
  timestamp?: string;
  scan_type: ScanType;
  input_preview: string;
  risk_score: number;
  risk_level: "High Risk" | "Medium Risk" | "Low Risk";
  headline: string;
  summary: string;
  reasons: string[];
  recommendations: string[];
  privacy_notice: string;
}

export const SAMPLE_INPUTS = [
  {
    id: "scam_sms",
    type: "message" as ScanType,
    label: "Fake Bank SMS",
    text: "URGENT: Your Commercial Bank account has been temporarily suspended due to incomplete KYC. Verify immediately at http://combank-lk-verify.xyz to avoid permanent block.",
  },
  {
    id: "scam_url",
    type: "url" as ScanType,
    label: "Suspicious Link",
    text: "http://dialog-free-50gb-reload.top/claim-now",
  },
  {
    id: "safe_msg",
    type: "message" as ScanType,
    label: "Safe Bank OTP",
    text: "Your OTP for BOC online banking login is 482910. Do not share this code with anyone. Valid for 3 minutes.",
  },
];