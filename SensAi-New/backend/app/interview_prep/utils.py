import pyodbc

# ---------------- DB CONFIG ----------------
DB_CONFIG = {
    "driver": "SQL Server",
    "server": "HPVICTUSOP\\SQLEXPRESS2025",
    "database": "SensAI_DB",
}


# 🔥 CONNECTION FUNCTION (REQUIRED)
def get_connection():
    return pyodbc.connect(
        f"DRIVER={{{DB_CONFIG['driver']}}};"
        f"SERVER={DB_CONFIG['server']};"
        f"DATABASE={DB_CONFIG['database']};"
        "Trusted_Connection=yes;"
    )


# 🔥 GENERIC QUERY FUNCTION
def run_query(query, params=None, fetch=None, commit=False):
    conn = None
    cursor = None

    try:
        conn = get_connection()
        cursor = conn.cursor()

        cursor.execute(query, params or ())

        columns = [column[0] for column in cursor.description] if cursor.description else []

        result = None

        if fetch == "one":
            row = cursor.fetchone()
            if row:
                result = dict(zip(columns, row))

        elif fetch == "all":
            rows = cursor.fetchall()
            result = [dict(zip(columns, row)) for row in rows]

        if commit:
            conn.commit()

        return result

    except Exception as e:
        print("DB ERROR:", e)
        return None

    finally:
        if cursor:
            cursor.close()
        if conn:
            conn.close()