# Product Requirements Document (PRD): Proof-of-Skill

> **Tagline:** *Don't Just Claim Skills. Prove Them.*  
> **Version:** 1.0.0  
> **Status:** Approved for Implementation  
> **Budget Constraint:** ₹0 (100% Free & Open-Source / Free-Tier Infrastructure)

---

## 1. Document Overview

This Product Requirements Document (PRD) defines the complete product vision, architecture, functional specifications, data models, API contracts, AI integration, security controls, and delivery roadmap for **Proof-of-Skill**.

It serves as the single source of truth for engineers, designers, and AI coding agents building the platform. All implementation decisions must align with the ₹0 budget constraint, local-first AI inference architecture, and strict evidence-based skill verification principles defined herein.

---

## 2. Product Vision

**Proof-of-Skill** is an AI-powered career readiness and skill verification platform that evaluates students' actual technical capabilities through interactive assessments, AI-powered voice and video interviews, coding challenges, code-defense mechanisms, and evidence-grounded resume generation.

The platform bridges the gap between what candidates claim to know on paper and what they can demonstrably execute under realistic technical scrutiny.

---

## 3. Problem Statement

1. **Resume Inflation & Unverified Claims:** Students frequently list frameworks, languages, and tools on resumes after minimal exposure, leading to high rejection rates in technical screenings.
2. **Lack of Actionable Readiness Feedback:** Traditional mock-interview or coding platforms test isolated algorithms without connecting performance back to the candidate's specific resume claims or target job descriptions (JDs).
3. **Passive Assessment:** Standard multiple-choice or basic coding tests fail to verify whether a candidate truly understands the code they wrote or can defend architectural and debugging decisions verbally.
4. **Cost Barriers:** Existing AI interview and career-coaching SaaS tools rely on expensive cloud LLM/speech APIs, making them inaccessible to students.

---

## 4. Objectives

- **Verify, Don't Trust:** Never mark a skill as verified merely because it appears on a resume; require recorded assessment evidence.
- **Unify the Readiness Loop:** Connect Resume Parsing -> JD Gap Analysis -> Interactive Skill Graph -> AI Voice/Video Interview -> Sandboxed Coding Arena -> Code Defense -> Evidence-Grounded Resume Studio.
- **Zero-Cost Operation (₹0):** Operate entirely on open-source software, local AI runtimes (Ollama, Faster-Whisper, Piper), Dockerized code execution, and free-tier cloud hosting (Cloudflare Pages, Render, Neon PostgreSQL).
- **Actionable Evidence:** Produce transparent Skill Confidence Scores backed by traceable assessment artifacts.

---

## 5. Target Users

| Persona | Description | Primary Goals |
|---|---|---|
| **Computer Science / Engineering Students** | Final-year or pre-final-year students preparing for technical placements and internships. | Identify real skill gaps against target JDs, practice realistic interviews, prove coding ability, and generate honest, evidence-backed resumes. |
| **Self-Taught Developers & Bootcamp Graduates** | Candidates without traditional credentials who need objective proof of capability. | Build a verifiable skill profile and practice defending their code verbally. |
| **Job Seekers (Entry-Level)** | Recent graduates targeting software engineering, backend, or full-stack roles. | Benchmark readiness, fix weak areas, and export tailored, verified resumes. |

---

## 6. Technology Stack

All technologies are strictly free and open-source or available on ₹0 free tiers.

| Layer | Technology | Purpose & Notes |
|---|---|---|
| **Frontend** | React.js | Component-based SPA |
| **Language (Frontend)** | JavaScript | ES6+ |
| **Styling** | Tailwind CSS | Utility-first, clean SaaS design system |
| **Routing** | React Router | Client-side navigation |
| **Skill Graph** | React Flow | Interactive node-edge skill & claim visualization |
| **Code Editor** | Monaco Editor | In-browser IDE experience for Coding Arena |
| **Backend** | Python + FastAPI | High-performance async REST API |
| **Database** | PostgreSQL | Relational persistence |
| **ORM** | SQLAlchemy | Models, queries, and migrations (with Alembic) |
| **Authentication** | JWT + bcrypt | Stateless auth tokens and salted password hashing |
| **AI Model Runtime** | Ollama | Local LLM inference (e.g., Llama 3, Qwen, Mistral) |
| **Speech-to-Text (STT)** | Faster-Whisper | Local, fast, accurate speech transcription |
| **Text-to-Speech (TTS)** | Piper | Local neural TTS for spoken AI interview questions |
| **Audio/Video** | WebRTC + Browser Media APIs | Microphone/camera capture & streaming |
| **Code Execution** | Docker | Isolated, network-disabled sandbox containers |
| **Version Control** | Git + GitHub | Source control and CI/CD triggers |
| **Frontend Deployment** | Cloudflare Pages | Free static/SPA hosting |
| **Backend Deployment** | Render | Free-tier Python web service hosting |
| **Database Hosting** | Neon PostgreSQL | Free-tier serverless PostgreSQL |

