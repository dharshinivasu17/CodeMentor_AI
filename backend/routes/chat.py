from fastapi import APIRouter

from models.schemas import ChatRequest, ChatResponse
from prompts.templates import SYSTEM_MENTOR, chat_prompt
from services.gemini_service import generate_response
from database.crud import insert_one

router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest) -> ChatResponse:
    history = [m.model_dump() for m in req.history]
    prompt = chat_prompt(req.message, history)
    text = generate_response(prompt, system=SYSTEM_MENTOR)

    insert_one("history", {
        "kind": "chat",
        "message": req.message,
        "reply": text,
    })

    return ChatResponse(reply=text)