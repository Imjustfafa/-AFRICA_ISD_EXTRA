# backend/app/main.py
from fastapi import FastAPI, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.app.models import Utilisateur
from backend.app.auth import router as auth_router, require_role
from backend.app.auth_utils import verify_password, create_access_token
# Imports relatifs (important quand on lance depuis la racine avec backend.app.main)
from .database import SessionLocal, engine
from . import models, crud
from backend.app.auth import router as auth_router
from .schema import (
    UtilisateurCreate,
    UtilisateurOut,
    Token,
    SourceCreate,
    SourceOut,
    TacheCreate,
    TacheOut,
)

from datetime import datetime

# création des tables si besoin (utilise models.Base dans models.py)
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="AFRICA ISD EXTRA API")

# dépendance pour obtenir session DB
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- Inscription
@app.post("/auth/register", response_model=UtilisateurOut, status_code=201)
def register(user_in: UtilisateurCreate, db: Session = Depends(get_db)):
    # Vérifier email existant
    existing = crud.get_user_by_email(db, user_in.email)
    if existing:
        raise HTTPException(status_code=400, detail="Email déjà utilisé")
    # Appel au CRUD : on passe les champs explicitement pour être sûr
    user = crud.create_user(
        db,
        nom=user_in.nom,
        email=user_in.email,
        mot_de_passe=user_in.mot_de_passe,
        role_id=getattr(user_in, "role_id", 2),
    )
    return user

# --- Connexion (login) via JSON (plus simple pour le frontend)
@app.post("/auth/login", response_model=Token)
def login_json(payload: UtilisateurCreate, db: Session = Depends(get_db)):
    """
    Attendre JSON: { "email": "...", "mot_de_passe": "..." }
    Retourne: { "access_token": "...", "token_type": "bearer" }
    """
    user = crud.get_user_by_email(db, payload.email)
    if not user or not verify_password(payload.mot_de_passe, user.mot_de_passe_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Identifiants invalides")
    # Mettre à jour la dernière connexion
    user.derniere_connexion = datetime.utcnow()
    db.add(user)
    db.commit()
    db.refresh(user)

    access_token = create_access_token(data={"sub": str(user.id), "email": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

# --- CRUD Source
@app.post("/sources", response_model=SourceOut)
def create_source(source_in: SourceCreate, db: Session = Depends(get_db)):
    return crud.create_source(db, source_in)

@app.get("/sources", response_model=list[SourceOut])
def get_sources(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.list_sources(db, skip, limit)

# --- CRUD Tâche
@app.post("/taches", response_model=TacheOut)
def create_tache(tache_in: TacheCreate, db: Session = Depends(get_db)):
    return crud.create_tache(db, tache_in)

@app.get("/taches", response_model=list[TacheOut])
def get_taches(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.list_taches(db, skip, limit)


# backend/app/main.py
from backend.app.auth import router as auth_router

app = FastAPI(title="Africa ISD Extra")

# Inclure les routes d'authentification
app.include_router(auth_router)

@app.get("/")
def root():
    return {"message": "API Extra Africa opérationnelle"}


@app.get("/admin/dashboard")
def admin_dashboard(user: Utilisateur = Depends(require_role("Admin"))):
    return {"message": "Bienvenue sur le tableau de bord admin"}
