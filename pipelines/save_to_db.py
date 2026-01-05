
from sqlalchemy import create_engine, MetaData, Table, Column, Integer, String, JSON, DateTime
from sqlalchemy.orm import sessionmaker
from datetime import datetime
import os
from dotenv import load_dotenv
from extraction.utils.logger import get_logger

logger = get_logger("save_to_db")
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), "..", ".env"))
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql+psycopg2://farida:2006@localhost:5432/extra_africa")

engine = create_engine(DATABASE_URL, echo=False)
SessionLocal = sessionmaker(bind=engine)
metadata = MetaData()

extracted = Table(
    "extractions", metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("source", String(255)),
    Column("data", JSON),
    Column("created_at", DateTime),
)    

def init_db():
    metadata.create_all(engine)
    logger.info("Checked/created table \\\"extractions\\\".")

def save_items(source_name, items):
    if not items:
        logger.warning("save_items called with empty items.")
        return 0
    init_db()
    db = SessionLocal()
    try:
        for item in items:
            db.execute(extracted.insert().values(
                source=source_name,
                data=item,
                created_at=datetime.utcnow()
            ))
        db.commit()
        logger.info(f"Saved {len(items)} items to DB (source={source_name}).")
        return len(items)
    except Exception as e:
        logger.exception("Erreur lors de l'insertion en DB")
        db.rollback()
        raise
    finally:
        db.close()