### Infrastructure Limitations & Dependencies (₹0 Constraint)
- **Local AI Inference:** Ollama, Faster-Whisper, and Piper require CPU/GPU resources on the host machine running the backend (or a dedicated local/self-hosted worker). Render's free tier (512 MB RAM, no GPU) cannot run local LLMs or Whisper models; therefore, AI-heavy workloads must run on a local development/self-hosted machine or a separate local inference bridge, while Render hosts lightweight API/orchestration or demo modes when deployed.
- **Render Free Tier:** Spins down after 15 minutes of inactivity (cold starts ~30-50s) and has ephemeral disk storage.
- **Neon Free Tier:** Storage and compute-hour limits apply; connection pooling must be configured cleanly.
- **Docker Execution:** Requires Docker daemon access on the backend host; Render free tier does not support Docker-in-Docker, so the Coding Arena execution engine runs on local/self-hosted backend instances.

---

## 7. System Architecture

```
+-------------------------------------------------------------------+
|                        Frontend (React.js)                        |
|  Tailwind CSS | React Router | React Flow | Monaco | WebRTC/Media |
+---------------------------------+---------------------------------+
                                  | HTTPS / REST (JWT)
                                  v
+-------------------------------------------------------------------+
|                      Backend (FastAPI + Python)                   |
|  Auth (JWT+bcrypt) | Resume Parser | Skill Engine | API Routers   |
+--------+------------------------+------------------------+--------+
         |                        |                        |
         v                        v                        v
+----------------+   +-------------------------+   +----------------+
|  PostgreSQL    |   |   Local AI Pipeline     |   | Docker Sandbox |
|  (SQLAlchemy)  |   | Ollama | Faster-Whisper |   | C++ / Py / Java|
|  Neon / Local  |   |        | Piper          |   | No Net | Limits|
+----------------+   +-------------------------+   +----------------+
```

---

## 8. Functional Requirements

1. Users must be able to register, log in, and manage their profile securely.
2. Users must be able to upload a PDF/DOCX resume, extract structured data, and view AI-analyzed skill claims.
3. Users must be able to paste or upload a Job Description (JD) and receive a structured skill gap analysis.
4. Users must be able to explore an interactive Skill and Claim Graph showing skill states.
5. Users must be able to complete AI technical interviews via text, voice (Faster-Whisper + Piper), and video (WebRTC/MediaRecorder).
6. Users must be able to solve coding, debugging, and code-modification challenges in Monaco Editor, executed safely inside isolated Docker containers against visible and hidden test cases.
7. Users must be able to complete Code-Defense sessions explaining their submitted code to the AI.
8. The system must compute Rubric-Based Evaluations and Skill Confidence Scores strictly from recorded evidence.
9. Users must be able to view detailed Assessment Reports and generate/edit/export Evidence-Grounded Resumes as PDFs.

---

## 9. Detailed Module Specifications

### Module 1: Landing Page
- **Purpose:** Communicate Proof-of-Skill's value proposition and convert visitors into registered users.
- **Features:** Hero section with tagline, problem/solution overview, feature highlights (Skill Graph, AI Interview, Coding Arena, Code Defense, Resume Studio), and CTA buttons.
- **User Interactions:** Scroll, click "Get Started" / "Log In", navigate to auth routes.
- **Functional Requirements:** Responsive layout; fast load; clear navigation.
- **Backend Responsibilities:** None (static/SPA).
- **Expected Outputs:** Rendered landing page.
- **Acceptance Criteria:** Page loads cleanly on desktop and mobile; all CTAs route to `/login` or `/register`.

### Module 2: User Authentication and Registration
- **Purpose:** Securely onboard and authenticate users.
- **Features:** Registration, login, logout, JWT session persistence, protected routes.
- **User Interactions:** Enter name, email, password; submit forms; view validation errors.
- **Functional Requirements:** Password hashing with `bcrypt`; JWT access token issuance and verification; email uniqueness check.
- **Backend Responsibilities:** `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`.
- **Expected Outputs:** JWT token, user profile object, HTTP 401 on invalid credentials.
- **Acceptance Criteria:** Passwords are never stored in plaintext; protected routes redirect unauthenticated users to `/login`.

### Module 3: Student Dashboard
- **Purpose:** Central hub showing overall readiness, recent assessments, skill summary, and quick actions.
- **Features:** Readiness overview cards, recent interview/coding scores, quick-start actions (Upload Resume, Add JD, Start Interview, Open Coding Arena).
- **User Interactions:** View metrics, click quick-action cards to navigate to modules.
- **Functional Requirements:** Aggregate user stats from backend; handle empty state for new users.
- **Backend Responsibilities:** `GET /api/dashboard/summary`.
- **Expected Outputs:** JSON summary of skills count, verified count, average confidence, recent assessments.
- **Acceptance Criteria:** Dashboard accurately reflects real database records with zero hardcoded/fake metrics.

