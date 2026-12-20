import re
from typing import Any

SECTION_PATTERNS: dict[str, re.Pattern[str]] = {
    "contact": re.compile(r"^(contact|personal information|personal details)\b[:\s]*$", re.I),
    "education": re.compile(r"^(education|academic background|qualifications|academics)\b[:\s]*$", re.I),
    "experience": re.compile(r"^(experience|work experience|professional experience|internships?|employment)\b[:\s]*$", re.I),
    "projects": re.compile(r"^(projects|academic projects|personal projects|key projects)\b[:\s]*$", re.I),
    "skills": re.compile(r"^(skills|technical skills|core competencies|technologies|tech stack)\b[:\s]*$", re.I),
    "certifications": re.compile(r"^(certifications?|courses?|licenses?|certificates?)\b[:\s]*$", re.I),
}

EMAIL_RE = re.compile(r"\b[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}\b")
PHONE_RE = re.compile(r"(?<!\d)(?:\+?\d{1,3}[\s\-]?)?(?:\(\d{2,5}\)|\d{2,5})[\s\-]?\d{3,5}[\s\-]?\d{0,4}(?!\d)")
LINKEDIN_RE = re.compile(r"https?://(?:www\.)?linkedin\.com/in/[A-Za-z0-9\-_%/]+|linkedin\.com/in/[A-Za-z0-9\-_%/]+", re.I)
GITHUB_RE = re.compile(r"https?://(?:www\.)?github\.com/[A-Za-z0-9\-_]+|github\.com/[A-Za-z0-9\-_]+", re.I)
YEAR_RANGE_RE = re.compile(r"\b((?:19|20)\d{2})\s*(?:[\-–—]|to)\s*((?:19|20)\d{2}|present|current)\b", re.I)
SINGLE_YEAR_RE = re.compile(r"\b((?:19|20)\d{2})\b")
CGPA_RE = re.compile(r"\b(?:cgpa|gpa)[:\s]*([0-9]+(?:\.[0-9]+)?(?:\s*/\s*(?:4|10)(?:\.0)?)?)", re.I)

SKILL_CATALOG: dict[str, list[str]] = {
    "Programming Languages": ["Python", "C++20", "C++17", "C++14", "C++11", "C++", "Java", "JavaScript", "TypeScript", "C", "Go", "Rust"],
    "Frontend Development": ["React", "HTML", "CSS", "Tailwind CSS", "Next.js", "Vite"],
    "Backend Development": ["FastAPI", "Django", "Flask", "Node.js", "Express", "REST API"],
    "Databases": ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "Redis", "SQL"],
    "Cloud": ["AWS", "Azure", "GCP", "Cloudflare", "Render", "Neon"],
    "Tools": ["Git", "GitHub", "Docker", "Kubernetes", "Linux", "Postman"],
    "Frameworks": ["SQLAlchemy", "Alembic", "Pydantic", "Pytest"],
}

DEGREE_KEYWORDS = ("b.tech", "b.e", "b.sc", "m.tech", "m.sc", "mba", "bachelor", "master", "ph.d", "diploma")


def normalize_text(text: str) -> str:
    """Normalize line endings and strip redundant horizontal whitespace."""
    if not text:
        return ""
    lines = [re.sub(r"[ \t]+", " ", ln).strip() for ln in text.replace("\r\n", "\n").replace("\r", "\n").split("\n")]
    return "\n".join(lines).strip()


def split_sections(text: str) -> dict[str, list[str]]:
    """Partition normalized resume text into known sections."""
    sections: dict[str, list[str]] = {
        "header": [],
        "contact": [],
        "education": [],
        "experience": [],
        "projects": [],
        "skills": [],
        "certifications": [],
    }
    current = "header"
    for raw_line in text.split("\n"):
        line = raw_line.strip()
        if not line or re.match(r"^---\s*Page\s+\d+\s*---$", line, re.I):
            continue
        matched_section = None
        for sec_name, pattern in SECTION_PATTERNS.items():
            if pattern.match(line):
                matched_section = sec_name
                break
        if matched_section:
            current = matched_section
            continue
        sections[current].append(line)
    return sections


def _extract_personal_info(text: str, header_lines: list[str], contact_lines: list[str]) -> dict[str, str | None]:
    search_blob = "\n".join(header_lines + contact_lines) or text
    email_m = EMAIL_RE.search(search_blob) or EMAIL_RE.search(text)
    phone_m = PHONE_RE.search(search_blob) or PHONE_RE.search(text)
    linkedin_m = LINKEDIN_RE.search(search_blob) or LINKEDIN_RE.search(text)
    github_m = GITHUB_RE.search(search_blob) or GITHUB_RE.search(text)

    full_name: str | None = None
    for line in header_lines[:3]:
        clean = re.sub(r"^(name)\s*[:\-]\s*", "", line, flags=re.I).strip()
        if clean and not EMAIL_RE.search(clean) and not re.search(r"https?://|\d{4}", clean) and len(clean.split()) <= 5:
            full_name = clean
            break

    return {
        "full_name": full_name,
        "email": email_m.group(0).lower() if email_m else None,
        "phone": phone_m.group(0).strip() if phone_m else None,
        "location": None,
        "linkedin_url": linkedin_m.group(0) if linkedin_m else None,
        "github_url": github_m.group(0) if github_m else None,
        "portfolio_url": None,
    }


def _extract_dates(line: str) -> tuple[str | None, str | None]:
    rng = YEAR_RANGE_RE.search(line)
    if rng:
        return rng.group(1), rng.group(2)
    single = SINGLE_YEAR_RE.search(line)
    if single:
        return single.group(1), None
    return None, None


