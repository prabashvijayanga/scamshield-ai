from typing import Literal
from pydantic import BaseModel, Field


class ScanRequest(BaseModel):
    content: str = Field(..., min_length=1, max_length=5000)
    scan_type: Literal["message", "url", "email"] = "message"


class ScanResponse(BaseModel):
    risk_score: int
    risk_level: Literal["High Risk", "Medium Risk", "Low Risk"]
    headline: str
    summary: str
    reasons: list[str]
    recommendations: list[str]
    privacy_notice: str