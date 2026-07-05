from fastapi import APIRouter

from models.schemas import DebugRequest, DebugResponse
from prompts.templates import SYSTEM_MENTOR, debug_prompt
from services.gemini_service import generate_response
from database.crud import insert_one

router = APIRouter()


@router.post("/debug", response_model=DebugResponse)
def debug(req: DebugRequest) -> DebugResponse:
    prompt = debug_prompt(req.error, req.language)
    text = generate_response(prompt, system=SYSTEM_MENTOR)

    insert_one("history", {"kind": "debug", "error": req.error, "output": text})

    return DebugResponse(
        severity="medium",
        cause="See diagnosis below.",
        root_cause=text,
        fix="See suggested fix in the diagnosis.",
        fixed_code=None,
        prevention="Add input validation and unit tests for edge cases.",
        similar=["NullReferenceException", "TypeError: NoneType", "KeyError"],
    )