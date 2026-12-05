from fastapi import FastAPI,HTTPException
import logging
from pydantic import BaseModel

from app.graph import app


api = FastAPI()

class CoverLetterRequest(BaseModel):
    resume_text: str
    jd_text: str

@api.get("/health")
def health():
    return {
        "success": True,
        "message": "AI server running"
    }


@api.post("/generate")
def generate(request: CoverLetterRequest):
    try:
        initialState = {
            "resume_text": request.resume_text,
            "jd_text": request.jd_text,
            "retry_count": 0,
            "review_feedback": []
        }

        result = app.invoke(initialState)

        return {
            "success": True,
            "data": result["final_result"]
        }

    except Exception as e:
        logging.exception("Cover letter generation failed")

        raise HTTPException(
            status_code=500,
            detail="Cover letter generation failed"
        )