### Module 4: Resume Upload and Parsing
- **Purpose:** Ingest user resumes and extract raw text and structured sections.
- **Features:** Drag-and-drop PDF/DOCX upload, text extraction, section parsing (Education, Experience, Projects, Skills).
- **User Interactions:** Select/drop file, trigger upload, review parsed preview.
- **Functional Requirements:** Validate file type (PDF/DOCX) and size; extract text reliably.
- **Backend Responsibilities:** `POST /api/resumes/upload`, `GET /api/resumes/{id}`.
- **Expected Outputs:** Stored `Resume` record with extracted text and parsed JSON structure.
- **Acceptance Criteria:** Valid PDFs/DOCX files parse without crashing; invalid file types return HTTP 400.

### Module 5: AI-Powered Resume Analysis
- **Purpose:** Analyze parsed resume content using Ollama to identify claimed skills, project complexity, and weak/vague bullet points.
- **Features:** Skill extraction, claim categorization, project depth analysis.
- **User Interactions:** Trigger analysis, view extracted skills (initially marked `Unverified` / `Self-Reported`).
- **Functional Requirements:** Local Ollama prompt pipeline returning structured JSON.
- **Backend Responsibilities:** `POST /api/resumes/{id}/analyze`.
- **Expected Outputs:** `Skills` and `Projects` records linked to the resume/user.
- **Acceptance Criteria:** Extracted skills are stored as `unverified` or `self_reported`, never `verified`.

### Module 6: Job Description Analysis
- **Purpose:** Parse target job descriptions to extract required and preferred skills.
- **Features:** Paste JD text or title/company, AI extraction of required skills, seniority, and key competencies.
- **User Interactions:** Paste JD, click "Analyze JD", view extracted requirements.
- **Functional Requirements:** Store JD and extracted skill requirements in PostgreSQL.
- **Backend Responsibilities:** `POST /api/jds`, `GET /api/jds`, `GET /api/jds/{id}`.
- **Expected Outputs:** `JobDescription` record with structured required skills.
- **Acceptance Criteria:** JD skills are accurately extracted and persisted for gap matching.

### Module 7: Skill Gap Identification
- **Purpose:** Compare user's current skills (and verification states) against a target JD.
- **Features:** Side-by-side match breakdown: Verified, Partially Verified, Unverified, Missing.
- **User Interactions:** Select a JD, view gap report, click missing/unverified skills to launch targeted assessments.
- **Functional Requirements:** Deterministic matching + semantic normalization via Ollama.
- **Backend Responsibilities:** `GET /api/skills/gap?jd_id={id}`.
- **Expected Outputs:** Categorized skill gap list and readiness percentage.
- **Acceptance Criteria:** Missing skills are clearly flagged; unverified resume skills are not counted as verified matches.

### Module 8: Interactive Skill and Claim Graph
- **Purpose:** Visually represent the user's skills, resume claims, JD requirements, and verification status.
- **Features:** React Flow node-edge graph; color-coded nodes by status (`Self-Reported`, `Unverified`, `Partially Verified`, `Verified`, `Missing`); node click inspector.
- **User Interactions:** Pan, zoom, click nodes to inspect evidence or start an assessment.
- **Functional Requirements:** Dynamic graph generation from database state.
- **Backend Responsibilities:** `GET /api/skills/graph`.
- **Expected Outputs:** Nodes and edges JSON compatible with React Flow.
- **Acceptance Criteria:** Graph updates automatically when a skill's verification status changes.

### Module 9: AI Technical Interview
- **Purpose:** Conduct adaptive, multi-turn technical interviews tailored to the user's resume and target JD.
- **Features:** Question generation, adaptive follow-ups based on previous answers, text-based fallback mode.
- **User Interactions:** Start interview, read/listen to question, submit answer, receive follow-up.
- **Functional Requirements:** Context-aware prompting via Ollama; persist every Q&A turn.
- **Backend Responsibilities:** `POST /api/interviews/start`, `POST /api/interviews/{id}/respond`, `POST /api/interviews/{id}/complete`.
- **Expected Outputs:** `Interview` and `InterviewResponse` records with per-turn evaluation.
- **Acceptance Criteria:** Follow-up questions reference the candidate's prior answer; all turns are saved.

