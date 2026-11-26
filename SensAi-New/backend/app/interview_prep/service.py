from .utils import run_query, get_connection
import random


# ---------------- GET DOMAINS ----------------
def get_domains():
    rows = run_query(
        "SELECT DISTINCT domain FROM Questions ORDER BY domain",
        fetch="all"
    )
    return [r["domain"] for r in rows] if rows else []


# ---------------- START INTERVIEW ----------------
def start_interview(domain, question_count, user_id=None):

    print("🔥 DOMAIN RECEIVED:", domain)
    print("🔥 QUESTION COUNT:", question_count)

    # 🔥 CLEAN INPUT
    domain = domain.strip()

    # 🔥 DEFAULT SAFETY
    try:
        question_count = int(question_count)
    except:
        question_count = 10

    conn = get_connection()
    cursor = conn.cursor()

    try:

        # ---------------- QUESTION DISTRIBUTION ----------------
        if question_count == 10:
            easy_count = 4
            medium_count = 3
            hard_count = 3

        elif question_count == 20:
            easy_count = 8
            medium_count = 6
            hard_count = 6

        else:
            # DEFAULT 30
            easy_count = 10
            medium_count = 10
            hard_count = 10

        # ---------------- EASY QUESTIONS ----------------
        cursor.execute(f"""
            SELECT TOP {easy_count}
                id,
                question,
                option_a,
                option_b,
                option_c,
                option_d,
                difficulty,
                skill_tag
            FROM Questions
            WHERE LOWER(domain) = LOWER(?)
            AND LOWER(difficulty) = 'easy'
            ORDER BY NEWID()
        """, (domain,))

        easy_rows = cursor.fetchall()

        # ---------------- MEDIUM QUESTIONS ----------------
        cursor.execute(f"""
            SELECT TOP {medium_count}
                id,
                question,
                option_a,
                option_b,
                option_c,
                option_d,
                difficulty,
                skill_tag
            FROM Questions
            WHERE LOWER(domain) = LOWER(?)
            AND LOWER(difficulty) IN ('medium', 'moderate')
            ORDER BY NEWID()
        """, (domain,))

        medium_rows = cursor.fetchall()

        # ---------------- HARD QUESTIONS ----------------
        cursor.execute(f"""
            SELECT TOP {hard_count}
                id,
                question,
                option_a,
                option_b,
                option_c,
                option_d,
                difficulty,
                skill_tag
            FROM Questions
            WHERE LOWER(domain) = LOWER(?)
            AND LOWER(difficulty) = 'hard'
            ORDER BY NEWID()
        """, (domain,))

        hard_rows = cursor.fetchall()

        # ---------------- COMBINE ALL QUESTIONS ----------------
        all_rows = easy_rows + medium_rows + hard_rows

        # ---------------- RANDOMIZE FINAL ORDER ----------------
        random.shuffle(all_rows)

        print("🔥 TOTAL QUESTIONS FETCHED:", len(all_rows))

        if not all_rows:
            return []

        questions = []

        for row in all_rows:

            row_dict = {
                "id": row[0],
                "question": row[1],
                "option_a": row[2],
                "option_b": row[3],
                "option_c": row[4],
                "option_d": row[5],
                "difficulty": row[6],
                "skill_tag": row[7]
            }

            questions.append({
                "id": row_dict["id"],
                "question": row_dict["question"],
                "options": [
                    row_dict["option_a"],
                    row_dict["option_b"],
                    row_dict["option_c"],
                    row_dict["option_d"]
                ],
                "difficulty": row_dict["difficulty"],
                "skill_tag": row_dict["skill_tag"]
            })

        return questions

    except Exception as e:
        print("❌ DB ERROR:", e)
        return []

    finally:
        conn.close()


# ---------------- SUBMIT INTERVIEW ----------------
def submit_interview(answers):

    if not answers:
        return {
            "score": 0,
            "total": 0,
            "detailed_answers": [],
            "feedback_summary": "No answers submitted",
            "strengths": [],
            "weaknesses": []
        }

    question_ids = [ans["question_id"] for ans in answers]
    placeholders = ','.join(['?'] * len(question_ids))

    rows = run_query(f"""
        SELECT id, correct_answer, difficulty, skill_tag
        FROM Questions
        WHERE id IN ({placeholders})
    """, tuple(question_ids), fetch="all")

    if not rows:
        return {}

    question_map = {row["id"]: row for row in rows}

    score = 0
    max_score = 0
    skill_map = {}
    detailed_answers = []

    for ans in answers:

        qid = ans["question_id"]
        selected = ans["selected"]

        if qid not in question_map:
            continue

        q = question_map[qid]

        difficulty = q["difficulty"].lower()
        correct_answer = q["correct_answer"]
        skill_tag = q["skill_tag"]

        # ---------------- SCORING LOGIC ----------------
        if difficulty == "easy":
            weight = 1

        elif difficulty in ["medium", "moderate"]:
            weight = 2

        else:
            weight = 3

        max_score += weight

        is_correct = selected == correct_answer

        if is_correct:
            score += weight

        # ---------------- SKILL ANALYTICS ----------------
        if skill_tag not in skill_map:
            skill_map[skill_tag] = {
                "correct": 0,
                "total": 0
            }

        skill_map[skill_tag]["total"] += 1

        if is_correct:
            skill_map[skill_tag]["correct"] += 1

        detailed_answers.append({
            "question_id": qid,
            "selected": selected,
            "correct_answer": correct_answer,
            "is_correct": is_correct,
            "difficulty": difficulty,
            "skill_tag": skill_tag
        })

    strengths = []
    weaknesses = []
    feedback = []

    # ---------------- GENERATE FEEDBACK ----------------
    for skill, data in skill_map.items():

        accuracy = data["correct"] / data["total"]

        if accuracy < 0.5:
            weaknesses.append(skill)
            feedback.append(f"Weak in {skill}. Practice more.")

        elif accuracy < 0.8:
            feedback.append(f"Moderate in {skill}. Improve further.")

        else:
            strengths.append(skill)

    return {
        "score": score,
        "total": max_score,
        "detailed_answers": detailed_answers,
        "feedback_summary": " | ".join(feedback),
        "strengths": strengths,
        "weaknesses": weaknesses
    }