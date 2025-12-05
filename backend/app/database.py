from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "postgresql+psycopg2://isd:isd2025@localhost:5432/extra_africa"

engine = create_engine(DATABASE_URL, echo=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()
try:
    connection = engine.connect()
    print("Connexion réussie à PostgreSQL !")
    connection.close()
except Exception as e:
    print("Erreur de connexion :", e)
    
