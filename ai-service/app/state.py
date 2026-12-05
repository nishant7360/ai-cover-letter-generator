from typing import TypedDict

class ApplicationState(TypedDict):
    resume_text: str
    jd_text: str

    resume_profile: dict
    job_analysis: dict

    matching_required_skills: list[str]
    missing_required_skills: list[str]
    matching_preferred_skills: list[str]
    missing_preferred_skills: list[str]
    match_summary: str

    relevant_experience: list[str]
    relevant_projects: list[str]
    candidate_strengths: list[str]
    experience_gaps: list[str]

    cover_letter: str
    review_result: dict
    review_feedback: list[str]
    approved: bool

    retry_count: int

    final_result: dict