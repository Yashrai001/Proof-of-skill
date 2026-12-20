# Implementation Plan: Proof-of-Skill

> **Product:** Proof-of-Skill — *Don't Just Claim Skills. Prove Them.*  
> **Primary Sources:** [PRD.md](./PRD.md) | [design/README.md](./design/README.md) | [design/proof_of_skill_design_system.md](./design/proof_of_skill_design_system.md)  
> **Developer Mode:** Solo Developer + AI Coding Agents  
> **Current Stage:** STAGE 2 — Frontend Development (5 / 12 pages implemented; Stage 3 backend pending)

---

## 1. Project Overview
**Proof-of-Skill** is an AI-powered career-readiness and skill-verification SaaS platform that evaluates students' actual technical capabilities through resume/JD analysis, adaptive AI interviews (text, voice, video), Docker-sandboxed coding challenges, code-defense sessions, and evidence-grounded resume generation.

## 2. Development Objectives
- Deliver a working, modular MVP at **₹0** cost using open-source tools and free-tier hosting.
- Maintain strict separation between `design/` references, `frontend/` (Stage 2), and `backend/` (Stage 3).
- Ensure every verified skill is backed by recorded `Evidence`—never by resume claims alone.

## 3. Confirmed Requirements from PRD
- **23 Functional Modules** (Landing Page through User Profile & Settings).
- **12 PostgreSQL Entities** (`users`, `resumes`, `skills`, `projects`, `job_descriptions`, `interviews`, `interview_responses`, `challenges`, `submissions`, `assessments`, `evidence`, `resume_suggestions`).
- **Local AI Stack:** Ollama (LLM), Faster-Whisper (STT), Piper (TTS) — zero mandatory paid APIs.
- **Docker Sandbox:** Python, C++, and Java execution with `--network=none`, memory/CPU limits, and timeouts.

## 4. Existing UI/UX Design Analysis
All 12 core screens are exported in `design/` as self-contained `code.html` files using Tailwind CSS, Google Fonts, and inline SVGs, governed by `design/proof_of_skill_design_system.md` (*precision minimalism*: `#FAFAFC` canvas, `#4F46E5` primary, `#059669` Verified, `#B45309` Partially Verified, `#DC2626` Missing/Error).  
*Missing sub-states:* Empty states, error modals, mic/camera permission prompts, and PDF export preview modals are not in `design/` and will be built in Stage 2 using the design system tokens.

## 5. Overall System Architecture

```mermaid
flowchart LR
    FE["Frontend (React.js + Tailwind)\nReact Flow | Monaco | WebRTC"] <-->|"REST JSON + JWT"| BE["Backend (FastAPI + Python)\nAuth | Services | Rubric Engine"]
    BE <--> PG[("PostgreSQL / Neon\n(SQLAlchemy ORM)")]
    BE <--> AI["Local AI Runtime\nOllama | Faster-Whisper | Piper"]
    BE <--> DK["Docker Sandbox\nPython / C++ / Java (--network=none)"]
```

## 6. Complete Proposed Project Folder Structure

```text
Proof-of-skill/
├── PRD.md
├── IMPLEMENTATION.md
├── .gitignore
├── design/                         # Read-only Google Stitch exports
├── frontend/                       # STAGE 2
│   ├── package.json
│   ├── tailwind.config.js
│   ├── .env.example
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── context/AuthContext.jsx
│       ├── services/api.js
│       ├── components/             # Layout, Navbar, Sidebar, StatusBadge, Modal, Loader
│       └── pages/                  # 12 Stitch-mapped pages
├── backend/                        # STAGE 3
│   ├── requirements.txt
│   ├── .env.example
│   ├── alembic/
│   ├── app/
│   │   ├── main.py
│   │   ├── core/                   # config.py, database.py, security.py
│   │   ├── models/                 # 12 SQLAlchemy models
│   │   ├── schemas/                # Pydantic schemas
│   │   ├── routers/                # FastAPI routers
│   │   └── services/               # ollama, whisper, piper, docker_runner, rubric_engine
│   └── tests/
└── docker/
    ├── python/Dockerfile
    ├── cpp/Dockerfile
    └── java/Dockerfile
```

