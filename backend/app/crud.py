from sqlalchemy.orm import Session
from datetime import datetime
from backend.app.models import Utilisateur, Source, TacheExtraction
from backend.app.schema import UtilisateurCreate, SourceCreate, TacheCreate
from backend.app.auth_utils import hash_password, verify_password

# --- Utilisateur
def get_user_by_email(db: Session, email: str):
    return db.query(Utilisateur).filter(Utilisateur.email == email).first()

def create_user(db: Session, user_in: UtilisateurCreate):
    hashed_pw = hash_password(user_in.mot_de_passe)
    db_user = Utilisateur(
        nom=user_in.nom,
        email=user_in.email,
        mot_de_passe_hash=hashed_pw,
        actif=True,
        verifie=False,
        created_at=datetime.utcnow()
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def authenticate_user(db: Session, email: str, password: str):
    user = get_user_by_email(db, email)
    if not user or not verify_password(password, user.mot_de_passe_hash):
        return None
    return user

# --- Source
def create_source(db: Session, source_data: SourceCreate):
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

def get_source_by_id(db: Session, source_id: int):
    return db.query(Source).filter(Source.id == source_id).first()

# --- Tâche
def create_tache(db: Session, tache_data: TacheCreate):
    t = TacheExtraction(
        source_id=tache_data.source_id,
        nom=tache_data.nom,
        params=tache_data.params,
        planification=tache_data.planification,
        status="pending",
        created_at=datetime.utcnow()
    )
    db.add(t)
    db.commit()
    db.refresh(t)
    return t

def list_taches(db: Session, skip: int = 0, limit: int = 100):
    return db.query(TacheExtraction).offset(skip).limit(limit).all()

def update_tache_status(db: Session, tache_id: int, status: str):
    tache = db.query(TacheExtraction).filter(TacheExtraction.id == tache_id).first()
    if tache:
        tache.status = status
        db.commit()
        db.refresh(tache)
    return tache
