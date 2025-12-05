# schemas.py
from typing import Optional, Any, List
from pydantic import BaseModel, EmailStr
from datetime import datetime

# --- Utilisateur
class UtilisateurCreate(BaseModel):
    nom: str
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
        orm_mode = True

# --- Auth
class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

# --- Source
class SourceCreate(BaseModel):
    nom: str
    type: str
    base_url: Optional[str] = None
    config: Optional[Any] = None
    actif: Optional[bool] = True

class SourceOut(BaseModel):
    id: int
    nom: str
    type: str
    base_url: Optional[str]
    config: Optional[Any]
    actif: bool
    created_at: Optional[datetime]

    class Config:
        orm_mode = True

# --- Tâche d'extraction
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
        orm_mode = True