### Module 10: Voice-Based Interview
- **Purpose:** Enable natural spoken interviews using local STT and TTS.
- **Features:** Microphone recording, Faster-Whisper transcription, Piper TTS spoken questions.
- **User Interactions:** Record voice answer, review/submit audio, listen to AI interviewer's spoken question.
- **Functional Requirements:** Audio upload/streaming to backend; local Faster-Whisper transcription; local Piper audio synthesis.
- **Backend Responsibilities:** `POST /api/interviews/{id}/audio-respond`, `GET /api/interviews/{id}/question-audio`.
- **Expected Outputs:** Accurate transcript text and playable WAV/MP3 question audio.
- **Acceptance Criteria:** Spoken answers transcribe accurately and feed into the Ollama evaluation pipeline.

### Module 11: Video Interview Interface
- **Purpose:** Provide a realistic camera-enabled interview environment.
- **Features:** Live webcam preview via WebRTC/Browser Media APIs, recording indicator, optional local video/audio capture.
- **User Interactions:** Grant camera/mic permissions, toggle preview, record responses.
- **Functional Requirements:** Graceful fallback to audio-only or text-only if camera/mic is unavailable.
- **Backend Responsibilities:** Receive audio/metadata streams; store interview session metadata.
- **Expected Outputs:** Live video preview in UI; recorded session state.
- **Acceptance Criteria:** Camera permissions are handled cleanly without crashing the interview flow.

### Module 12: Interactive Coding Arena
- **Purpose:** Evaluate practical coding ability in a realistic IDE environment.
- **Features:** Monaco Editor, language selector (C++, Python, Java), problem statement, visible test runner, final submission.
- **User Interactions:** Write code, run against sample tests, submit solution.
- **Functional Requirements:** Execute all code strictly inside isolated Docker containers.
- **Backend Responsibilities:** `GET /api/challenges`, `POST /api/challenges/{id}/run`, `POST /api/challenges/{id}/submit`.
- **Expected Outputs:** Compilation status, stdout/stderr, execution time, memory usage, test pass/fail results.
- **Acceptance Criteria:** Code never runs on the host FastAPI process; timeouts and memory limits are enforced.

### Module 13: Debugging Challenges
- **Purpose:** Test a candidate's ability to diagnose and fix buggy code.
- **Features:** Pre-populated buggy codebase in Monaco Editor, failing test cases, bug-fix submission.
- **User Interactions:** Inspect buggy code, run tests to observe failures, edit code to fix root cause, submit.
- **Functional Requirements:** Same Dockerized test runner as Coding Arena.
- **Backend Responsibilities:** `GET /api/challenges?type=debugging`, `POST /api/challenges/{id}/submit`.
- **Expected Outputs:** Pass/fail against hidden regression tests.
- **Acceptance Criteria:** Submitting unmodified buggy code fails; valid fix passes all tests.

### Module 14: Code Modification Challenges
- **Purpose:** Evaluate ability to extend or refactor existing code to meet new requirements.
- **Features:** Starter code + new feature/constraint specification in Monaco Editor.
- **User Interactions:** Read existing code, implement required modification, run tests, submit.
- **Functional Requirements:** Validate both new behavior and backward compatibility via test suite.
- **Backend Responsibilities:** `GET /api/challenges?type=modification`, `POST /api/challenges/{id}/submit`.
- **Expected Outputs:** Test suite results and diff summary.
- **Acceptance Criteria:** Modifications are tested against unseen edge cases.

### Module 15: Unseen Test Cases
- **Purpose:** Prevent hardcoding and ensure genuine algorithmic correctness.
- **Features:** Hidden test suite executed only on final submission.
- **User Interactions:** User sees pass/fail count and sanitized failure summary (without leaking hidden inputs).
- **Functional Requirements:** Separate visible vs. hidden test cases in DB/runner.
- **Backend Responsibilities:** Execute hidden tests during `POST /api/challenges/{id}/submit`.
- **Expected Outputs:** Aggregate pass rate, execution metrics.
- **Acceptance Criteria:** Hidden test inputs are never exposed in API responses.

### Module 16: Code-Defense System
- **Purpose:** Verify that the candidate truly understands the code they submitted.
- **Features:** Post-submission AI questioning about time/space complexity, edge cases, and design choices in the user's actual code.
- **User Interactions:** Read/listen to AI question about their code, explain reasoning via text or voice.
- **Functional Requirements:** Ollama analyzes the submitted code + user's explanation.
- **Backend Responsibilities:** `POST /api/submissions/{id}/defend/start`, `POST /api/submissions/{id}/defend/respond`.
- **Expected Outputs:** Code-defense evaluation score and feedback.
- **Acceptance Criteria:** A candidate who submits working code but fails to explain it receives a lower confidence score.

