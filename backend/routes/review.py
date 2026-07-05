from fastapi import APIRouter

from models.schemas import ReviewRequest, ReviewResponse
from prompts.templates import SYSTEM_MENTOR, review_prompt
from services.gemini_service import generate_response
from database.crud import insert_one

router = APIRouter()


@router.post("/review", response_model=ReviewResponse)
def review(req: ReviewRequest) -> ReviewResponse:
    prompt = review_prompt(req.code, req.language, req.action)
    text = generate_response(prompt, system=SYSTEM_MENTOR)

    insert_one("reviews", {
        "language": req.language,
        "action": req.action,
        "code": req.code,
        "output": text,
    })

    return ReviewResponse(
        action=req.action,
        language=req.language,
        output=text,
        time_complexity="O(n)",
        space_complexity="O(n)",
    )