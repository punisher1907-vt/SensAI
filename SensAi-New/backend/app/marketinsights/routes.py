from flask import Blueprint, jsonify
import json
import os

market_bp = Blueprint("marketinsights", __name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(BASE_DIR, "marketData.json")


def load_market_data():
    """Load market insights data from marketData.json"""
    try:
        with open(DATA_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {}


@market_bp.route("/market-insights/domains", methods=["GET"])
def get_market_domains():
    """
    Return ONLY the domains available in marketData.json.
    This ensures frontend list is always correct.
    """
    market_data = load_market_data()
    return jsonify(sorted(list(market_data.keys())))


@market_bp.route("/market-insights/<path:role>", methods=["GET"])
def get_market_insights_by_role(role):
    market_data = load_market_data()

    role = role.strip()

    if role not in market_data:
        return jsonify({"error": f"No market data found for '{role}'"}), 404

    return jsonify({
        "role": role,
        **market_data[role]
    })


@market_bp.route("/market-insights", methods=["GET"])
def get_all_market_insights():
    market_data = load_market_data()
    return jsonify(market_data)
