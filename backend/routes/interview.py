import json
import uuid
from fastapi import APIRouter

from models.schemas import InterviewRequest, InterviewResponse, InterviewQuestion
from prompts.templates import SYSTEM_MENTOR, interview_prompt
from services.gemini_service import generate_response

router = APIRouter()


@router.post("/interview", response_model=InterviewResponse)
def interview(req: InterviewRequest) -> InterviewResponse:
    prompt = interview_prompt(req.language, req.company, req.difficulty, req.topic)
    text = generate_response(prompt, system=SYSTEM_MENTOR)

    questions = _try_parse_questions(text, req)
    if not questions:
        # Fallback so the frontend always renders something.
        questions = [
            InterviewQuestion(
                id=str(uuid.uuid4()),
                title=f"{req.topic} problem #{i + 1}",
                prompt=text[:280] if text else "AI-generated question placeholder.",
                difficulty=req.difficulty,
                topic=req.topic,
                company=req.company,
                complexity="Time O(n) · Space O(1)",
            )
            for i in range(4)
        ]

    return InterviewResponse(questions=questions)


def _try_parse_questions(text: str, req: InterviewRequest):
    try:
        start = text.find("[")
        end = text.rfind("]")
        if start == -1 or end == -1:
            return []
        raw = json.loads(text[start : end + 1])
        return [
            InterviewQuestion(
                id=str(uuid.uuid4()),
                title=item.get("title", "Untitled"),
                prompt=item.get("prompt", ""),
                difficulty=req.difficulty,
                topic=req.topic,
                company=req.company,
                complexity=item.get("complexity", "Time O(n)"),
            )
            for item in raw
        ]
    except Exception:
        return []