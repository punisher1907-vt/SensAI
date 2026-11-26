# backend/generate_profiles.py

import pandas as pd
import spacy
import json
from collections import Counter
from spacy.matcher import PhraseMatcher # Import PhraseMatcher

# --- CONFIGURATION ---
DATASET_PATH = "Resume.csv"
OUTPUT_PATH = "job_profiles.json"
TOP_N_SKILLS = 15

CSE_ROLES_TO_KEEP = [
    'Data Science', 'Web Designing', 'Java Developer', 'Business Analyst',
    'SAP Developer', 'Automation Testing', 'Python Developer', 'DevOps Engineer',
    'Network Security Engineer', 'PMO', 'Database', 'Hadoop', 'ETL Developer',
    'DotNet Developer', 'Blockchain', 'Testing'
]

# --- SCRIPT LOGIC ---
def generate_job_profiles():
    print("Loading spaCy model...")
    nlp = spacy.load('en_core_web_sm')
    print("Model loaded.")

    try:
        # Using the built-in master skill list
        print("Loading built-in master skills list...")
        all_skills = [
            'python', 'java', 'c#', 'c++', 'javascript', 'typescript', 'sql', 'php', 'swift', 'kotlin', 'go', 'rust', 'ruby',
            'html', 'css', 'react', 'angular', 'vue', 'node.js', 'express.js', 'django', 'flask', 'spring boot', 'asp.net',
            'pandas', 'numpy', 'scikit-learn', 'tensorflow', 'pytorch', 'keras', 'matplotlib', 'seaborn', 'nlp', 'computer vision',
            'aws', 'azure', 'google cloud', 'gcp', 'docker', 'kubernetes', 'git', 'jenkins', 'ansible', 'terraform', 'ci/cd',
            'mysql', 'postgresql', 'mongodb', 'redis', 'sqlite', 'oracle', 'sql server', 'cassandra',
            'linux', 'unix', 'bash', 'powershell', 'windows',
            'api', 'rest', 'graphql', 'microservices', 'json', 'xml',
            'agile', 'scrum', 'jira', 'testing', 'automation', 'selenium', 'junit', 'jest',
            'blockchain', 'cybersecurity', 'encryption', 'networking', 'tableau', 'power bi', 'sap', 'hadoop', 'spark', 'kafka'
        ]
        print(f"Loaded {len(all_skills)} master skills.")

        print(f"Reading dataset from {DATASET_PATH}...")
        df = pd.read_csv(DATASET_PATH)
        print("Dataset loaded.")
    except FileNotFoundError as e:
        print(f"ERROR: A required file was not found. {e}")
        return

    # --- NEW: Setup PhraseMatcher here for accurate skill extraction ---
    matcher = PhraseMatcher(nlp.vocab, attr='LOWER')
    patterns = [nlp.make_doc(skill) for skill in all_skills]
    matcher.add('SKILL', patterns)
    
    job_profiles = {}
    
    print(f"Filtering for {len(CSE_ROLES_TO_KEEP)} specified CSE roles...")
    for category in CSE_ROLES_TO_KEEP:
        print(f"Processing category: {category}...")
        
        category_df = df[df['Category'] == category]
        if category_df.empty:
            print(f"  - Warning: Category '{category}' not found. Skipping.")
            continue
            
        all_skills_in_category = []
        
        for resume_text in category_df['Resume']:
            doc = nlp(resume_text)
            # --- UPGRADED LOGIC: Use PhraseMatcher for consistency ---
            matches = matcher(doc)
            for match_id, start, end in matches:
                span = doc[start:end]
                all_skills_in_category.append(span.text.lower())
        
        skill_counts = Counter(all_skills_in_category)
        top_skills = [skill for skill, count in skill_counts.most_common(TOP_N_SKILLS)]
        
        job_profiles[category] = {
            "description": f"Skills commonly found in {category} resumes.",
            "required_skills": top_skills
        }

    with open(OUTPUT_PATH, 'w') as f:
        json.dump(job_profiles, f, indent=4)
        
    print(f"\nSuccessfully generated and saved {len(job_profiles)} filtered CSE profiles to {OUTPUT_PATH}")

if __name__ == '__main__':
    generate_job_profiles()