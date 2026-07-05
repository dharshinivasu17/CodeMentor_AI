from typing import List, Optional
from pydantic import BaseModel, Field


# ---------- Review ----------
class ReviewRequest(BaseModel):
    code: str = Field(..., min_length=1)
    language: str = "Python"
    action: str = "review"  # review | optimize | complexity | tests | docs | comments


class ReviewResponse(BaseModel):
    ok: bool = True
    action: str
    language: str
    output: str
    time_complexity: Optional[str] = None
    space_complexity: Optional[str] = None


# ---------- Debug ----------
class DebugRequest(BaseModel):
    error: str = Field(..., min_length=1)
    language: Optional[str] = None


class DebugResponse(BaseModel):
    ok: bool = True
    severity: str = "medium"
    cause: str
    root_cause: str
    fix: str
    fixed_code: Optional[str] = None
    prevention: str
    similar: List[str] = []


# ---------- Explain ----------
class ExplainRequest(BaseModel):
    code: str = Field(..., min_length=1)
    language: str = "Python"


class ExplainResponse(BaseModel):
    ok: bool = True
    explanation: str


# ---------- Chat ----------
class ChatMessage(BaseModel):
    role: str  # "user" | "ai"
    content: str


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1)
    history: List[ChatMessage] = []


class ChatResponse(BaseModel):
    ok: bool = True
    reply: str


# ---------- Interview ----------
class InterviewRequest(BaseModel):
    language: str = "Python"
    company: str = "Google"
    difficulty: str = "Medium"
    topic: str = "Arrays"


class InterviewQuestion(BaseModel):
    id: str
    title: str
    prompt: str
    difficulty: str
    topic: str
    company: str
    complexity: str


class InterviewResponse(BaseModel):
    ok: bool = True
    questions: List[InterviewQuestion]


# ---------- Roadmap ----------
class RoadmapRequest(BaseModel):
    level: str = "Intermediate"
    language: str = "Python"
    company: str = "Google"
    hours_per_day: int = 3


class RoadmapTask(BaseModel):
    title: str
    done: bool = False


class RoadmapWeek(BaseModel):
    week: str
    title: str
    tasks: List[RoadmapTask]


class RoadmapResponse(BaseModel):
    ok: bool = True
    estimated_weeks: int
    weeks: List[RoadmapWeek]