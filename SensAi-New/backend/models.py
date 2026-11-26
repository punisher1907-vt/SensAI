from extensions import db
from flask_bcrypt import Bcrypt
from datetime import datetime
import json

bcrypt = Bcrypt()


# =========================
# USER TABLE
# =========================
class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100))
    email = db.Column(db.String(120), unique=True)
    password = db.Column(db.String(255))

    def set_password(self, password):
        self.password = bcrypt.generate_password_hash(password).decode('utf-8')

    def check_password(self, password):
        return bcrypt.check_password_hash(self.password, password)


# =========================
# RESUME TABLE
# =========================
class Resume(db.Model):
    __tablename__ = "resumes"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer)
    filename = db.Column(db.String(255))
    content = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)


# =========================
# DOMAIN MATCH RESULTS
# =========================
class ResumeDomain(db.Model):
    __tablename__ = "resume_domains"

    id = db.Column(db.Integer, primary_key=True)
    resume_id = db.Column(db.Integer)
    domain = db.Column(db.String(100))
    score = db.Column(db.Float)


# =========================
# DETAILED ANALYSIS RESULTS
# =========================
class ResumeAnalysis(db.Model):
    __tablename__ = "resume_analysis"

    id = db.Column(db.Integer, primary_key=True)
    resume_id = db.Column(db.Integer)

    score = db.Column(db.Integer)

    # Store lists as JSON string
    skills = db.Column(db.Text)
    skills_to_learn = db.Column(db.Text)
    soft_skills = db.Column(db.Text)

    # Store health info as JSON
    health = db.Column(db.Text)

    def set_skills(self, skills_list):
        self.skills = json.dumps(skills_list)

    def get_skills(self):
        return json.loads(self.skills or "[]")

    def set_skills_to_learn(self, skills_list):
        self.skills_to_learn = json.dumps(skills_list)

    def get_skills_to_learn(self):
        return json.loads(self.skills_to_learn or "[]")

    def set_soft_skills(self, skills_list):
        self.soft_skills = json.dumps(skills_list)

    def get_soft_skills(self):
        return json.loads(self.soft_skills or "[]")

    def set_health(self, health_dict):
        self.health = json.dumps(health_dict)

    def get_health(self):
        return json.loads(self.health or "{}")
    
# =========================
# INTERVIEW HISTORY TABLE
# =========================
class InterviewHistory(db.Model):
    __tablename__ = "interview_history"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer)

    domain = db.Column(db.String(100))
    difficulty = db.Column(db.String(50))

    score = db.Column(db.Integer)
    total = db.Column(db.Integer)

    created_at = db.Column(db.DateTime, default=datetime.utcnow)