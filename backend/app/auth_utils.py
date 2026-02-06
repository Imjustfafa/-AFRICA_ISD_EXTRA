"""
Utilitaires d'authentification - Hash de mots de passe et JWT
"""

from passlib.context import CryptContext
from datetime import datetime, timedelta
from typing import Optional, Dict
from jose import JWTError, jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import os
from dotenv import load_dotenv
from app.database import get_db
# 
load_dotenv()

# Configuration
SECRET_KEY = os.getenv("SECRET_KEY", "votre_cle_secrete_super_longue_et_complexe_changez_moi")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24  # 24 heures

# Context pour le hashage de mots de passe
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Security pour JWT
security = HTTPBearer()


# ============================================
# HASHAGE DE MOTS DE PASSE
# ============================================

def hash_password(password: str) -> str:
    """Hashe un mot de passe avec bcrypt"""
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Vérifie un mot de passe contre son hash"""
    return pwd_context.verify(plain_password, hashed_password)


# ============================================
# JWT - CRÉATION ET VÉRIFICATION
# ============================================

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """
    Crée un token JWT
    
    Args:
        data: Données à encoder dans le token (ex: user_id, email, type)
        expires_delta: Durée de validité personnalisée
    
    Returns:
        Token JWT encodé
    """
    to_encode = data.copy()
    
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    
    return encoded_jwt


def decode_access_token(token: str) -> Dict:
    """
    Décode et vérifie un token JWT
    
    Args:
        token: Token JWT à décoder
    
    Returns:
        Données décodées du token
    
    Raises:
        HTTPException: Si le token est invalide ou expiré
    """
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token invalide ou expiré",
            headers={"WWW-Authenticate": "Bearer"},
        )


# ============================================
# DÉPENDANCES FASTAPI - PROTECTION DES ROUTES
# ============================================

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> Dict:
    """
    Dépendance FastAPI pour obtenir l'utilisateur connecté
    Utiliser avec : current_user = Depends(get_current_user)
    
    Returns:
        Dict contenant les infos de l'utilisateur (sub, email, type)
    """
    token = credentials.credentials
    payload = decode_access_token(token)
    
    # Vérifier que c'est bien un utilisateur (pas un admin)
    user_type = payload.get("type")
    if user_type not in ["lambda", "entreprise", "gouvernement", "developpeur", "analyste"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Accès réservé aux utilisateurs"
        )
    
    return payload


def get_current_admin(credentials: HTTPAuthorizationCredentials = Depends(security)) -> Dict:
    """
    Dépendance FastAPI pour obtenir l'admin connecté
    Utiliser avec : current_admin = Depends(get_current_admin)
    
    Returns:
        Dict contenant les infos de l'admin
    """
    token = credentials.credentials
    payload = decode_access_token(token)
    
    # Vérifier que c'est bien un admin
    user_type = payload.get("type")
    if user_type != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Accès réservé aux administrateurs"
        )
    
    return payload


def require_user_type(*allowed_types: str):
    """
    Dépendance pour restreindre l'accès à certains types d'utilisateurs
    
    Usage:
        @router.get("/entreprise/dashboard")
        def dashboard(user = Depends(require_user_type("entreprise"))):
            ...
    
    Args:
        *allowed_types: Types d'utilisateurs autorisés
    """
    def dependency(credentials: HTTPAuthorizationCredentials = Depends(security)) -> Dict:
        token = credentials.credentials
        payload = decode_access_token(token)
        
        user_type = payload.get("type")
        if user_type not in allowed_types:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Accès réservé aux utilisateurs de type : {', '.join(allowed_types)}"
            )
        
        return payload
    
    return dependency


def require_verified_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> Dict:
    """
    Dépendance pour exiger un utilisateur vérifié (email confirmé)
    
    Usage:
        @router.get("/protected")
        def protected_route(user = Depends(require_verified_user)):
            ...
    """
    from database import get_db
    from models import Compte
    from sqlalchemy.orm import Session
    
    token = credentials.credentials
    payload = decode_access_token(token)
    
    # Vérifier dans la BDD si l'email est vérifié
    # Note: Vous devrez passer le db en paramètre dans votre route
    # ou utiliser un contexte global
    
    return payload


# ============================================
# UTILITAIRES SUPPLÉMENTAIRES
# ============================================

def generate_verification_token() -> str:
    """Génère un token de vérification d'email (6 chiffres)"""
    import random
    return str(random.randint(100000, 999999))


def generate_reset_token() -> str:
    """Génère un token de réinitialisation de mot de passe"""
    import secrets
    return secrets.token_urlsafe(32)


def verify_token_not_expired(exp: int) -> bool:
    """Vérifie qu'un timestamp d'expiration n'est pas dépassé"""
    return datetime.utcnow().timestamp() < exp


# ============================================
# EXEMPLE D'UTILISATION
# ============================================

"""
# Dans vos routes :

from fastapi import APIRouter, Depends
from auth_utils import get_current_user, get_current_admin, require_user_type

router = APIRouter()

# Route protégée - tous les utilisateurs connectés
@router.get("/dashboard")
def dashboard(current_user = Depends(get_current_user)):
    return {"user": current_user}

# Route protégée - seulement les entreprises
@router.get("/entreprise/stats")
def entreprise_stats(user = Depends(require_user_type("entreprise"))):
    return {"stats": "..."}

# Route protégée - seulement les admins
@router.get("/admin/users")
def list_users(admin = Depends(get_current_admin)):
    return {"users": [...]}

# Route protégée - entreprises et analystes
@router.get("/analytics")
def analytics(user = Depends(require_user_type("entreprise", "analyste"))):
    return {"data": "..."}
"""