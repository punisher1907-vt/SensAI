import os
import json
import pyodbc

# ===== DB CONNECTION =====
conn = pyodbc.connect(
    "DRIVER={SQL Server};"
    "SERVER=HPVICTUSOP\\SQLEXPRESS2025;"
    "DATABASE=SensAI_DB;"
    "Trusted_Connection=yes;"
)

cursor = conn.cursor()

print("✅ Connected Successfully!")

# ===== INSERT QUERY =====
query = """
INSERT INTO Questions 
(domain, difficulty, question, option_a, option_b, option_c, option_d, correct_answer, skill_tag, explanation)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
"""

# ===== CURRENT FOLDER =====
folder_path = os.path.dirname(__file__)

# ===== LOOP FILES =====
for file_name in os.listdir(folder_path):

    if not file_name.endswith(".json"):
        continue

    print(f"📂 Processing: {file_name}")

    file_path = os.path.join(folder_path, file_name)

    with open(file_path, "r", encoding="utf-8") as file:
        data = json.load(file)

        for item in data:
            cursor.execute(query,
                item['domain'],
                item['difficulty'],
                item['question'],
                item['option_a'],
                item['option_b'],
                item['option_c'],
                item['option_d'],
                item['correct_answer'],
                item['skill_tag'],
                item['explanation']
            )

# ===== SAVE =====
conn.commit()
cursor.close()
conn.close()

print("🎉 ALL QUESTIONS INSERTED SUCCESSFULLY!")