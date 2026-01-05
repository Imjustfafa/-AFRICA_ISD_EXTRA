from typing import Optional, Any
from pydantic import BaseModel, EmailStr
from datetime import datetime

# =========================
# AUTHENTIFICATION
# =========================

class UtilisateurCreate(BaseModel):
    nom: str
    email: EmailStr
    mot_de_passe: str


class UtilisateurLogin(BaseModel):
    email: EmailStr
    mot_de_passe: str


class UtilisateurOut(BaseModel):
    id: int
    nom: str
    email: EmailStr
    actif: bool
    verifie: bool
    created_at: Optional[datetime]

    class Config:
        from_attributes = True  # SQLAlchemy -> Pydantic


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


# =========================
# ROLES
# =========================

class RoleOut(BaseModel):
    id: int
    nom: str

    class Config:
        from_attributes = True


class UserOut(BaseModel):
    id: int
    nom: str
    email: EmailStr
    actif: Optional[bool] = None
    verifie: Optional[bool] = None
    role: Optional[RoleOut] = None

    class Config:
        from_attributes = True


# =========================
# SOURCES
# =========================

class SourceCreate(BaseModel):
    nom: str
    type: str
    base_url: Optional[str] = None
    config: Optional[Any] = None
    actif: bool = True


class SourceOut(BaseModel):
    id: int
    nom: str
    type: str
    base_url: Optional[str]
    config: Optional[Any]
    actif: bool
    created_at: Optional[datetime]

    class Config:
        from_attributes = True


# =========================
# TÂCHES D'EXTRACTION
# =========================

class TacheCreate(BaseModel):
    source_id: int
    nom: str
    params: Optional[Any] = None
    planification: Optional[str] = None


class TacheOut(BaseModel):
    id: int
    source_id: int
    nom: str
    status: str
    params: Optional[Any]
    planification: Optional[str]
    created_at: Optional[datetime]

    class Config:
        from_attributes = True
