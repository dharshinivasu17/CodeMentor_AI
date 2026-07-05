"""Prompt templates for each endpoint.

Keep prompts here so wording tweaks don't require touching route code.
"""

SYSTEM_MENTOR = (
    "You are CodePilot AI, a senior software mentor. Give clear, concise, "
    "production-grade answers. Use Markdown. Prefer bullet points and code fences."
)


def review_prompt(code: str, language: str, action: str) -> str:
    return (
        f"Perform a {action} on the following {language} code.\n"
        "Include: summary, strengths, issues, suggested improvements, "
        "time & space complexity, and a rewritten version if useful.\n\n"
        f"```{language.lower()}\n{code}\n```"
    )


def debug_prompt(error: str, language: str | None) -> str:
    lang = f" ({language})" if language else ""
    return (
        f"Diagnose the following error{lang}. Return: probable cause, root cause, "
        "suggested fix, corrected code snippet, prevention tips, and similar errors.\n\n"
        f"```\n{error}\n```"
    )


def explain_prompt(code: str, language: str) -> str:
    return (
        f"Explain what the following {language} code does, step by step, "
        "in a way a junior developer can follow.\n\n"
        f"```{language.lower()}\n{code}\n```"
    )


def chat_prompt(message: str, history: list[dict]) -> str:
    convo = "\n".join(f"{m['role'].upper()}: {m['content']}" for m in history[-10:])
    return (
        f"{convo}\nUSER: {message}\n\n"
        "Reply as the AI mentor. Be helpful and use code fences where appropriate."
    )


def interview_prompt(language: str, company: str, difficulty: str, topic: str) -> str:
    return (
        f"Generate 4 {difficulty} interview coding questions for {company}, "
        f"topic '{topic}', in {language}. For each question return: title, "
        "prompt, complexity target. Format as a JSON array with keys "
        "title, prompt, complexity."
    )


def roadmap_prompt(level: str, language: str, company: str, hours: int) -> str:
    return (
        f"Create a personalized 6-week learning roadmap for a {level} learner "
        f"studying {language} targeting {company}, with {hours} hours/day available. "
        "Return 6 weekly milestones, each with 4 concrete tasks."
    )