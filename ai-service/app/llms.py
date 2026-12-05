from langchain_groq import ChatGroq
from .schemas import ResumeProfile, JobProfile,ContextualMatch,CoverLetterReview
from dotenv import load_dotenv

load_dotenv()

llm_big = ChatGroq(
    model="openai/gpt-oss-120b",
    temperature=0
)

llm_small = ChatGroq(
    model="openai/gpt-oss-20b",
    temperature=0,
)

resume_structured_llm = llm_small.with_structured_output(
    ResumeProfile,
    method="json_schema"
)

jd_structured_llm = llm_small.with_structured_output(JobProfile,method="json_schema")

contextual_match_llm = llm_big.with_structured_output(ContextualMatch,method="json_schema")

cover_letter_gen_llm = ChatGroq(
    model="openai/gpt-oss-120b",
    temperature=0.3
)

cover_letter_review_llm = llm_big.with_structured_output(
    CoverLetterReview,
    method="json_schema"
)