### Module 17: Rubric-Based Evaluation Engine
- **Purpose:** Score interviews, coding submissions, and code defenses consistently using structured rubrics.
- **Features:** Multi-criteria scoring (Correctness, Efficiency, Code Quality, Communication, Conceptual Depth).
- **User Interactions:** View rubric breakdown in assessment reports.
- **Functional Requirements:** Deterministic rules (test pass rate) combined with structured Ollama rubric grading.
- **Backend Responsibilities:** `POST /api/assessments/evaluate`.
- **Expected Outputs:** `Assessment` record with itemized rubric scores.
- **Acceptance Criteria:** Every score is backed by a rubric breakdown and stored `Evidence`.

### Module 18: Skill Confidence Score
- **Purpose:** Quantify how strongly a skill is proven on a 0–100 scale.
- **Features:** Weighted aggregation of interview performance, coding correctness, and code-defense results.
- **User Interactions:** View confidence score per skill on Dashboard and Skill Graph.
- **Functional Requirements:** Recalculate score whenever new `Evidence` is recorded.
- **Backend Responsibilities:** Internal service invoked after assessment completion; `GET /api/skills`.
- **Expected Outputs:** Updated `confidence_score` and `verification_status` on `Skills`.
- **Acceptance Criteria:** Resume-only skills have `confidence_score = 0` and `status = unverified`.

### Module 19: Assessment Reports
- **Purpose:** Provide comprehensive, transparent feedback after every interview or coding session.
- **Features:** Overall score, rubric breakdown, strengths, weaknesses, actionable next steps, linked evidence.
- **User Interactions:** View report, filter by skill or date.
- **Functional Requirements:** Persist and serve immutable assessment snapshots.
- **Backend Responsibilities:** `GET /api/assessments`, `GET /api/assessments/{id}`.
- **Expected Outputs:** Detailed JSON report rendered in UI.
- **Acceptance Criteria:** Reports display only real recorded results.

### Module 20: Evidence-Grounded Resume Studio
- **Purpose:** Generate resume bullet points and summaries strictly backed by verified/proven evidence.
- **Features:** AI-generated bullet suggestions linked to specific `Evidence` records; warning flags for unverified claims.
- **User Interactions:** Select target JD, generate evidence-grounded suggestions, accept/reject edits.
- **Functional Requirements:** Ollama generates suggestions conditioned on verified `Evidence` and `Assessment` records.
- **Backend Responsibilities:** `POST /api/resume-studio/suggest`, `GET /api/resume-studio/suggestions`.
- **Expected Outputs:** `ResumeSuggestion` records with linked `evidence_id`.
- **Acceptance Criteria:** Studio never fabricates experience or marks unverified skills as proven.

### Module 21: Resume Comparison and Editing
- **Purpose:** Allow users to compare their original resume against evidence-grounded improvements and edit interactively.
- **Features:** Side-by-side diff view (Original vs. Evidence-Grounded), inline text editor.
- **User Interactions:** Toggle diff view, edit bullet points, save draft.
- **Functional Requirements:** Persist edited resume versions.
- **Backend Responsibilities:** `PUT /api/resumes/{id}/draft`.
- **Expected Outputs:** Updated resume draft.
- **Acceptance Criteria:** Changes persist across page reloads.

### Module 22: PDF Resume Export
- **Purpose:** Export the finalized, evidence-grounded resume as a clean, ATS-friendly PDF.
- **Features:** Clean single-column/modern template, one-click PDF download.
- **User Interactions:** Click "Export PDF", download file.
- **Functional Requirements:** Client-side or lightweight server-side PDF generation (free/open-source, e.g., `WeasyPrint` or browser print-to-PDF / `jsPDF`).
- **Backend Responsibilities:** `GET /api/resumes/{id}/export` (if server-side).
- **Expected Outputs:** Downloadable `.pdf` file.
- **Acceptance Criteria:** Exported PDF is readable, properly formatted, and ATS-parseable.

### Module 23: User Profile and Settings
- **Purpose:** Manage user account details, target roles, and interview preferences.
- **Features:** Update name, target role, preferred programming language, password change.
- **User Interactions:** Edit profile fields, save changes.
- **Functional Requirements:** Validate inputs; re-hash password on change.
- **Backend Responsibilities:** `GET /api/users/profile`, `PUT /api/users/profile`.
- **Expected Outputs:** Updated user profile.
- **Acceptance Criteria:** Profile updates reflect immediately across the app.

---

## 10. UI/UX Requirements

- **Design Inspiration:** Linear, Vercel, Notion, and modern developer dashboards.
- **Visual Principles:**
  - Clean, high-contrast interface (light/dark mode support or crisp neutral palette).
  - Consistent typography (e.g., Inter for UI, JetBrains Mono for code).
  - Spacious, uncluttered layouts with clear visual hierarchy.
  - Reusable UI components (cards, badges, modals, data tables, status pills).
  - Subtle, purposeful micro-animations (transitions, loading states); **no** excessive gradients or flashy distractions.
  - Responsive design supporting desktop and tablet viewports.

