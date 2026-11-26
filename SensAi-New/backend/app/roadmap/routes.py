from flask import jsonify, abort
from . import roadmap_bp
from .service import get_roadmap_by_domain

import os
import json


def load_market_domains():
    """
    Load domain list from marketData.json so roadmap matches Resume Analyzer.
    """
    base_dir = os.path.dirname(os.path.abspath(__file__))

    market_data_path = os.path.join(base_dir, "..", "marketinsights", "marketData.json")
    market_data_path = os.path.abspath(market_data_path)

    try:
        with open(market_data_path, "r", encoding="utf-8") as f:
            data = json.load(f)
            return sorted(list(data.keys()))
    except Exception:
        return []


@roadmap_bp.route("/domains", methods=["GET"])
def get_roadmap_domains():
    """
    Return list of domains based on Resume Analyzer dropdown domains.
    """
    domains = load_market_domains()
    return jsonify(domains)


@roadmap_bp.route("/<domain_name>", methods=["GET"])
def get_roadmap(domain_name):
    """
    Return full roadmap for a given domain.
    """
    roadmap = get_roadmap_by_domain(domain_name)

    if roadmap is None:
        abort(404, description="Roadmap not found for this domain")

    return jsonify(roadmap)
