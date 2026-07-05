from fastapi import APIRouter

from models.schemas import RoadmapRequest, RoadmapResponse, RoadmapWeek, RoadmapTask
from prompts.templates import SYSTEM_MENTOR, roadmap_prompt
from services.gemini_service import generate_response
from database.crud import insert_one

router = APIRouter()


@router.post("/roadmap", response_model=RoadmapResponse)
def roadmap(req: RoadmapRequest) -> RoadmapResponse:
    prompt = roadmap_prompt(req.level, req.language, req.company, req.hours_per_day)
    text = generate_response(prompt, system=SYSTEM_MENTOR)

    # Deterministic weekly skeleton, seeded with model output as week 1 notes.
    weekly_titles = [
        "Foundations & Fluency",
        "Data Structures Deep Dive",
        "Algorithms & Patterns",
        "System Design Basics",
        "Company-specific Practice",
        "Mock Interviews & Review",
    ]
    weeks = [
        RoadmapWeek(
            week=f"W{i + 1}",
            title=title,
            tasks=[
                RoadmapTask(title=f"{title} — task {j + 1}") for j in range(4)
            ],
        )
        for i, title in enumerate(weekly_titles)
    ]

    insert_one("roadmaps", {
        "level": req.level,
        "language": req.language,
        "company": req.company,
        "hours_per_day": req.hours_per_day,
        "ai_notes": text,
    })

    return RoadmapResponse(estimated_weeks=6, weeks=weeks)