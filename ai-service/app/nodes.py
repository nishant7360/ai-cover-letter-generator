from dotenv import load_dotenv
from .prompts import resume_info_extractor_prompt,job_description_analysis_prompt,contextual_matching_prompt,cover_letter_generation_prompt,cover_letter_review_prompt
from .state import ApplicationState
from .llms import resume_structured_llm,jd_structured_llm,contextual_match_llm,cover_letter_gen_llm,cover_letter_review_llm
load_dotenv()

skill_aliases = {
    "ci pipelines": "ci/cd pipelines",
    "continuous integration": "ci/cd pipelines",
    "node js": "node.js",
    "nodejs": "node.js",
    "reactjs": "react",
    "react.js": "react",
    "expressjs": "express.js",
    "express": "express.js",
    "mongo": "mongodb",
    "postgres": "postgresql",
    "amazon web services": "aws"
}

def resume_analysis(state: ApplicationState):
    resume_text = state['resume_text']

    prompt = f"""
        {resume_info_extractor_prompt}

        Resume Text:
        {resume_text}
    """

    response = resume_structured_llm.invoke(prompt)

    return {"resume_profile": response}

def job_description_analysis(state: ApplicationState):
    jd = state['jd_text']

    prompt = f"""
        {job_description_analysis_prompt}

        Job description:
        {jd}
    """

    response = jd_structured_llm.invoke(prompt)

    return {"job_analysis": response}

def profile_matching(state: ApplicationState):
    resume_skills = state['resume_profile'].skills
    required_skills = state['job_analysis'].required_skills
    preferred_skills = state['job_analysis'].preferred_skills

    matches = match_skill(resume_skills, required_skills, preferred_skills)

    matching_required = matches["matching_required_skills"]
    missing_required = matches["missing_required_skills"]

    matching_preferred = matches["matching_preferred_skills"]
    missing_preferred = matches["missing_preferred_skills"]

    match_summary = (
        f"Required skills: {len(matching_required)}/{len(required_skills)} matched. "
        f"Preferred skills: {len(matching_preferred)}/{len(preferred_skills)} matched."
    )

    return {
        "matching_required_skills": matching_required,
        "missing_required_skills": missing_required,
        "matching_preferred_skills": matching_preferred,
        "missing_preferred_skills": missing_preferred,
        "match_summary": match_summary
    }


def contextual_matching(state: ApplicationState):
    resume_profile = state['resume_profile']
    job_analysis = state["job_analysis"]

    prompt = f"""
        {contextual_matching_prompt}

        Candidate Resume Profile:
            {resume_profile}

        Job Analysis:
            {job_analysis}
    """

    response = contextual_match_llm.invoke(prompt)

    return {
        "relevant_experience": response.relevant_experience,
        "relevant_projects": response.relevant_projects,
        "candidate_strengths": response.candidate_strengths,
        "experience_gaps": response.experience_gaps
    }

def cover_letter_generation(state: ApplicationState):
    resume_profile = state['resume_profile']
    job_analysis = state['job_analysis']

    matching_required_skills = state['matching_required_skills']
    missing_required_skills = state['missing_required_skills']
    matching_preferred_skills = state['matching_preferred_skills']
    missing_preferred_skills = state['missing_preferred_skills']
    match_summary = state['match_summary']

    relevant_experience = state['relevant_experience']
    relevant_projects = state['relevant_projects']
    candidate_strengths = state['candidate_strengths']
    experience_gaps = state['experience_gaps']

    final_prompt = f"""
        {cover_letter_generation_prompt}

        Resume Text:
        {state['resume_text']}

        Job Description:
        {state['jd_text']}

        Resume Profile:
        {resume_profile}

        Job Analysis:
        {job_analysis}

        Matching Required Skills:
        {matching_required_skills}

        Missing Required Skills:
        {missing_required_skills}

        Matching Preferred Skills:
        {matching_preferred_skills}

        Missing Preferred Skills:
        {missing_preferred_skills}

        Match Summary:
        {match_summary}

        Relevant Experience:
        {relevant_experience}

        Relevant Projects:
        {relevant_projects}

        Candidate Strengths:
        {candidate_strengths}

        Experience Gaps:
        {experience_gaps}

        Review Feedback:
        {state.get('review_feedback', '')}
    """

    response = cover_letter_gen_llm.invoke(final_prompt)
    return {
        "cover_letter": response.content
    }

def quality_review(state: ApplicationState):
    final_prompt = f"""
        {cover_letter_review_prompt}

        Resume Text:
        {state['resume_text']}

        Job Description:
        {state['jd_text']}

        Cover Letter:
        {state['cover_letter']}

        Resume Profile:
        {state['resume_profile']}

        Job Analysis:
        {state['job_analysis']}

        Matching Required Skills:
        {state['matching_required_skills']}

        Missing Required Skills:
        {state['missing_required_skills']}

        Matching Preferred Skills:
        {state['matching_preferred_skills']}

        Missing Preferred Skills:
        {state['missing_preferred_skills']}
    """

    response = cover_letter_review_llm.invoke(final_prompt)

    return {
        "review_result": response,
        "approved": response.decision == "APPROVED",
        "review_feedback": response.improvement_suggestions,
    }

def prepare_final_result(state: ApplicationState):
    review = state["review_result"]

    return {
        "final_result": {
            "cover_letter": state["cover_letter"],
            "review_score": review.overall_score,
            "review_status": review.decision,
            "retry_count": state["retry_count"],
            "match_summary": state["match_summary"]
        }
    }
    
def normalize_skill(skill):
    skill = skill.lower().strip()
    return skill_aliases.get(skill, skill)

def match_skill(resume_skills, required_skills, preferred_skills):
    matching_required = []
    missing_required = []

    matching_preferred = []
    missing_preferred = []

    for req_skill in required_skills:
        matched = False

        for skill in resume_skills:
            if normalize_skill(req_skill) == normalize_skill(skill):
                matching_required.append(req_skill)
                matched = True
                break

        if not matched:
            missing_required.append(req_skill)

    for pre_skill in preferred_skills:
        matched = False

        for skill in resume_skills:
            if normalize_skill(pre_skill) == normalize_skill(skill):
                matching_preferred.append(pre_skill)
                matched = True
                break

        if not matched:
            missing_preferred.append(pre_skill)

    return {
        "matching_required_skills": matching_required,
        "missing_required_skills": missing_required,
        "matching_preferred_skills": matching_preferred,
        "missing_preferred_skills": missing_preferred
    }
