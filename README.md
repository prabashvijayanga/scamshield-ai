# ScamShield AI

**EEI4370 – Computer Security Concepts Mini Project**  
*Theme: Cybersecurity for Everyone — Designing Accessible Security Solutions for Non-Technical Users*

## Overview
ScamShield AI is a privacy-first web application that helps non-technical users identify phishing SMS/WhatsApp messages, fraudulent emails, and malicious links. It combines a Scikit-learn machine learning classifier with social-engineering and URL heuristic inspection to deliver plain-English risk explanations and actionable next steps.

## Architecture
- **Frontend (`/frontend`):** Next.js 16, React, TypeScript, Tailwind CSS
- **Backend (`/backend`):** Python FastAPI, Scikit-learn (TF-IDF + Logistic Regression), modular URL & threat evaluation engine
- **Privacy Design:** Zero-storage server architecture; scan history is stored locally in the user's browser (`localStorage`).

## Local Setup

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python train_model.py
uvicorn main:app --reload --port 8000