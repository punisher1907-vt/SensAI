from flask import Blueprint

interview_prep_bp = Blueprint(
    "interview_prep",
    __name__,
    url_prefix="/interview"
)

# IMPORTANT: import routes AFTER blueprint creation
from .routes import *
