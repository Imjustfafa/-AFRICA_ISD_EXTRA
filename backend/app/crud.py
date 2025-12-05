# crud.py
from sqlalchemy.orm import Session
from passlib.context import CryptContext
from backend.app.models import Utilisateur, Source, TacheExtraction
from backend.app.schema import UtilisateurCreate
from datetime import datetime

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# --- Utilisateur
def get_user_by_email(db: Session, email: str):
    return db.query(Utilisateur).filter(Utilisateur.email == email).first()

def create_user(db: Session, user_in: UtilisateurCreate):
    hashed = pwd_context.hash(user_in.mot_de_passe)
    db_user = Utilisateur(
        nom=user_in.nom,
        email=user_in.email,
        mot_de_passe_hash=hashed,
        actif=True,
        verifie=False,
        created_at=datetime.utcnow()
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

# --- Source
def create_source(db: Session, source_data):
    src = Source(
        nom=source_data.nom,
        type=source_data.type,
        base_url=source_data.base_url,
        config=source_data.config,
        actif=source_data.actif
    )
    db.add(src)
    db.commit()
    db.refresh(src)
    return src

def list_sources(db: Session, skip: int = 0, limit: int = 100):
    return db.query(Source).offset(skip).limit(limit).all()

# --- Tâche
def create_tache(db: Session, tache_data):
    t = TacheExtraction(
        source_id=tache_data.source_id,
        nom=tache_data.nom,
        params=tache_data.params,
        planification=tache_data.planification
    )
    db.add(t)
    db.commit()
    db.refresh(t)
    return t

def list_taches(db: Session, skip: int = 0, limit: int = 100):
    return db.query(TacheExtraction).offset(skip).limit(limit).all()