---

## 11. Database Architecture

**Database:** PostgreSQL (Neon PostgreSQL for hosted, local PostgreSQL for development) via SQLAlchemy ORM.

### Core Entities & Relationships

1. **`users`**: `id` (PK, UUID), `email` (UNIQUE, NOT NULL), `password_hash` (NOT NULL), `full_name`, `target_role`, `preferred_language`, `created_at`, `updated_at`.
2. **`resumes`**: `id` (PK, UUID), `user_id` (FK -> `users.id`), `file_name`, `raw_text`, `parsed_json` (JSONB), `draft_json` (JSONB), `created_at`.
3. **`skills`**: `id` (PK, UUID), `user_id` (FK -> `users.id`), `name` (NOT NULL), `category`, `verification_status` (ENUM: `self_reported`, `unverified`, `partially_verified`, `verified`, `missing`), `confidence_score` (FLOAT, 0–100, DEFAULT 0), `updated_at`.
4. **`projects`**: `id` (PK, UUID), `user_id` (FK -> `users.id`), `resume_id` (FK -> `resumes.id`), `title`, `description`, `tech_stack` (JSONB), `complexity_notes`.
5. **`job_descriptions`**: `id` (PK, UUID), `user_id` (FK -> `users.id`), `title`, `company`, `raw_text`, `extracted_skills` (JSONB), `created_at`.
6. **`interviews`**: `id` (PK, UUID), `user_id` (FK -> `users.id`), `jd_id` (FK -> `job_descriptions.id`, nullable), `mode` (ENUM: `text`, `voice`, `video`), `status` (ENUM: `in_progress`, `completed`), `started_at`, `completed_at`.
7. **`interview_responses`**: `id` (PK, UUID), `interview_id` (FK -> `interviews.id`), `turn_number` (INT), `question_text`, `answer_text`, `audio_path` (nullable), `evaluation_json` (JSONB), `score` (FLOAT), `created_at`.
8. **`challenges`**: `id` (PK, UUID), `title`, `description`, `challenge_type` (ENUM: `coding`, `debugging`, `modification`), `difficulty`, `skill_tags` (JSONB), `starter_code` (JSONB by language), `visible_tests` (JSONB), `hidden_tests` (JSONB).
9. **`submissions`**: `id` (PK, UUID), `user_id` (FK -> `users.id`), `challenge_id` (FK -> `challenges.id`), `language` (ENUM: `python`, `cpp`, `java`), `code` (TEXT), `status` (ENUM: `passed`, `failed`, `timeout`, `error`), `passed_count` (INT), `total_count` (INT), `execution_time_ms` (INT), `memory_kb` (INT), `created_at`.
10. **`assessments`**: `id` (PK, UUID), `user_id` (FK -> `users.id`), `source_type` (ENUM: `interview`, `coding`, `code_defense`), `source_id` (UUID), `overall_score` (FLOAT), `rubric_json` (JSONB), `feedback_summary` (TEXT), `created_at`.
11. **`evidence`**: `id` (PK, UUID), `user_id` (FK -> `users.id`), `skill_id` (FK -> `skills.id`), `assessment_id` (FK -> `assessments.id`), `evidence_type` (ENUM: `interview_answer`, `coding_submission`, `code_defense`), `summary` (TEXT), `score_contribution` (FLOAT), `created_at`.
12. **`resume_suggestions`**: `id` (PK, UUID), `user_id` (FK -> `users.id`), `resume_id` (FK -> `resumes.id`), `evidence_id` (FK -> `evidence.id`, nullable), `original_text`, `suggested_text`, `status` (ENUM: `pending`, `accepted`, `rejected`), `created_at`.

### Constraints & Validation
- Foreign keys enforce `ON DELETE CASCADE` for user-owned records.
- `confidence_score` constrained to `0 <= confidence_score <= 100`.
- Pydantic schemas validate all incoming request payloads before reaching SQLAlchemy.

---

## 12. API Architecture (FastAPI REST)

