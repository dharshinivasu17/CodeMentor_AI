from fastapi import APIRouter

from models.schemas import ExplainRequest, ExplainResponse
from prompts.templates import SYSTEM_MENTOR, explain_prompt
from services.gemini_service import generate_response

router = APIRouter()


@router.post("/explain", response_model=ExplainResponse)
def explain(req: ExplainRequest) -> ExplainResponse:
    prompt = explain_prompt(req.code, req.language)
    text = generate_response(prompt, system=SYSTEM_MENTOR)
    return ExplainResponse(explanation=text)