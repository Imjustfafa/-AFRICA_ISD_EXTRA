from fastapi import FastAPI, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import datetime

from .database import SessionLocal, engine, get_db
from . import models, crud, auth_utils, schema
from .auth import router as auth_router, require_role

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Africa ISD Extra")

# Autoriser le frontend React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # ou ["*"] pour tout autoriser
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Création des tables au démarrage
models.Base.metadata.create_all(bind=engine)

# --- Schéma pour le login
class UtilisateurLogin(BaseModel):
    email: str
    mot_de_passe: str

# --- Inscription
@app.post("/auth/register", response_model=schema.UtilisateurOut, status_code=201)
def register(user_in: schema.UtilisateurCreate, db: Session = Depends(get_db)):
    existing = crud.get_user_by_email(db, user_in.email)
    if existing:
        raise HTTPException(status_code=400, detail="Email déjà utilisé")
    user = crud.create_user(db, user_in)
    return user

# --- Connexion
@app.post("/auth/login", response_model=schema.Token)
def login_json(payload: UtilisateurLogin, db: Session = Depends(get_db)):
    user = crud.get_user_by_email(db, payload.email)
    if not user or not auth_utils.verify_password(payload.mot_de_passe, user.mot_de_passe_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Identifiants invalides")
    user.derniere_connexion = datetime.utcnow()
    db.add(user)
    db.commit()
    db.refresh(user)
    access_token = auth_utils.create_access_token(data={"sub": str(user.id), "email": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

# --- CRUD Source
@app.post("/sources", response_model=schema.SourceOut)
def create_source(source_in: schema.SourceCreate, db: Session = Depends(get_db)):
    return crud.create_source(db, source_in)

@app.get("/sources", response_model=list[schema.SourceOut])
def get_sources(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.list_sources(db, skip, limit)

# --- CRUD Tâche
@app.post("/taches", response_model=schema.TacheOut)
def create_tache(tache_in: schema.TacheCreate, db: Session = Depends(get_db)):
    return crud.create_tache(db, tache_in)

@app.get("/taches", response_model=list[schema.TacheOut])
def get_taches(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.list_taches(db, skip, limit)

# --- Refresh token
class RefreshRequest(BaseModel):
    refresh_token: str

@app.post("/refresh")
def refresh_token(request: RefreshRequest, db: Session = Depends(get_db)):
    db_token = db.query(models.RefreshToken).filter_by(token=request.refresh_token).first()
    if not db_token or db_token.is_expired():
        raise HTTPException(status_code=401, detail="Token invalide ou expiré")
    new_access_token = auth_utils.create_access_token(
        data={"sub": db_token.user_id, "role": db_token.user.role.nom if db_token.user.role else "user"}
    )
    return {"access_token": new_access_token, "token_type": "bearer"}

# --- Dashboard admin
@app.get("/admin/dashboard")
def admin_dashboard(user: models.Utilisateur = Depends(require_role("Admin"))):
    return {"message": "Bienvenue sur le tableau de bord admin"}

# --- Route racine
@app.get("/")
def root():
    return {"message": "API Extra Africa opérationnelle"}

# --- Routes externes
app.include_router(auth_router, prefix="/auth", tags=["auth"])