def _extract_education(lines: list[str]) -> list[dict[str, Any]]:
    entries: list[dict[str, Any]] = []
    for line in lines:
        low = line.lower()
        start_year, end_year = _extract_dates(line)
        cgpa_m = CGPA_RE.search(line)
        has_degree = any(kw in low for kw in DEGREE_KEYWORDS)
        if has_degree or start_year or entries == []:
            parts = [p.strip() for p in re.split(r"[|•]", line) if p.strip()]
            entries.append({
                "institution": parts[1] if len(parts) > 1 else parts[0],
                "degree": parts[0] if has_degree else None,
                "field_of_study": None,
                "start_year": start_year,
                "end_year": end_year,
                "grade": cgpa_m.group(1) if cgpa_m else None,
                "raw_text": line,
            })
        elif entries:
            entries[-1]["raw_text"] += f" {line}"
            if cgpa_m and not entries[-1]["grade"]:
                entries[-1]["grade"] = cgpa_m.group(1)
    return entries


def _extract_experience(lines: list[str]) -> list[dict[str, Any]]:
    entries: list[dict[str, Any]] = []
    for line in lines:
        is_bullet = line.startswith(("-", "•", "*"))
        start_year, end_year = _extract_dates(line)
        if not is_bullet and (start_year or "intern" in line.lower() or "engineer" in line.lower() or "developer" in line.lower() or not entries):
            parts = [p.strip() for p in re.split(r"\s+[\-–—|]\s+", line) if p.strip()]
            entries.append({
                "job_title": parts[0] if parts else line,
                "company": parts[1] if len(parts) > 1 else None,
                "start_date": start_year,
                "end_date": end_year,
                "description": "",
                "raw_text": line,
            })
        elif entries:
            clean = line.lstrip("-•* ").strip()
            entries[-1]["description"] = (entries[-1]["description"] + " " + clean).strip()
            entries[-1]["raw_text"] += f"\n{line}"
    return entries


def _extract_projects(lines: list[str]) -> list[dict[str, Any]]:
    entries: list[dict[str, Any]] = []
    for line in lines:
        is_bullet = line.startswith(("-", "•", "*"))
        if not is_bullet and (":" in line or "—" in line or not entries):
            parts = [p.strip() for p in re.split(r"\s*[:—|]\s*", line, maxsplit=1) if p.strip()]
            name = parts[0]
            desc = parts[1] if len(parts) > 1 else ""
            techs = _match_skills_in_text(line)
            entries.append({
                "name": name,
                "description": desc or None,
                "technologies": techs,
                "raw_text": line,
            })
        elif entries:
            clean = line.lstrip("-•* ").strip()
            existing_desc = entries[-1]["description"] or ""
            entries[-1]["description"] = (existing_desc + " " + clean).strip() or None
            for t in _match_skills_in_text(clean):
                if t.lower() not in {x.lower() for x in entries[-1]["technologies"]}:
                    entries[-1]["technologies"].append(t)
            entries[-1]["raw_text"] += f"\n{line}"
    return entries


def _extract_certifications(lines: list[str]) -> list[dict[str, Any]]:
    entries: list[dict[str, Any]] = []
    for line in lines:
        clean = line.lstrip("-•* ").strip()
        if not clean:
            continue
        parts = [p.strip() for p in re.split(r"\s*[\-–—|]\s*", clean) if p.strip()]
        year_m = SINGLE_YEAR_RE.search(clean)
        entries.append({
            "name": parts[0],
            "issuer": parts[1] if len(parts) > 1 else None,
            "issue_date": year_m.group(1) if year_m else None,
            "raw_text": clean,
        })
    return entries


def _has_skill_token(text: str, skill: str) -> bool:
    """Match skill token without false positives like 'C' inside 'C++20' or 'C#'."""
    escaped = re.escape(skill)
    return bool(re.search(rf"(?<![A-Za-z0-9+#]){escaped}(?![A-Za-z0-9+#])", text, re.I))


def _match_skills_in_text(text: str) -> list[str]:
    found: list[str] = []
    seen: set[str] = set()
    for _, skills in SKILL_CATALOG.items():
        for skill in skills:
            if _has_skill_token(text, skill):
                key = skill.lower()
                if key not in seen:
                    seen.add(key)
                    found.append(skill)
    return found


def _extract_skills(skill_lines: list[str], full_text: str) -> list[dict[str, str]]:
    source_text = "\n".join(skill_lines) if skill_lines else full_text
    results: list[dict[str, str]] = []
    seen: set[str] = set()

    for category, catalog_skills in SKILL_CATALOG.items():
        for skill in catalog_skills:
            if _has_skill_token(source_text, skill):
                key = skill.lower()
                if key not in seen:
                    seen.add(key)
                    results.append({
                        "name": skill,
                        "category": category,
                        "status": "UNVERIFIED",
                    })
    return results


def parse_resume_text(raw_text: str) -> dict[str, Any]:
    """Deterministically parse extracted resume text into structured sections."""
    normalized = normalize_text(raw_text)
    if not normalized:
        return {
            "personal_information": _extract_personal_info("", [], []),
            "education": [],
            "experience": [],
            "projects": [],
            "certifications": [],
            "skills": [],
            "warnings": ["No text available to parse."],
        }

    sections = split_sections(normalized)
    return {
        "personal_information": _extract_personal_info(
            normalized, sections["header"], sections["contact"]
        ),
        "education": _extract_education(sections["education"]),
        "experience": _extract_experience(sections["experience"]),
        "projects": _extract_projects(sections["projects"]),
        "certifications": _extract_certifications(sections["certifications"]),
        "skills": _extract_skills(sections["skills"], normalized),
        "warnings": [],
    }
