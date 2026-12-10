# AI Cover Letter Generator

An AI-powered full-stack application that generates personalized, job-specific cover letters by analyzing a candidate's resume and a job description. It uses LangGraph to orchestrate structured information extraction, skill matching, contextual analysis, cover letter generation, and automated quality review with iterative refinement.

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-AI_Service-009688?logo=fastapi&logoColor=white)
![LangGraph](https://img.shields.io/badge/LangGraph-AI_Workflow-1C3C3C)
![Groq](https://img.shields.io/badge/Groq-LLM_Inference-F55036)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styling-06B6D4?logo=tailwindcss&logoColor=white)

## Features

- **Resume PDF processing:** Upload a resume and extract its text automatically.
- **Job description analysis:** Identify required and preferred skills and job requirements.
- **Skill matching:** Compare candidate skills against job requirements using normalized skill names.
- **Contextual matching:** Identify relevant experience, projects, strengths, and qualification gaps.
- **Personalized cover letters:** Generate professional letters tailored to the candidate and target role.
- **Automated quality review:** Evaluate factual accuracy, relevance, qualification accuracy, and writing quality.
- **Iterative refinement:** Automatically regenerate letters that fail review, with up to two internal retries.
- **Match summary:** Report required and preferred skill matches alongside the quality review result.
- **Request validation and rate limiting:** Restrict PDF uploads and control generation requests.
- **Stateless architecture:** No account or database required for generation.

## System Architecture

```mermaid
flowchart LR
    A[React Frontend] -->|Resume PDF + Job Description| B[Express Backend]
    B --> C[PDF Text Extraction]
    C -->|Resume Text + Job Description| D[FastAPI Service]
    D --> E[LangGraph Workflow]
    E <-->|LLM Inference| F[Groq API]
    E -->|Generated Letter + Review| D
    D --> B
    B --> A
```

The application separates the user interface, HTTP request handling, and AI orchestration into independent services. Express handles file uploads, validation, text extraction and communication with FastAPI. The Python service executes the LangGraph workflow and returns the final result.

## AI Workflow

```mermaid
flowchart TD
    A([Start]) --> B[Resume Analysis]
    A --> C[Job Description Analysis]
    B --> D[Skill Matching]
    C --> D
    D --> E[Contextual Matching]
    E --> F[Cover Letter Generation]
    F --> G[Quality Review]
    G --> H{Approved or retry limit reached?}
    H -->|Yes| I[Prepare Final Result]
    H -->|No| J[Increment Retry Count]
    J --> F
    I --> K([End])
```

| Stage | Responsibility |
| --- | --- |
| Resume analysis | Extract structured candidate information from resume text. |
| Job description analysis | Extract role details, skills and requirements. |
| Skill matching | Compare normalized required and preferred skills with candidate skills. |
| Contextual matching | Identify relevant projects, experience, strengths and gaps. |
| Cover letter generation | Produce a tailored letter using the available evidence. |
| Quality review | Check the generated letter and provide revision feedback when needed. |
| Final result | Return the letter, review score, status, retry count and match summary. |

The workflow combines deterministic matching with LLM-based reasoning. Resume and job description extraction can run in parallel, while conditional routing enables review-driven refinement. Each request starts with fresh state; a maximum of two retries allows up to three generation attempts. A review score is an AI assessment, not a guarantee of factual accuracy or hiring success.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, Axios |
| Backend | Node.js, Express.js, Multer, PDF.js (`pdfjs-dist`), express-rate-limit |
| AI service | Python, FastAPI, Uvicorn, LangGraph, LangChain, Pydantic |
| LLM provider | Groq, GPT-OSS models |

## Repository Structure

```text
ai-cover-letter-generator/
├── frontend/       # React user interface
├── backend/        # Express API and PDF processing
├── ai-service/     # FastAPI and LangGraph workflow
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js and npm (Node.js 22 recommended)
- Python 3.11 or compatible version
- Git
- A Groq API key from [Groq Console](https://console.groq.com/keys)

### 1. Clone the repository

```bash
git clone https://github.com/nishant7360/ai-cover-letter-generator.git
cd ai-cover-letter-generator
```

### 2. Start the AI service

```bash
cd ai-service
python -m venv venv
```

Activate the virtual environment:

```powershell
# Windows PowerShell
.\venv\Scripts\Activate.ps1
```

```bash
# macOS / Linux
source venv/bin/activate
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

If the requirements file is empty or incomplete, install the core dependencies:

```bash
python -m pip install fastapi uvicorn langgraph langchain-groq python-dotenv pydantic
```

Create `ai-service/.env` and configure your Groq credentials (use the variable names expected by the AI service):

```env
GROQ_API_KEY=your_groq_api_key
```

Start the server:

```bash
python -m uvicorn api:api --reload --port 8000
```

### 3. Start the Express backend

In a new terminal, from the repository root:

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
NODE_ENV=development
AI_SERVICE_URL=http://127.0.0.1:8000
```

```bash
npm run dev
```

### 4. Start the frontend

In another terminal, from the repository root:

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

```bash
npm run dev
```

Open **http://localhost:5173** in your browser. Keep all three services running. Ensure the Express CORS configuration allows the frontend origin. Never commit real API keys or `.env` files.

## Usage

1. Upload a text-based resume PDF (maximum 3 MB).
2. Paste the target job description.
3. Submit the form to generate a personalized cover letter.
4. Review the generated letter, skill match summary and quality assessment before using it in an application.

## API Reference

### Generate a cover letter

```http
POST /letter/cover-letter
Content-Type: multipart/form-data
```

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `resume` | File | Yes | Resume PDF, up to 3 MB. |
| `jdText` | String | Yes | Target job description. |

Example request:

```bash
curl -X POST http://localhost:5000/letter/cover-letter \
  -F "resume=@resume.pdf" \
  -F "jdText=Hiring a full-stack developer with React and Node.js experience."
```

Example response (illustrative):

```json
{
  "success": true,
  "data": {
    "cover_letter": "Dear Hiring Team, ...",
    "review_score": 8.8,
    "review_status": "APPROVED",
    "retry_count": 0,
    "match_summary": "Required skills: 6/9 matched. Preferred skills: 4/8 matched."
  }
}
```

`retry_count` indicates internal review-driven regenerations, not the number of requests available to the user.

### Internal AI service

```http
POST /generate
Content-Type: application/json
```

```json
{
  "resume_text": "Extracted resume text",
  "jd_text": "Target job description"
}
```

FastAPI also provides interactive API documentation at `http://127.0.0.1:8000/docs`.

## Limitations

- Scanned or image-only PDFs require OCR, which is not part of the current text extraction workflow.
- LLM responses can contain inaccuracies even after automated review. Users should verify all generated claims.
- Generation latency and availability depend on the LLM provider and the number of refinement attempts.
- Resume text is processed by the AI provider; avoid uploading confidential information without appropriate authorization.

## Author

**Nishant Yadav**

- GitHub: [@nishant7360](https://github.com/nishant7360)

If you find this project useful, consider giving the repository a star.
