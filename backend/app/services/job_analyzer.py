from collections.abc import Sequence

from app.models.skill import Skill, SkillStatus
from app.services.resume_parser import SKILL_CATALOG, _has_skill_token

# Explicit, conservative aliases only (never conflate Java/JavaScript, C/C++, React/React Native, Python/PyTorch).
SKILL_ALIASES: dict[str, str] = {
    "postgres": "postgresql",
    "psql": "postgresql",
    "js": "javascript",
    "ts": "typescript",
    "rest api": "rest apis",
    "restful api": "rest apis",
    "restful apis": "rest apis",
    "nodejs": "node.js",
    "nextjs": "next.js",
    "tailwind": "tailwind css",
}

STATUS_WEIGHTS: dict[SkillStatus, float] = {
    SkillStatus.VERIFIED: 1.00,
    SkillStatus.PARTIALLY_VERIFIED: 0.50,
    SkillStatus.UNVERIFIED: 0.15,
    SkillStatus.SELF_REPORTED: 0.15,
    SkillStatus.MISSING: 0.00,
}


def normalize_skill_name(name: str) -> str:
    """Trim, casefold, and map approved conservative aliases."""
    key = " ".join(name.strip().split()).casefold()
    return SKILL_ALIASES.get(key, key)


def extract_deterministic_job_skills(description: str) -> list[dict[str, str]]:
    """Extract technical requirements from a JD using the shared deterministic catalog."""
    results: list[dict[str, str]] = []
    seen: set[str] = set()
    for category, catalog_skills in SKILL_CATALOG.items():
        for skill in catalog_skills:
            if _has_skill_token(description, skill):
                key = normalize_skill_name(skill)
                if key not in seen:
                    seen.add(key)
                    results.append({"name": skill, "category": category})
    return results


def merge_job_skills(
    deterministic_skills: list[dict[str, str]],
    ai_skills: list[dict[str, str]],
) -> tuple[list[dict[str, str | None]], bool]:
    """Merge deterministic and AI-extracted JD skills; deterministic category wins on duplicates."""
    merged: list[dict[str, str | None]] = [
        {"name": item["name"].strip(), "category": item.get("category")}
        for item in deterministic_skills
        if isinstance(item.get("name"), str) and item["name"].strip()
    ]
    seen: set[str] = {normalize_skill_name(item["name"]) for item in merged if item["name"]}

    ai_contributed = False
    for item in ai_skills:
        if not isinstance(item, dict):
            continue
        raw_name = item.get("name")
        if not isinstance(raw_name, str):
            continue
        name = raw_name.strip()
        if not name:
            continue
        ai_contributed = True
        key = normalize_skill_name(name)
        if key in seen:
            continue
        seen.add(key)
        merged.append({"name": name, "category": item.get("category")})

    return merged, ai_contributed


def _build_summary(
    title: str | None,
    company: str | None,
    total_required: int,
) -> str:
    if total_required == 0:
        return "No technical skill requirements were identified in the provided job description."
    if company and title:
        return f"Match analysis for {company} · {title}"
    if title:
        return f"Match analysis for {title}"
    if company:
        return f"Match analysis for {company}"
    return "Match analysis for the provided job."


def analyze_job_gap(
    required_skills: list[dict[str, str | None]],
    user_skills: Sequence[Skill],
    title: str | None = None,
    company: str | None = None,
    ai_used: bool = False,
) -> dict:
    """Compare required JD skills against stored user skills without mutating any DB state."""
    user_skill_map: dict[str, Skill] = {}
    for skill in user_skills:
        key = normalize_skill_name(skill.name)
        if key not in user_skill_map:
            user_skill_map[key] = skill

    verified: list[dict] = []
    partially_verified: list[dict] = []
    unverified: list[dict] = []
    self_reported: list[dict] = []
    missing: list[dict] = []

    total_weight = 0.0
    for req in required_skills:
        req_name = req["name"]
        req_cat = req.get("category")
        matched_skill = user_skill_map.get(normalize_skill_name(req_name))

        if matched_skill is None:
            status_val = SkillStatus.MISSING
            missing.append({"name": req_name, "category": req_cat, "status": status_val})
        else:
            status_val = matched_skill.status
            entry = {
                "name": req_name,
                "category": matched_skill.category or req_cat,
                "status": status_val,
            }
            if status_val == SkillStatus.VERIFIED:
                verified.append(entry)
            elif status_val == SkillStatus.PARTIALLY_VERIFIED:
                partially_verified.append(entry)
            elif status_val == SkillStatus.UNVERIFIED:
                unverified.append(entry)
            elif status_val == SkillStatus.SELF_REPORTED:
                self_reported.append(entry)
            else:
                missing.append(entry)

        total_weight += STATUS_WEIGHTS.get(status_val, 0.0)

    total_required = len(required_skills)
    if total_required == 0:
        score = 0
    else:
        score = max(0, min(100, round(100.0 * total_weight / total_required)))

    matched_count = len(verified) + len(partially_verified) + len(unverified) + len(self_reported)

    return {
        "score": score,
        "summary": _build_summary(title=title, company=company, total_required=total_required),
        "counts": {
            "verified": len(verified),
            "partially_verified": len(partially_verified),
            "partial": len(partially_verified),
            "unverified": len(unverified),
            "self_reported": len(self_reported),
            "missing": len(missing),
            "matched": matched_count,
            "total_required": total_required,
        },
        "required_skills": required_skills,
        "verified": verified,
        "partially_verified": partially_verified,
        "unverified": unverified,
        "self_reported": self_reported,
        "missing": missing,
        "ai_used": ai_used,
    }