| Module | Method & Endpoint | Description |
|---|---|---|
| **Auth** | `POST /api/auth/register` | Register new user |
| **Auth** | `POST /api/auth/login` | Authenticate & return JWT |
| **Auth** | `GET /api/auth/me` | Get current user |
| **Dashboard** | `GET /api/dashboard/summary` | Aggregated readiness metrics |
| **Resumes** | `POST /api/resumes/upload` | Upload & parse PDF/DOCX |
| **Resumes** | `POST /api/resumes/{id}/analyze` | Run Ollama resume analysis |
| **Resumes** | `PUT /api/resumes/{id}/draft` | Save edited resume draft |
| **Resumes** | `GET /api/resumes/{id}/export` | Export PDF resume |
| **JDs** | `POST /api/jds` | Submit & analyze JD |
| **JDs** | `GET /api/jds` | List user JDs |
| **Skills** | `GET /api/skills` | List user skills & scores |
| **Skills** | `GET /api/skills/gap` | Skill gap vs. JD |
| **Skills** | `GET /api/skills/graph` | React Flow nodes & edges |
| **Interviews** | `POST /api/interviews/start` | Start AI interview |
| **Interviews** | `POST /api/interviews/{id}/respond` | Submit text answer |
| **Interviews** | `POST /api/interviews/{id}/audio-respond` | Submit voice answer (STT) |
| **Interviews** | `GET /api/interviews/{id}/question-audio` | Get Piper TTS audio |
| **Interviews** | `POST /api/interviews/{id}/complete` | Finalize & score interview |
| **Arena** | `GET /api/challenges` | List coding/debug/mod challenges |
| **Arena** | `POST /api/challenges/{id}/run` | Run visible tests in Docker |
| **Arena** | `POST /api/challenges/{id}/submit` | Run all tests (incl. hidden) |
| **Defense** | `POST /api/submissions/{id}/defend/start` | Start Code-Defense session |
| **Defense** | `POST /api/submissions/{id}/defend/respond` | Submit Code-Defense answer |
| **Assessments** | `GET /api/assessments` | List assessment reports |
| **Assessments** | `GET /api/assessments/{id}` | Get detailed report |
| **Studio** | `POST /api/resume-studio/suggest` | Generate evidence-grounded bullets |
| **Profile** | `GET /api/users/profile` / `PUT` | View/update user settings |

---

## 13. AI Integration (100% Local)

All AI capabilities run locally without paid cloud APIs:

1. **Ollama (LLM Runtime):**
   - **Resume Analysis & Skill Extraction:** Parses resume text into structured skills and project claims.
   - **JD Analysis:** Extracts required/preferred skills from job descriptions.
   - **Interview Question Generation & Adaptive Follow-ups:** Generates role-specific questions and probes deeper based on the candidate's previous answer.
   - **Technical Response & Code Explanation Evaluation:** Grades answers against structured rubrics and evaluates Code-Defense explanations.
   - **Evidence-Based Recommendations:** Generates resume bullet points strictly grounded in recorded `Evidence`.
2. **Faster-Whisper (Speech-to-Text):**
   - Transcribes candidate audio recordings from Voice/Video interviews into text locally.
3. **Piper (Text-to-Speech):**
   - Synthesizes AI-generated interview questions into natural-sounding local audio for the candidate.

**End-to-End Voice Interview Flow:**  
`Ollama generates question` -> `Piper synthesizes audio` -> `Frontend plays audio` -> `User records answer via WebRTC/MediaRecorder` -> `Faster-Whisper transcribes audio` -> `Ollama evaluates transcript & generates follow-up`.

---

## 14. Security Requirements & Coding Arena Isolation

### Dockerized Code Execution
- **Never** execute user-submitted code directly inside the FastAPI backend process.
- Supported languages: **Python**, **C++**, **Java**.
- Each execution spins up an ephemeral, isolated Docker container with:
  - `--network=none` (disabled network access).
  - `--memory=128m` / `--cpus=0.5` (strict memory and CPU limits).
  - Hard execution timeout (e.g., 5 seconds per run) with automatic container kill.
  - Read-only root filesystem where applicable and non-root container user.
- Compilation (for C++ and Java) and test execution happen inside the container; only sanitized stdout, stderr, exit code, and pass/fail counts are returned.

### Application Security
- Passwords hashed with `bcrypt`.
- JWT tokens with expiration; secrets loaded exclusively from `.env` (never committed).
- Strict CORS configuration and Pydantic input validation.

---

## 15. Skill Verification Logic

Skills are categorized into five explicit states:

| State | Definition |
|---|---|
| **Self-Reported** | Claimed by the user manually without assessment. |
| **Unverified** | Extracted from a resume; **never** treated as verified. |
| **Partially Verified** | Supported by partial evidence (e.g., passed interview OR passed coding challenge, but not both / low score). |
| **Verified** | Proven through recorded assessment evidence meeting threshold (e.g., Coding + Code Defense + Interview, `confidence_score >= 75`). |
| **Missing** | Required by target JD but absent from user's profile. |

### Confidence Score Calculation
- `confidence_score` (0–100) is computed from weighted `Evidence` records:
  - Coding & Unseen Tests: 40%
  - Code-Defense Explanation: 30%
  - AI Technical Interview: 30%
- Without recorded `Evidence`, `confidence_score` remains `0`.

---

## 16. Non-Functional Requirements

