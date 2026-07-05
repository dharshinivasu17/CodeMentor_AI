# CodePilot AI — FastAPI Backend

Production-ready FastAPI backend for the CodePilot AI frontend.

## Stack
- FastAPI + Uvicorn
- Pydantic v2 models
- Google Gemini (`gemini-2.5-flash`) via `google-generativeai`
- MongoDB Atlas via `pymongo`

## Setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate           # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env                # then fill in GEMINI_API_KEY + MONGO_URI
uvicorn app:app --reload --port 8000
```

Server runs at `http://localhost:8000`. Interactive docs at `/docs`.

## Endpoints

All accept JSON, return JSON. CORS is open by default (configure via `CORS_ORIGINS`).

| Method | Path            | Body                                                              |
| ------ | --------------- | ----------------------------------------------------------------- |
| POST   | /api/review     | `{ code, language, action? }`                                     |
| POST   | /api/debug      | `{ error, language? }`                                            |
| POST   | /api/explain    | `{ code, language }`                                              |
| POST   | /api/chat       | `{ message, history?: [{role, content}] }`                        |
| POST   | /api/interview  | `{ language, company, difficulty, topic }`                        |
| POST   | /api/roadmap    | `{ level, language, company, hours_per_day }`                     |

Health check: `GET /health`.

## Folder structure

```
backend/
├── app.py                  # FastAPI entry, CORS, router mounting
├── requirements.txt
├── .env.example
├── routes/                 # HTTP endpoints
│   ├── review.py
│   ├── debug.py
│   ├── explain.py
│   ├── chat.py
│   ├── interview.py
│   └── roadmap.py
├── services/
│   └── gemini_service.py   # generate_response(prompt) wrapper
├── models/
│   └── schemas.py          # Pydantic request/response models
├── database/
│   ├── mongodb.py          # MongoClient + collections
│   └── crud.py             # reusable CRUD helpers
└── prompts/
    └── templates.py        # Prompt templates per endpoint
```

## Notes
- If `GEMINI_API_KEY` is missing, endpoints return a graceful mock response so the frontend keeps working.
- If `MONGO_URI` is missing, persistence is skipped silently (endpoints still respond).
- Deploy target: any Python host (Render, Railway, Fly.io, Cloud Run, EC2, etc.).