"""
Schémas Pydantic pour ISD AFRIK DATA PLATFORM
Validation des données d'entrée/sortie par type d'utilisateur
"""

from typing import Optional, List, Any
from pydantic import BaseModel, EmailStr, Field, validator
from datetime import datetime, date
from pydantic import BaseModel, EmailStr
from typing import Optional
# ============================================
# SCHÉMAS COMMUNS
# ============================================

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_type: str
    user_id: int


class CompteBase(BaseModel):
    email: EmailStr
    type_utilisateur: str


class CompteLogin(BaseModel):
    email: EmailStr
    mot_de_passe: str


# ============================================
# UTILISATEUR LAMBDA
# ============================================

class UtilisateurLambdaCreate(BaseModel):
    # Compte
    email: EmailStr
    mot_de_passe: str = Field(..., min_length=8)
    
    # Informations personnelles
    nom: str = Field(..., min_length=2, max_length=100)
    prenom: Optional[str] = Field(None, max_length=100)
    telephone: Optional[str] = None
    pays: Optional[str] = None
    
    @validator('mot_de_passe')
    def validate_password(cls, v):
        if len(v) < 8:
            raise ValueError('Le mot de passe doit contenir au moins 8 caractères')
        if not any(char.isdigit() for char in v):
            raise ValueError('Le mot de passe doit contenir au moins un chiffre')
        if not any(char.isupper() for char in v):
            raise ValueError('Le mot de passe doit contenir au moins une majuscule')
        return v


class UtilisateurLambdaOut(BaseModel):
    id: int
    compte_id: int
    nom: str
    prenom: Optional[str]
    telephone: Optional[str]
    pays: Optional[str]
    email: EmailStr
    actif: bool
    verifie: bool
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============================================
# ENTREPRISE (B2B)
# ============================================

class UtilisateurEntrepriseCreate(BaseModel):
    # Compte
    email: EmailStr
    mot_de_passe: str = Field(..., min_length=8)
    
    # Informations entreprise
    nom_entreprise: str = Field(..., min_length=2, max_length=200)
    secteur_activite: str = Field(..., max_length=100)
    taille_entreprise: Optional[str] = Field(None, description="TPE, PME, ETI, GE")
    pays: str = Field(..., max_length=50)
    adresse: Optional[str] = None
    site_web: Optional[str] = None
    numero_registre: Optional[str] = Field(None, description="N° RCCM ou équivalent")
    
    # Contact
    nom_contact: str = Field(..., max_length=100)
    prenom_contact: Optional[str] = None
    fonction_contact: Optional[str] = None
    telephone: Optional[str] = None
    
    @validator('taille_entreprise')
    def validate_taille(cls, v):
        if v and v not in ['TPE', 'PME', 'ETI', 'GE']:
            raise ValueError('Taille doit être: TPE, PME, ETI ou GE')
        return v


class UtilisateurEntrepriseOut(BaseModel):
    id: int
    compte_id: int
    nom_entreprise: str
    nom_contact: str
    prenom_contact: Optional[str]
    fonction_contact: Optional[str]
    secteur_activite: str
    taille_entreprise: Optional[str]
    pays: str
    telephone: Optional[str]
    site_web: Optional[str]
    abonnement: str
    modules_actifs: Optional[List[str]]
    limite_requetes_api: int
    email: EmailStr
    actif: bool
    verifie: bool
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============================================
# GOUVERNEMENT (B2G)
# ============================================

class UtilisateurGouvernementCreate(BaseModel):
    # Compte
    email: EmailStr
    mot_de_passe: str = Field(..., min_length=8)
    
    # Informations institution
    ministere: str = Field(..., max_length=200)
    departement: Optional[str] = None
    pays: str = Field(..., max_length=50)
    adresse_bureau: Optional[str] = None
    telephone_bureau: Optional[str] = None
    
    # Responsable
    nom_responsable: str = Field(..., max_length=100)
    prenom_responsable: Optional[str] = None
    fonction: str = Field(..., max_length=150)
    telephone: Optional[str] = None
    
    # Document d'autorisation (optionnel lors de l'inscription)
    document_autorisation: Optional[str] = None


