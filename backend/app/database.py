# backend/app/database.py

import os
from sqlalchemy import create_engine, text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# ============================================
# POSTGRESQL
# ============================================

DB_PASSWORD = "2006"  # Votre mot de passe

SQLALCHEMY_DATABASE_URL = f"postgresql://postgres:{DB_PASSWORD}@localhost:5432/isd_extra_db"

print(f"🔗 Connexion à PostgreSQL: isd_extra_db")

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    pool_pre_ping=True,
    echo=False
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ✅ TEST DE CONNEXION (CORRIGÉ)
try:
    with engine.connect() as conn:
        # ✅ Utiliser text() pour les requêtes SQL brutes
        result = conn.execute(text("SELECT 1"))
        print("✅ ✅ ✅ CONNEXION POSTGRESQL RÉUSSIE ! ✅ ✅ ✅")
except Exception as e:
    print(f"❌ ERREUR: {e}")
    print("⚠️  Vérifiez votre mot de passe PostgreSQL et que le serveur est démarré")
    
    