## 7. Frontend Architecture and Development Plan (Stage 2)
- **Init:** Vite + React.js (JavaScript) + Tailwind CSS + `react-router-dom` + `reactflow` + `@monaco-editor/react`.
- **Screen Mapping:** `landing-page` -> `LandingPage.jsx`, `authentication` -> `AuthPage.jsx`, `dashboard` -> `DashboardPage.jsx`, `resume-analysis` -> `ResumeAnalysisPage.jsx`, `skill-graph` -> `SkillGraphPage.jsx`, `job-analyzer` -> `JobAnalyzerPage.jsx`, `ai-interview` -> `InterviewPage.jsx`, `coding-arena` -> `CodingArenaPage.jsx`, `code-defense` -> `CodeDefensePage.jsx`, `assessment-reports` -> `AssessmentReportsPage.jsx`, `resume-studio` -> `ResumeStudioPage.jsx`, `profile-settings` -> `ProfileSettingsPage.jsx`.
- **Integration Placeholders:** During Stage 2, `services/api.js` will expose typed async functions returning mock/placeholder responses so the entire UI can be verified before Stage 3 backend wiring.

## 8. Backend Architecture and Development Plan (Stage 3)
- **FastAPI App:** `app/main.py` with CORS middleware and `/api/*` routers.
- **Layers:** `routers/` (HTTP & Pydantic validation) -> `services/` (business logic, AI, Docker) -> `models/` (SQLAlchemy ORM).

## 9. Database Design and ER Diagram

```mermaid
erDiagram
    USERS ||--o{ RESUMES : uploads
    USERS ||--o{ SKILLS : has
    USERS ||--o{ JOB_DESCRIPTIONS : analyzes
    USERS ||--o{ INTERVIEWS : takes
    USERS ||--o{ SUBMISSIONS : submits
    USERS ||--o{ ASSESSMENTS : receives
    RESUMES ||--o{ PROJECTS : contains
    RESUMES ||--o{ RESUME_SUGGESTIONS : has
    JOB_DESCRIPTIONS ||--o{ INTERVIEWS : targets
    INTERVIEWS ||--o{ INTERVIEW_RESPONSES : includes
    CHALLENGES ||--o{ SUBMISSIONS : receives
    ASSESSMENTS ||--o{ EVIDENCE : generates
    SKILLS ||--o{ EVIDENCE : backed_by
    EVIDENCE ||--o{ RESUME_SUGGESTIONS : grounds
```

## 10. Authentication and Authorization Architecture
- Passwords hashed with `bcrypt`; HS256 JWT tokens issued on `/api/auth/login` and `/api/auth/register`.
- FastAPI `Depends(get_current_user)` protects all user routes; React `ProtectedRoute` redirects unauthenticated users to `/login`.

## 11. AI Integration Architecture
- **Ollama** (`http://localhost:11434`) handles resume analysis, JD extraction, interview questions/follow-ups, code-defense grading, and resume bullet suggestions.
- **Validation:** All Ollama responses use JSON-mode prompts validated by Pydantic; deterministic test pass rates are never overridden by AI scores.

## 12. Resume Processing Architecture
- Upload PDF/DOCX -> validate MIME & size -> extract text (`pypdf` / `python-docx`) -> Ollama extracts `Skills` (marked `unverified`, `confidence_score = 0`) and `Projects`.

## 13. Job Description Matching Architecture
- Store JD -> Ollama extracts required skills -> deterministic set diff + semantic normalization produces `Verified`, `Partially Verified`, `Unverified`, and `Missing` gap report.

