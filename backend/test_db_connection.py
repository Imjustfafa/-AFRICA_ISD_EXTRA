# backend/test_db_connection.py

import psycopg2
from dotenv import load_dotenv
import os

load_dotenv()

def test_connection():
    try:
        print("🔄 Test de connexion PostgreSQL...")
        
        conn = psycopg2.connect(
            host="localhost",
            port=5432,
            database="extra_africa",
            user="farida",
            password="2006",
            options="-c client_encoding=utf8"
        )
        
        print("✅ Connexion réussie!")
        
        cursor = conn.cursor()
        cursor.execute("SELECT version();")
        version = cursor.fetchone()
        print(f"📊 PostgreSQL version: {version[0]}")
        
        cursor.close()
        conn.close()
        
    except Exception as e:
        print(f"❌ Erreur: {e}")

if __name__ == "__main__":
    test_connection()