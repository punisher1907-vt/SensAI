from flask import request, jsonify, session

from . import interview_prep_bp

from .service import (
    get_domains,
    start_interview,
    submit_interview
)

from models import InterviewHistory
from extensions import db


# ---------------- GET DOMAINS ----------------
@interview_prep_bp.route("/domains", methods=["GET"])
def fetch_domains():

    domains = get_domains()

    return jsonify(domains)


# ---------------- START INTERVIEW ----------------
@interview_prep_bp.route("/start", methods=["POST"])
def start():

    data = request.get_json() or {}

    domain = data.get("domain")

    # 🔥 NEW
    question_count = data.get("question_count", 10)

    print("👉 DOMAIN:", domain)
    print("👉 QUESTION COUNT:", question_count)

    if not domain:
        return jsonify({
            "error": "Domain is required"
        }), 400

    user_id = session.get("user_id")

    # 🔥 UPDATED
    questions = start_interview(
        domain,
        question_count,
        user_id
    )

    if not questions:

        return jsonify({
            "error": "No questions found"
        }), 400

    return jsonify({
        "domain": domain,
        "question_count": question_count,
        "questions": questions
    })


# ---------------- SUBMIT INTERVIEW ----------------
@interview_prep_bp.route("/submit", methods=["POST"])
def submit():

    data = request.get_json() or {}

    answers = data.get("answers", [])

    domain = data.get("domain")

    # 🔥 NEW
    question_count = data.get("question_count", 10)

    if not answers:

        return jsonify({
            "error": "Answers are required"
        }), 400

    # 🔥 SCORE + ANALYTICS
    result = submit_interview(answers)

    score = result.get("score")
    total = result.get("total")

    detailed_answers = result.get(
        "detailed_answers",
        []
    )

    # ---------------- SAVE HISTORY ----------------
    if "user_id" in session:

        user_id = session["user_id"]

        try:

            # 🔥 SAVE INTERVIEW HISTORY
            interview = InterviewHistory(
                user_id=user_id,
                domain=domain,

                # 🔥 STORE QUESTION COUNT
                difficulty=f"{question_count} Questions",

                score=score,
                total=total
            )

            db.session.add(interview)
            db.session.commit()

            # 🔥 SAVE EACH ANSWER
            for ans in detailed_answers:

                db.session.execute("""
                    INSERT INTO interview_answers 
                    (
                        user_id,
                        question_id,
                        selected_answer,
                        is_correct,
                        skill_tag,
                        difficulty
                    )
                    VALUES (?, ?, ?, ?, ?, ?)
                """, (
                    user_id,
                    ans["question_id"],
                    ans["selected"],
                    ans["is_correct"],
                    ans["skill_tag"],
                    ans["difficulty"]
                ))

            db.session.commit()

        except Exception as e:

            print("DB Save Error:", e)

            db.session.rollback()

    return jsonify(result)