class UtilisateurGouvernementOut(BaseModel):
    id: int
    compte_id: int
    ministere: str
    departement: Optional[str]
    nom_responsable: str
    prenom_responsable: Optional[str]
    fonction: str
    pays: str
    telephone: Optional[str]
    niveau_acces: str
    secteurs_autorises: Optional[List[str]] = [] 
    statut_validation: str
    email: EmailStr
    actif: bool
    verifie: bool
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============================================
# DÉVELOPPEUR (API)
# ============================================

class UtilisateurDeveloppeurCreate(BaseModel):
    # Compte
    email: EmailStr
    mot_de_passe: str = Field(..., min_length=8)
    
    # Informations personnelles
    nom: str = Field(..., max_length=100)
    prenom: Optional[str] = None
    telephone: Optional[str] = None
    pays: Optional[str] = None
    
    # Projet
    nom_projet: Optional[str] = Field(None, max_length=200)
    type_projet: Optional[str] = Field(None, description="startup, personnel, recherche, entreprise")
    entreprise: Optional[str] = None
    site_web: Optional[str] = None
    github: Optional[str] = None
    
    @validator('type_projet')
    def validate_type_projet(cls, v):
        if v and v not in ['startup', 'personnel', 'recherche', 'entreprise']:
            raise ValueError('Type de projet invalide')
        return v


class UtilisateurDeveloppeurOut(BaseModel):
    id: int
    compte_id: int
    nom: str
    prenom: Optional[str]
    nom_projet: Optional[str]
    type_projet: Optional[str]
    entreprise: Optional[str]
    pays: Optional[str]
    site_web: Optional[str]
    github: Optional[str]
    api_key: str
    quota_journalier: int
    quota_mensuel: int
    requetes_utilisees_jour: int
    requetes_utilisees_mois: int
    plan_api: str
    endpoints_autorises: Optional[List[str]]
    email: EmailStr
    actif: bool
    verifie: bool
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============================================
# ANALYSTE
# ============================================

class UtilisateurAnalysteCreate(BaseModel):
    # Compte
    email: EmailStr
    mot_de_passe: str = Field(..., min_length=8)
    
    # Informations personnelles
    nom: str = Field(..., max_length=100)
    prenom: Optional[str] = None
    telephone: Optional[str] = None
    pays_residence: Optional[str] = None
    linkedin: Optional[str] = None
    
    # Organisation
    organisation: Optional[str] = Field(None, max_length=200)
    type_organisation: Optional[str] = Field(None, description="cabinet_conseil, ong, institution_recherche, independant")
    fonction: Optional[str] = None
    
    # Expertise
    specialites: List[str] = Field(..., min_items=1, description="Au moins une spécialité requise")
    pays_expertise: Optional[List[str]] = None
    
    @validator('type_organisation')
    def validate_type_org(cls, v):
        valid_types = ['cabinet_conseil', 'ong', 'institution_recherche', 'independant']
        if v and v not in valid_types:
            raise ValueError(f'Type d\'organisation doit être: {", ".join(valid_types)}')
        return v


class UtilisateurAnalysteOut(BaseModel):
    id: int
    compte_id: int
    nom: str
    prenom: Optional[str]
    organisation: Optional[str]
    type_organisation: Optional[str]
    fonction: Optional[str]
    specialites: List[str]
    pays_expertise: Optional[List[str]]
    pays_residence: Optional[str]
    linkedin: Optional[str]
    niveau_acces: str
    modules_autorises: Optional[List[str]]
    email: EmailStr
    actif: bool
    verifie: bool
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============================================
# ADMIN - HIÉRARCHISÉ
# ============================================

