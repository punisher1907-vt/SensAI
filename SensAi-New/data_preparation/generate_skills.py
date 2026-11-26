# backend/generate_skills.py

import pandas as pd
import spacy
import json

# --- CONFIGURATION ---
# IMPORTANT: Make sure this filename matches the CSV file in your folder!
DATASET_PATH = "Resume.csv" 
OUTPUT_PATH = "skills.json"

# List of categories from the dataset to be included for analysis.
# You can add or remove categories as you see fit.
# A more focused list of CSE/IT roles based on your CSV file
CSE_CATEGORIES = [
    'Automation Testing',
    'Blockchain',
    'Business Analyst',
    'Data Science',
    'Database',
    'DevOps Engineer',
    'DotNet Developer',
    'ETL Developer',
    'Hadoop',
    'Java Developer',
    'Network Security Engineer',
    'PMO',
    'Python Developer',
    'SAP Developer',
    'Testing',
    'Web Designing'
]

# --- SCRIPT LOGIC ---

def generate_skill_set():
    """
    Reads a CSV of resumes, processes the text using spaCy to identify
    potential skills, and returns a unique set of skills.
    """
    print("Loading spaCy model...")
    nlp = spacy.load('en_core_web_sm')
    print("Model loaded.")

    try:
        print(f"Reading dataset from {DATASET_PATH}...")
        df = pd.read_csv(DATASET_PATH)
        print("Dataset loaded.")
    except FileNotFoundError:
        print(f"ERROR: The file '{DATASET_PATH}' was not found.")
        print("Please make sure the CSV file is in the 'backend' folder and the name is correct.")
        return None

    # Filter for only the specified CSE categories
    df_cse = df[df['Category'].isin(CSE_CATEGORIES)]
    if df_cse.empty:
        print("Warning: No resumes found for the specified CSE categories. Check the category names.")
        return None
    
    print(f"Filtered down to {len(df_cse)} CSE-related resumes.")

    # A set to store unique skills
    skills = set()
    
    # Words to ignore - these are often picked up but aren't skills
    stop_words = {'details', 'company', 'months', 'description', 'project', 'exprience', 'skill',
                  'january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 
                  'september', 'october', 'november', 'december', 'technology', 'role', 'year', 'etc'}

    print("Processing resumes to extract skills...")
    # Iterate over each resume text in the filtered dataframe
    for resume_text in df_cse['Resume']:
        doc = nlp(resume_text)
        
        # We will extract Nouns and Proper Nouns as potential skills
        for token in doc:
            if not token.is_stop and not token.is_punct and (token.pos_ == 'NOUN' or token.pos_ == 'PROPN'):
                skill = token.lemma_.lower().strip()
                if skill and len(skill) > 1 and skill not in stop_words:
                    skills.add(skill)

    print(f"Found {len(skills)} unique potential skills.")
    return list(skills)

def save_skills_to_json(skills_list, path):
    """
    Saves the list of skills to a JSON file.
    """
    skill_data = {"generated": sorted(skills_list)}
    
    with open(path, 'w') as f:
        json.dump(skill_data, f, indent=4)
    print(f"Successfully saved skills to {path}")

# --- MAIN EXECUTION ---
if __name__ == '__main__':
    extracted_skills = generate_skill_set()
    if extracted_skills:
        save_skills_to_json(extracted_skills, OUTPUT_PATH)