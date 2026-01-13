from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordRequestForm, HTTPBearer
from pydantic import BaseModel, EmailStr
from datetime import datetime

from .database import get_db
from .models import Utilisateur
from .auth_utils import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user
)

router = APIRouter()
security = HTTPBearer()

# =========================
# SCHEMAS
# =========================
class RegisterSchema(BaseModel):
    nom: str
    email: EmailStr
    mot_de_passe: str

# =========================
# ROUTES
# =========================
@router.post("/register")
def register(user: RegisterSchema, db: Session = Depends(get_db)):
    if db.query(Utilisateur).filter_by(email=user.email).first():
        raise HTTPException(status_code=400, detail="Email déjà utilisé")

    hashed_pw = hash_password(user.mot_de_passe)
    new_user = Utilisateur(
        nom=user.nom,
        email=user.email,
        mot_de_passe_hash=hashed_pw,
        actif=True,
        verifie=False
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    token = create_access_token({"sub": new_user.email, "role": "user"})
    return {"access_token": token, "token_type": "bearer"}


@router.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(Utilisateur).filter_by(email=form_data.username).first()
    if not user or not verify_password(form_data.password, user.mot_de_passe_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Identifiants invalides")

    user.derniere_connexion = datetime.utcnow()
    db.commit()

    role = user.role.nom if user.role else "user"
    token = create_access_token({"sub": user.email, "role": role})
    return {"access_token": token, "token_type": "bearer"}


@router.get("/me")
def me(current_user: Utilisateur = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "nom": current_user.nom,
        "email": current_user.email,
        "role": current_user.role.nom if current_user.role else "user",
        "actif": current_user.actif,
        "verifie": current_user.verifie,
        "derniere_connexion": current_user.derniere_connexion
    }

# =========================
# ROLES
# =========================
def require_role(required_role: str):
    def role_checker(current_user: Utilisateur = Depends(get_current_user)):
        if not current_user.role or current_user.role.nom.lower() != required_role.lower():
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Accès interdit")
        return current_user
    return role_checker

@router.get("/admin/dashboard")
def admin_dashboard(current_user: Utilisateur = Depends(require_role("admin"))):
    return {"message": "Bienvenue sur le dashboard admin"}

@router.get("/admin/users")
def list_users(db: Session = Depends(get_db), current_user: Utilisateur = Depends(require_role("Admin"))):
    return db.query(Utilisateur).all()