## 14. Skill Graph and Evidence Architecture
- `GET /api/skills/graph` returns React Flow `nodes` (color-coded by `verification_status`) and `edges` linking skills, JDs, and `Evidence`.
- `confidence_score` (0–100) = Coding/Tests (40%) + Code Defense (30%) + Interview (30%).

## 15. AI Interview Architecture
- Multi-turn session (`interviews` + `interview_responses`): Ollama generates role/JD-specific questions and adaptive follow-ups based on prior answers.

## 16. Voice and Video Interview Architecture
- **Browser:** `getUserMedia` for webcam preview + `MediaRecorder` for audio capture (with text-only fallback).
- **Backend:** `Faster-Whisper` transcribes audio to text; `Piper` synthesizes AI questions to `.wav` audio.

## 17. Coding Arena Architecture
- `@monaco-editor/react` supporting Python, C++, and Java; "Run Sample" executes visible tests, "Submit" executes visible + hidden tests.

## 18. Secure Code Execution Architecture
- Ephemeral Docker containers (`docker run --rm --network=none --memory=128m --cpus=0.5`, 5s timeout).
- Untrusted code **never** runs on the FastAPI host; hidden test inputs are **never** exposed to the frontend.

## 19. Code-Defense Architecture
- Post-submission AI questioning about time/space complexity and edge cases in the user's actual submitted code; feeds into `Evidence`.

## 20. Assessment and Reporting Architecture
- Rubric-Based Evaluation Engine combines deterministic test results and AI rubric scores into immutable `Assessments` and `Evidence` rows.

## 21. Resume Studio Architecture
- Generates bullet suggestions strictly linked to `Evidence` rows; provides side-by-side diff editing and ATS-friendly PDF export.

## 22. API Design and Endpoint Planning
- **Auth:** `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- **Profile & Dashboard:** `GET/PUT /api/users/profile`, `GET /api/dashboard/summary`
- **Resumes:** `POST /api/resumes/upload`, `POST /api/resumes/{id}/analyze`, `PUT /api/resumes/{id}/draft`, `GET /api/resumes/{id}/export`
- **JDs & Skills:** `POST/GET /api/jds`, `GET /api/skills`, `GET /api/skills/gap`, `GET /api/skills/graph`
- **Interviews:** `POST /api/interviews/start`, `POST /api/interviews/{id}/respond`, `POST /api/interviews/{id}/audio-respond`, `GET /api/interviews/{id}/question-audio`, `POST /api/interviews/{id}/complete`
- **Arena & Defense:** `GET /api/challenges`, `POST /api/challenges/{id}/run`, `POST /api/challenges/{id}/submit`, `POST /api/submissions/{id}/defend/start`, `POST /api/submissions/{id}/defend/respond`
- **Assessments & Studio:** `GET /api/assessments`, `GET /api/assessments/{id}`, `POST /api/resume-studio/suggest`

## 23. Frontend-Backend Integration Strategy
- Stage 2 builds UI against `services/api.js` placeholders.
- Stage 3 replaces placeholders with live FastAPI calls one module at a time, verifying CORS, JWT headers, and error states.

## 24. Security and Privacy Requirements
- `bcrypt` password hashing, HS256 JWT, `.env` secrets (never committed), MIME/size upload checks, prompt-injection delimiters, and `--network=none` Docker isolation.

## 25. Testing Strategy
- **Stage 2 (Frontend):** Route navigation, form validation, responsive layout, and placeholder state checks.
- **Stage 3 (Backend):** `pytest` + `FastAPI TestClient` for auth, CRUD, rubric math, mocked Ollama JSON validation, and Docker timeout/network isolation tests.

## 26. Deployment Strategy (₹0 Budget)
- **Frontend:** Cloudflare Pages.
- **Database:** Neon PostgreSQL.
- **Backend:** Render free tier (note 15-min spin-down, 512 MB RAM).
- **Local AI & Docker:** Run on local/self-hosted machine (Render free tier cannot run Ollama, Faster-Whisper, or Docker-in-Docker).

## 27. Environment Configuration
- `backend/.env.example`: `DATABASE_URL`, `JWT_SECRET_KEY`, `JWT_ALGORITHM`, `ACCESS_TOKEN_EXPIRE_MINUTES`, `OLLAMA_BASE_URL`, `OLLAMA_MODEL`, `WHISPER_MODEL`, `PIPER_MODEL_PATH`.
- `frontend/.env.example`: `VITE_API_BASE_URL=http://localhost:8000/api`.

