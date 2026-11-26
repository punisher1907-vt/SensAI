import os
import json

DATA_FOLDER = os.path.join(os.path.dirname(__file__), "data")


def normalize_domain_name(name: str) -> str:
    """
    Normalize domain names so that small differences do not break roadmap loading.
    Example:
      "DotNet Developer" == ".NET Developer" == "dotnet developer"
      "Web Designing" == "Web Design"
    """
    if not name:
        return ""

    name = name.strip().lower()

    # Common normalization rules
    name = name.replace("&", "and")
    name = name.replace(".", "")
    name = name.replace("_", " ")
    name = name.replace("-", " ")

    # Remove extra spaces
    name = " ".join(name.split())

    # Fix common domain naming variations
    replacements = {
        "web design": "web designing",
        "web designing": "web designing",

        "network security": "network security engineer",
        "network security engineer": "network security engineer",

        "dotnet developer": "dotnet developer",
        "net developer": "dotnet developer",
        ".net developer": "dotnet developer",

        "database administrator": "database",
        "database": "database",

        "hadoop developer": "hadoop",
        "hadoop": "hadoop",
    }

    return replacements.get(name, name)


def get_available_domains_from_files():
    """
    Reads all roadmap JSON files and returns their domain names.
    """
    domains = []

    if not os.path.exists(DATA_FOLDER):
        return domains

    for file in os.listdir(DATA_FOLDER):
        if file.endswith(".json"):
            file_path = os.path.join(DATA_FOLDER, file)

            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    domain = data.get("domain")
                    if domain:
                        domains.append(domain)
            except Exception:
                continue

    return domains


def get_roadmap_by_domain(domain_name: str):
    """
    Return full roadmap JSON for a given domain.

    IMPORTANT:
    We compare normalized names, so Resume Analyzer domain names will work
    even if roadmap JSON uses slightly different names.
    """
    if not domain_name:
        return None

    target = normalize_domain_name(domain_name)

    if not os.path.exists(DATA_FOLDER):
        return None

    for file in os.listdir(DATA_FOLDER):
        if file.endswith(".json"):
            file_path = os.path.join(DATA_FOLDER, file)

            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    data = json.load(f)

                file_domain = data.get("domain", "")
                file_domain_normalized = normalize_domain_name(file_domain)

                if file_domain_normalized == target:
                    return data

            except Exception:
                continue

    return None
