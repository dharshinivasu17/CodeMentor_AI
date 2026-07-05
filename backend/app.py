import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

from routes import review, debug, explain, chat, interview, roadmap

app = FastAPI(
    title="CodePilot AI Backend",
    description="AI-powered coding mentor API (FastAPI + Gemini + MongoDB).",
    version="1.0.0",
)

origins_env = os.getenv("CORS_ORIGINS", "*")
origins = ["*"] if origins_env.strip() == "*" else [o.strip() for o in origins_env.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(review.router, prefix="/api", tags=["review"])
app.include_router(debug.router, prefix="/api", tags=["debug"])
app.include_router(explain.router, prefix="/api", tags=["explain"])
app.include_router(chat.router, prefix="/api", tags=["chat"])
app.include_router(interview.router, prefix="/api", tags=["interview"])
app.include_router(roadmap.router, prefix="/api", tags=["roadmap"])


@app.get("/")
def root():
    return {"name": "CodePilot AI Backend", "status": "ok", "docs": "/docs"}


@app.get("/health")
def health():
    return {"status": "healthy"}