class AdminCreate(BaseModel):
    email: EmailStr
    mot_de_passe: str = Field(..., min_length=10)
    nom: str
    prenom: Optional[str] = None
    niveau_admin: str = Field(default="sous_admin", description="super_admin ou sous_admin")
    module_assigne: Optional[str] = Field(None, description="extraction, cleaning, analytics, api, rapports")
    permissions: List[str] = Field(default_factory=list)
    pays_autorises: Optional[List[str]] = None  # NULL pour super admin (tous pays)
    
    @validator('niveau_admin')
    def validate_niveau(cls, v):
        if v not in ['super_admin', 'sous_admin']:
            raise ValueError('Niveau admin doit être: super_admin ou sous_admin')
        return v
    
    @validator('module_assigne')
    def validate_module(cls, v, values):
        # Super admin n'a pas de module assigné
        if values.get('niveau_admin') == 'super_admin' and v is not None:
            raise ValueError('Super admin ne doit pas avoir de module assigné')
        
        # Sous-admin doit avoir un module
        if values.get('niveau_admin') == 'sous_admin' and v is None:
            raise ValueError('Sous-admin doit avoir un module assigné')
        
        if v and v not in ['extraction', 'cleaning', 'analytics', 'api', 'rapports']:
            raise ValueError('Module doit être: extraction, cleaning, analytics, api ou rapports')
        return v


class AdminLogin(BaseModel):
    email: EmailStr
    mot_de_passe: str


class AdminOut(BaseModel):
    id: int
    email: EmailStr
    nom: str
    prenom: Optional[str]
    niveau_admin: str
    module_assigne: Optional[str]
    permissions: List[str]
    pays_autorises: Optional[List[str]]
    actif: bool
    derniere_connexion: Optional[datetime]
    created_at: datetime
    
    class Config:
        from_attributes = True


class AdminUpdate(BaseModel):
    nom: Optional[str] = None
    prenom: Optional[str] = None
    permissions: Optional[List[str]] = None
    pays_autorises: Optional[List[str]] = None
    actif: Optional[bool] = None

# ============================================
# SCHÉMAS POUR MODULES
# ============================================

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
    created_at: datetime
    
    class Config:
        from_attributes = True


class TacheCreate(BaseModel):
    source_id: int
    nom: str
    params: Optional[Any] = None
    planification: Optional[str] = None


class TacheOut(BaseModel):
    id: int
    source_id: int
    utilisateur_id: Optional[int]
    type_utilisateur: Optional[str]
    nom: str
    status: str
    params: Optional[Any]
    planification: Optional[str]
    derniere_execution: Optional[datetime]
    prochaine_execution: Optional[datetime]
    created_at: datetime
    
    class Config:
        from_attributes = True


class RapportCreate(BaseModel):
    titre: str
    type: Optional[str] = None
    secteur: Optional[str] = None
    pays: Optional[List[str]] = None
    contenu: Optional[str] = None
    fichier_url: Optional[str] = None
    public: bool = False
    acces_requis: Optional[str] = None


class RapportOut(BaseModel):
    id: int
    titre: str
    type: Optional[str]
    secteur: Optional[str]
    pays: Optional[List[str]]
    fichier_url: Optional[str]
    auteur_id: Optional[int]
    public: bool
    acces_requis: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True


class AbonnementCreate(BaseModel):
    plan: str
    prix_mensuel: float
    devise: str = "XOF"
    date_debut: date
    date_fin: Optional[date] = None
    mode_paiement: Optional[str] = None


class AbonnementOut(BaseModel):
    id: int
    compte_id: int
    type_utilisateur: str
    plan: str
    prix_mensuel: float
    devise: str
    date_debut: date
    date_fin: Optional[date]
    statut: str
    mode_paiement: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True
        
        
    
class TwoFactorRequest(BaseModel):
    """Demande d'envoi du code 2FA"""
    email: EmailStr


class TwoFactorVerify(BaseModel):
    """Vérification du code 2FA"""
    email: EmailStr
    code: str

class TwoFactorResponse(BaseModel):
    """Réponse après vérification 2FA"""
    success: bool
    message: str
    access_token: Optional[str] = None
    user_type: Optional[str] = None
    user_id: Optional[int] = None
    

class LoginRequest(BaseModel):
    """Schéma pour la requête de connexion"""
    email: EmailStr
    mot_de_passe: str
    
    class Config:
        json_schema_extra = {
            "example": {
                "email": "user@example.com",
                "mot_de_passe": "VotreMotDePasse123"
            }
        }
        
    