- **Performance:** Standard API responses < 300ms (excluding local LLM/Whisper inference).
- **Reliability:** Graceful handling of Ollama/Docker unavailability with clear user-facing status messages.
- **Maintainability:** Modular frontend (`components/`, `pages/`, `services/`) and backend (`routers/`, `models/`, `schemas/`, `services/`).
- **Portability:** Environment-driven configuration (`.env`) for seamless switching between local dev and Render/Neon/Cloudflare.

---

## 17. Project Structure

```text
Proof-of-skill/
├── PRD.md
├── README.md
├── .gitignore
├── frontend/
│   ├── package.json
│   ├── tailwind.config.js
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── context/
│       └── App.jsx
├── backend/
│   ├── requirements.txt
│   ├── .env.example
│   └── app/
│       ├── main.py
│       ├── core/          # config, security, database
│       ├── models/        # SQLAlchemy models
│       ├── schemas/       # Pydantic schemas
│       ├── routers/       # FastAPI endpoints
│       └── services/      # Ollama, Whisper, Piper, Docker runner
├── docker/
│   ├── python/Dockerfile
│   ├── cpp/Dockerfile
│   └── java/Dockerfile
└── docs/
```

---

## 18. Development Roadmap

1. **Phase 1: Foundation, Authentication & Dashboard** — Repo setup, FastAPI + PostgreSQL + SQLAlchemy, JWT/bcrypt auth, React + Tailwind + Router, Student Dashboard shell.
2. **Phase 2: Resume Analysis & Skill Extraction** — PDF/DOCX upload, text extraction, Ollama skill/project extraction (`unverified` state).
3. **Phase 3: Skill Graph & JD Matching** — JD ingestion, Skill Gap Identification, React Flow interactive Skill Graph.
4. **Phase 4: AI Interview System** — Text-based adaptive technical interview with Ollama & rubric evaluation.
5. **Phase 5: Voice & Video Integration** — Faster-Whisper STT, Piper TTS, WebRTC/MediaRecorder UI.
6. **Phase 6: Coding Arena** — Monaco Editor, Dockerized C++/Python/Java runner, visible & unseen test cases, debugging & modification challenges.
7. **Phase 7: Code Defense** — Post-submission AI questioning on user's submitted code.
8. **Phase 8: Assessment & Skill Confidence Engine** — Rubric engine, `Evidence` tracking, `confidence_score` & verification state updates, Assessment Reports.
9. **Phase 9: Evidence-Grounded Resume Studio** — Evidence-linked bullet suggestions, diff comparison, inline editing, PDF export.
10. **Phase 10: Integration, Testing & Deployment** — End-to-end testing, Cloudflare Pages + Render + Neon deployment, documentation finalization.

---

## 19. MVP Prioritization

- **P0 (Essential MVP):** Auth, Dashboard, Resume Upload & AI Analysis, JD Gap Analysis, Skill Graph, Text AI Interview, Coding Arena (Python/C++/Java in Docker), Rubric & Confidence Engine, Assessment Reports.
- **P1 (Important Extended):** Voice Interview (Faster-Whisper + Piper), Video Interview UI, Debugging & Modification Challenges, Code-Defense System, Evidence-Grounded Resume Studio + PDF Export.
- **P2 (Future Enhancements):** Peer/mentor review sharing, GitHub repository analysis, multi-JD benchmarking, recruiter verification links.

---

## 20. Vibe-Coding Development Guidelines

All AI coding agents and developers must strictly follow these rules:
1. **Inspect First:** Always read existing files before modifying them.
2. **Preserve Working Code:** Never overwrite working functionality unnecessarily.
3. **Incremental Delivery:** Implement one module/phase at a time.
4. **Consistent Naming:** Follow documented API contracts, schema names, and folder conventions.
5. **Secrets & Config:** Use `.env` and environment variables; never commit secrets.
6. **Test Every Module:** Verify endpoints, UI flows, and edge cases after each change.
7. **Database Consistency:** Use migrations/consistent models; never break foreign keys.
8. **Minimal Dependencies:** Avoid unnecessary packages.
9. **No Fake Data:** Never hardcode fake assessment results or mock AI evaluations as real functionality.
10. **Keep Docs Updated:** Update documentation after significant architectural or API changes.

---

## 21. Testing Strategy, Acceptance Criteria & Definition of Done

- **Testing Strategy:** Unit tests for services/rubric logic (`pytest`), API integration tests (`FastAPI TestClient`), Docker sandbox security/timeout tests, and manual/E2E UI verification.
- **Acceptance Criteria:** Every module must satisfy its documented acceptance criteria in Section 9, enforce ₹0 local/free-tier constraints, and never mark a skill `verified` without recorded `Evidence`.
- **Definition of Done:** Code implemented cleanly, tested without errors, no secrets committed, API contracts matched, and documentation updated.

