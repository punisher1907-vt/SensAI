import json
import os
import spacy
import textstat
from spacy.matcher import PhraseMatcher
import re

# ==============================
# Load NLP model
# ==============================
nlp = spacy.load("en_core_web_sm")

BASE_DIR = os.path.dirname(__file__)
DATA_DIR = os.path.join(BASE_DIR, "data")
print("JOB PROFILE FILE PATH:", os.path.join(DATA_DIR, "job_profiles.json"))

# ==============================
# Load skills
# ==============================
with open(os.path.join(DATA_DIR, "skills.json"), "r", encoding="utf-8") as f:
    SKILLS = json.load(f).get("generated", [])

SKILLS = list(set(s.lower() for s in SKILLS))

matcher = PhraseMatcher(nlp.vocab, attr="LOWER")
matcher.add("SKILL", [nlp.make_doc(skill) for skill in SKILLS])

# ==============================
# Load job profiles
# ==============================
with open(os.path.join(DATA_DIR, "job_profiles.json"), "r", encoding="utf-8") as f:
    JOB_PROFILES = json.load(f)

print("Loaded Python Developer skills:", JOB_PROFILES["Python Developer"]["required_skills"])

# ==============================
# Soft skill detection
# ==============================
SOFT_SKILL_KEYWORDS = {
    "communication": ["communication", "communicate", "present", "presentation"],
    "teamwork": ["teamwork", "team", "collaborate", "collaboration"],
    "leadership": ["leadership", "lead", "manage", "mentor"],
    "problem solving": ["problem solving", "debug", "resolve", "troubleshoot"],
    "adaptability": ["adaptable", "flexible", "quick learner"],
}

def extract_soft_skills(text: str):
    text_lower = text.lower()

    return [
        skill
        for skill, keywords in SOFT_SKILL_KEYWORDS.items()
        if any(k in text_lower for k in keywords)
    ]


# ==============================
# Health checks
# ==============================
def has_email(text: str):
    return bool(re.search(r"\b[\w\.-]+@[\w\.-]+\.\w+\b", text))

def has_phone(text: str):
    return bool(re.search(r"\b\d{10}\b|\+\d{1,3}\s?\d{10}", text))


# ==============================
# Resume quality score
# ==============================
def calculate_quality_score(skill_count, readability_score):

    score = min(skill_count * 2, 60)

    score += 40 if readability_score >= 60 else 20

    return min(score, 100)


# ==============================
# Core resume analysis
# ==============================
def analyze_resume_text(text: str, target_role: str | None = None):

    doc = nlp(text)

    # -------- Hard skills --------
    found_skills = {
        doc[start:end].text.lower()
        for _, start, end in matcher(doc)
    }

    # -------- Readability --------
    readability_score = textstat.flesch_reading_ease(text)

    readability_feedback = (
        "Easy to read"
        if readability_score >= 60
        else "Moderate"
        if readability_score >= 30
        else "Hard to read"
    )

    # -------- Soft skills --------
    soft_skills = extract_soft_skills(text)

    # -------- Quality score --------
    quality_score = calculate_quality_score(len(found_skills), readability_score)

    # ==================================================
    # DOMAIN RECOMMENDATION ENGINE
    # ==================================================

    recommended_domains = []

    for role, profile in JOB_PROFILES.items():

        required = set(skill.lower() for skill in profile.get("required_skills", []))

        matched = found_skills & required
        missing = required - found_skills

        score = round((len(matched) / len(required)) * 100) if required else 0

        recommended_domains.append({
            "domain": role,
            "score": score,
            "quality_score": score,
            "matched_skills": sorted(list(matched)),
            "missing_skills": sorted(list(missing))
        })

    recommended_domains.sort(key=lambda x: x["score"], reverse=True)

    recommended_domains = recommended_domains[:5]

    # ==================================================
    # ORIGINAL ROLE BASED LOGIC
    # ==================================================

    domain_skills = []
    skills_to_learn = []
    match_score = 0

    if target_role and target_role in JOB_PROFILES:

        required = set(JOB_PROFILES[target_role]["required_skills"])

        domain_skills = sorted(found_skills & required)

        skills_to_learn = sorted(required - found_skills)

        match_score = round((len(domain_skills) / len(required)) * 100) if required else 0

    # ==================================================
    # FINAL RESPONSE
    # ==================================================

    return {

        "target_role": target_role or "",

        "match_score": match_score,
        "quality_score": quality_score,

        "domain_skills": domain_skills,
        "skills_to_learn": skills_to_learn,

        "recommended_domains": recommended_domains,

        "found_skills": sorted(list(found_skills)),

        "soft_skills": soft_skills,

        "health_checks": {
            "has_email": has_email(text),
            "has_phone": has_phone(text),
            "readability_feedback": readability_feedback
        }
    }