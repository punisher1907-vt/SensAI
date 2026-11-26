from flask import Blueprint, request, jsonify, session
from .utils import read_pdf_text
from .service import analyze_resume_text, JOB_PROFILES

from models import Resume, ResumeDomain, ResumeAnalysis
from extensions import db

import hashlib
import re

# =========================
# HELPERS
# =========================
def get_hash(text):
    return hashlib.md5(text.encode()).hexdigest()


def extract_name(text):
    lines = text.strip().split("\n")

    for line in lines[:5]:
        words = line.strip().split()
        if 2 <= len(words) <= 4:
            return line.strip().lower()

    return ""


resume_bp = Blueprint("resume_analyzer", __name__)


# =========================
# GET ROLES
# =========================
@resume_bp.route("/roles", methods=["GET"])
def get_roles():
    return jsonify(sorted(JOB_PROFILES.keys()))


# =========================
# ANALYZE RESUME
# =========================
@resume_bp.route("/analyze-resume", methods=["POST"])
def analyze_resume():

    # 🔒 Check login
    if "user_id" not in session:
        return jsonify({"error": "Login required"}), 401

    if "resume" not in request.files:
        return jsonify({"error": "Resume file missing"}), 400

    file = request.files["resume"]
    target_role = request.form.get("role")

    text = read_pdf_text(file.read())

    if not text.strip():
        return jsonify({"error": "Unable to read resume"}), 400

    # =========================
    # 🔥 NAME VALIDATION (NEW)
    # =========================
    db_name = session.get("username", "").lower()
    resume_name = extract_name(text)

    if db_name:
        db_parts = db_name.split()  # first + last name

        # Ensure at least first & last match
        if len(db_parts) >= 2:
            first_name = db_parts[0]
            last_name = db_parts[-1]

            if first_name not in resume_name or last_name not in resume_name:
                return jsonify({
                    "error": "Resume does not match your registered name"
                }), 400
        else:
            # fallback for single name
            if db_name not in resume_name:
                return jsonify({
                    "error": "Resume does not match your registered name"
                }), 400

    # 🔍 Run analysis
    analysis = analyze_resume_text(text, target_role)

    # =========================
    # 💾 SAVE RESUME
    # =========================
    resume = Resume(
        user_id=session["user_id"],
        filename=file.filename,
        content=text
    )

    db.session.add(resume)
    db.session.commit()

    # =========================
    # 💾 SAVE DOMAIN RESULTS
    # =========================
    domain_results = analysis.get("recommended_domains", [])

    for d in domain_results:
        domain_entry = ResumeDomain(
            resume_id=resume.id,
            domain=d.get("domain"),
            score=d.get("score")
        )
        db.session.add(domain_entry)

    # =========================
    # 💾 SAVE ANALYSIS
    # =========================
    analysis_entry = ResumeAnalysis(
        resume_id=resume.id,
        score=analysis.get("quality_score", 0)
    )

    top_domain = domain_results[0] if domain_results else {}

    analysis_entry.set_skills(top_domain.get("matched_skills", []))
    analysis_entry.set_skills_to_learn(top_domain.get("missing_skills", []))
    analysis_entry.set_soft_skills(analysis.get("soft_skills", []))
    analysis_entry.set_health(analysis.get("health_checks", {}))

    db.session.add(analysis_entry)
    db.session.commit()

    # =========================
    # 🔄 COMPARISON LOGIC
    # =========================
    comparison = None

    previous_resume = Resume.query.filter_by(user_id=session["user_id"])\
        .order_by(Resume.id.desc()).offset(1).first()

    if previous_resume:

        if get_hash(previous_resume.content) == get_hash(text):
            comparison = {
                "same_resume": True
            }

        else:
            current_name = extract_name(text)
            previous_name = extract_name(previous_resume.content)

            if current_name and previous_name and current_name != previous_name:
                comparison = {
                    "different_person": True
                }

            else:
                prev_analysis = ResumeAnalysis.query.filter_by(
                    resume_id=previous_resume.id
                ).first()

                if prev_analysis:
                    old_skills = set(prev_analysis.get_skills())
                    new_skills = set(top_domain.get("matched_skills", []))

                    new_score = analysis.get("quality_score", 0)
                    old_score = prev_analysis.score

                    comparison = {
                        "same_resume": False,
                        "different_person": False,
                        "score_improvement": new_score - old_score,
                        "added_skills": list(new_skills - old_skills),
                        "removed_skills": list(old_skills - new_skills)
                    }

    return jsonify({
        "filename": file.filename,
        "analysis": analysis,
        "comparison": comparison
    })