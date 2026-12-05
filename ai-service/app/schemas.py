from typing import Literal
from pydantic import BaseModel, Field

class ResumeProfile(BaseModel):
    name: str | None = None
    skills: list[str] = Field(default_factory=list)
    experience: list[str] = Field(default_factory=list)
    education: list[str] = Field(default_factory=list)
    projects: list[str] = Field(default_factory=list)


class JobProfile(BaseModel):
    job_title: str | None = None
    company_name: str | None = None
    required_skills: list[str] = Field(default_factory=list)
    preferred_skills : list[str] = Field(default_factory=list)
    responsibilities : list[str] = Field(default_factory=list)
    required_qualifications : list[str] = Field(default_factory=list)
    experience_requirements :  list[str] = Field(default_factory=list)
    preferred_qualifications: list[str] = Field(default_factory=list)
    preferred_experience_requirements: list[str] = Field(default_factory=list)


class ProfileMatch(BaseModel):
    matching_required_skills: list[str] = Field(default_factory=list)
    missing_required_skills: list[str] = Field(default_factory=list)
    matching_preferred_skills: list[str] = Field(default_factory=list)
    missing_preferred_skills: list[str] = Field(default_factory=list)


class ContextualMatch(BaseModel):
    relevant_experience: list[str] = Field(default_factory=list)
    relevant_projects: list[str] = Field(default_factory=list)
    candidate_strengths: list[str] = Field(default_factory=list)
    experience_gaps: list[str] = Field(default_factory=list)

class CriteriaScore(BaseModel):
    score: float
    feedback: str


class CriteriaScores(BaseModel):
    factual_accuracy: CriteriaScore
    jd_relevance: CriteriaScore
    qualification_accuracy: CriteriaScore
    professional_writing: CriteriaScore
    unsupported_claims: CriteriaScore


class ReviewIssue(BaseModel):
    category: Literal[
        "FACTUAL_ACCURACY",
        "JD_RELEVANCE",
        "QUALIFICATION_ACCURACY",
        "PROFESSIONAL_WRITING",
        "UNSUPPORTED_CLAIMS"
    ]
    severity: Literal["HIGH", "MEDIUM", "LOW"]
    claim: str
    explanation: str

class CoverLetterReview(BaseModel):
    overall_score: float
    decision: Literal["APPROVED", "NEEDS_REVISION", "REJECTED"]
    criteria_scores: CriteriaScores
    issues: list[ReviewIssue]
    strengths: list[str]
    improvement_suggestions: list[str]
    overall_score: float