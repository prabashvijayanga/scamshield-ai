from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schemas import ScanRequest, ScanResponse
from threat_engine import ThreatEngine

app = FastAPI(title="ScamShield AI API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

engine = ThreatEngine()


@app.get("/")
def health_check():
    return {"status": "online", "service": "ScamShield AI Engine"}


@app.post("/api/scan", response_model=ScanResponse)
def scan_content(req: ScanRequest):
    return engine.evaluate(req.content, req.scan_type)