## 28. Technical Risks and Limitations
- **Local AI Hardware:** Requires ~8 GB+ RAM (16 GB recommended) for smooth 7B/8B Ollama + Faster-Whisper inference.
- **Free-Tier Hosting:** Render cold starts and no Docker-in-Docker.
- **AI Consistency:** Mitigated by Pydantic schema validation and deterministic test-case weighting.

## 29. Solo Developer Workflow
1. Work on **one feature/phase at a time**.
2. Test each module before moving forward.
3. Commit to Git regularly (`feat:`, `fix:`, `docs:`) to keep a runnable baseline.
4. Never modify unrelated working features without reason.

## 30. Development Roadmap (3 Stages)

### STAGE 1: Implementation Planning (Current)
- Inspect `PRD.md` and `design/`, finalize architecture, DB, APIs, and roadmap in `IMPLEMENTATION.md`.

### STAGE 2: Frontend Development (Build Order)
1. Initialize Vite + React + Tailwind (`proof_of_skill_design_system.md` tokens) + React Router.
2. Build shared `Layout`, `Navbar`, `Sidebar`, `StatusBadge`, `Modal`, and `services/api.js` placeholders.
3. Build `LandingPage.jsx` and `AuthPage.jsx` (with form validation).
4. Build `DashboardPage.jsx` and `ProfileSettingsPage.jsx`.
5. Build `ResumeAnalysisPage.jsx`, `JobAnalyzerPage.jsx`, and `SkillGraphPage.jsx` (React Flow).
6. Build `InterviewPage.jsx` (text + WebRTC/MediaRecorder UI).
7. Build `CodingArenaPage.jsx` (Monaco Editor) and `CodeDefensePage.jsx`.
8. Build `AssessmentReportsPage.jsx` and `ResumeStudioPage.jsx`.

### STAGE 3: Backend Development (Build Order)
1. Initialize FastAPI + `core/config.py` + PostgreSQL/SQLAlchemy + Alembic.
2. Implement 12 SQLAlchemy models + JWT/`bcrypt` auth (`/api/auth/*`).
3. Implement Resume upload/parsing + Ollama analysis + JD gap matching + Skill Graph API.
4. Implement AI Interview + Faster-Whisper STT + Piper TTS.
5. Implement Docker sandbox (`python`, `cpp`, `java`) + Coding Arena + Code-Defense endpoints.
6. Implement Rubric Engine, `Evidence` scoring, Assessment Reports, and Resume Studio + PDF export.
7. Run `pytest` suite and integrate live APIs with `frontend/`.

## 31. Final Implementation Checklist
- [x] **Stage 1:** `PRD.md`, `design/`, and `IMPLEMENTATION.md` completed
- [ ] **Stage 2:** Frontend scaffold, design system, 12 pages, and API placeholders
- [ ] **Stage 3:** Backend FastAPI, DB models, Auth, AI/Voice, Docker Arena, Evidence Engine, and integration

## 32. Assumptions and Unresolved Decisions
- **Unresolved:** Exact local Ollama model choice (`llama3.1:8b` vs `qwen2.5-coder:7b`) depends on local GPU/RAM.
- **Unresolved:** PDF export method in Resume Studio (client-side `jsPDF`/print vs server-side `WeasyPrint`).
- **Assumption:** Local development machine has Docker Desktop, Ollama, and Python 3.10+ installed.
