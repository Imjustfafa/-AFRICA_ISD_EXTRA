# backend/app/routes/auth.py

"""
Routes d'authentification pour ISD AFRIK - Multi-utilisateurs avec 2FA
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Dict, List, Optional
import secrets
import random
import string
import json
from datetime import datetime, timedelta

from app.database import get_db
from app.models import (
    Compte,
    UtilisateurLambda,
    UtilisateurEntreprise,
    UtilisateurGouvernement,
    UtilisateurDeveloppeur,
    UtilisateurAnalyste,
    Admin,
    TwoFactorCode
)
from app.schema import (
    # Login
    CompteLogin,
    AdminLogin,
    Token,
    
    # Création utilisateurs
    UtilisateurLambdaCreate,
    UtilisateurEntrepriseCreate,
    UtilisateurGouvernementCreate,
    UtilisateurDeveloppeurCreate,
    UtilisateurAnalysteCreate,
    
    # Sortie utilisateurs
    UtilisateurLambdaOut,
    UtilisateurEntrepriseOut,
    UtilisateurGouvernementOut,
    UtilisateurDeveloppeurOut,
    UtilisateurAnalysteOut,
    AdminOut
)
from app.auth_utils import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_user,
    get_current_admin
)
from app.services.email_service import send_2fa_email, send_reset_code_email

router = APIRouter(tags=["Authentication"])

# ============================================
# FONCTIONS HELPER
# ============================================

def safe_list(value):
    """
    Convertit les arrays PostgreSQL en listes Python
    PostgreSQL retourne les arrays comme strings: '[]' ou '{item1,item2}'
    """
    if value is None:
        return []
    if isinstance(value, list):
        return value
    if isinstance(value, str):
        # Cas 1: Liste vide PostgreSQL '[]'
        if value == '[]' or value == '{}':
            return []
        # Cas 2: Array PostgreSQL '{item1,item2}'
        value = value.strip('{}[]')
        if not value:
            return []
        # Séparer les éléments et nettoyer
        return [item.strip().strip('"') for item in value.split(',') if item.strip()]
    return []


def generate_code() -> str:
    """Génère un code à 6 chiffres"""
    return ''.join(random.choices(string.digits, k=6))


def get_user_by_email(email: str, db: Session):
    """Récupère l'utilisateur par email depuis le compte"""
    compte = db.query(Compte).filter(Compte.email == email).first()
    
    if not compte:
        return None, None, None
    
    user_type = compte.type_utilisateur
    
    if user_type == "lambda":
        user = db.query(UtilisateurLambda).filter(UtilisateurLambda.compte_id == compte.id).first()
    elif user_type == "entreprise":
        user = db.query(UtilisateurEntreprise).filter(UtilisateurEntreprise.compte_id == compte.id).first()
    elif user_type == "gouvernement":
        user = db.query(UtilisateurGouvernement).filter(UtilisateurGouvernement.compte_id == compte.id).first()
    elif user_type == "developpeur":
        user = db.query(UtilisateurDeveloppeur).filter(UtilisateurDeveloppeur.compte_id == compte.id).first()
    elif user_type == "analyste":
        user = db.query(UtilisateurAnalyste).filter(UtilisateurAnalyste.compte_id == compte.id).first()
    else:
        return None, None, None
    
    return compte, user_type, user.id if user else None


def get_user_data(user_type: str, compte_id: int, db: Session):
    """Récupère les données complètes de l'utilisateur selon son type"""
    compte = db.query(Compte).filter(Compte.id == compte_id).first()
    if not compte:
        return None
    
    if user_type == "lambda":
        user = db.query(UtilisateurLambda).filter(UtilisateurLambda.compte_id == compte_id).first()
        if user:
            return {
                "id": user.id,
                "compte_id": compte.id,
                "email": compte.email,
                "nom": user.nom,
                "prenom": user.prenom,
                "telephone": user.telephone,
                "pays": user.pays,
                "type": "lambda"
            }
    
    elif user_type == "entreprise":
        user = db.query(UtilisateurEntreprise).filter(UtilisateurEntreprise.compte_id == compte_id).first()
        if user:
            return {
                "id": user.id,
                "compte_id": compte.id,
                "email": compte.email,
                "nom_entreprise": user.nom_entreprise,
                "nom_contact": user.nom_contact,
                "prenom_contact": user.prenom_contact,
                "secteur_activite": user.secteur_activite,
                "pays": user.pays,
                "type": "entreprise"
            }
    
    elif user_type == "gouvernement":
        user = db.query(UtilisateurGouvernement).filter(UtilisateurGouvernement.compte_id == compte_id).first()
        if user:
            return {
                "id": user.id,
                "compte_id": compte.id,
                "email": compte.email,
                "ministere": user.ministere,
                "nom_responsable": user.nom_responsable,
                "prenom_responsable": user.prenom_responsable,
                "fonction": user.fonction,
                "pays": user.pays,
                "type": "gouvernement"
            }
    
    elif user_type == "developpeur":
        user = db.query(UtilisateurDeveloppeur).filter(UtilisateurDeveloppeur.compte_id == compte_id).first()
        if user:
            return {
                "id": user.id,
                "compte_id": compte.id,
                "email": compte.email,
                "nom": user.nom,
                "prenom": user.prenom,
                "nom_projet": user.nom_projet,
                "pays": user.pays,
                "type": "developpeur"
            }
    
    elif user_type == "analyste":
        user = db.query(UtilisateurAnalyste).filter(UtilisateurAnalyste.compte_id == compte_id).first()
        if user:
            return {
                "id": user.id,
                "compte_id": compte.id,
                "email": compte.email,
                "nom": user.nom,
                "prenom": user.prenom,
                "organisation": user.organisation,
                "pays_residence": user.pays_residence,
                "type": "analyste"
            }
    
    return None


def get_user_name(compte_id: int, user_type: str, db: Session) -> str:
    """Récupère le nom de l'utilisateur pour personnaliser les emails"""
    if user_type == "lambda":
        user = db.query(UtilisateurLambda).filter(UtilisateurLambda.compte_id == compte_id).first()
        return f"{user.prenom or ''} {user.nom}".strip() if user else ""
    elif user_type == "entreprise":
        user = db.query(UtilisateurEntreprise).filter(UtilisateurEntreprise.compte_id == compte_id).first()
        return user.nom_entreprise if user else ""
    elif user_type == "gouvernement":
        user = db.query(UtilisateurGouvernement).filter(UtilisateurGouvernement.compte_id == compte_id).first()
        return f"{user.prenom_responsable or ''} {user.nom_responsable}".strip() if user else ""
    elif user_type == "developpeur":
        user = db.query(UtilisateurDeveloppeur).filter(UtilisateurDeveloppeur.compte_id == compte_id).first()
        return f"{user.prenom or ''} {user.nom}".strip() if user else ""
    elif user_type == "analyste":
        user = db.query(UtilisateurAnalyste).filter(UtilisateurAnalyste.compte_id == compte_id).first()
        return f"{user.prenom or ''} {user.nom}".strip() if user else ""
    return ""


# ============================================
# INSCRIPTION - UTILISATEUR LAMBDA
# ============================================

@router.post("/register/lambda", response_model=UtilisateurLambdaOut, status_code=status.HTTP_201_CREATED)
def register_lambda(user_data: UtilisateurLambdaCreate, db: Session = Depends(get_db)):
    """Inscription d'un utilisateur lambda (standard)"""
    existing_compte = db.query(Compte).filter(Compte.email == user_data.email).first()
    if existing_compte:
        raise HTTPException(status_code=400, detail="Un compte avec cet email existe déjà")
    
    compte = Compte(
        email=user_data.email,
        mot_de_passe_hash=hash_password(user_data.mot_de_passe),
        type_utilisateur="lambda",
        actif=True,
        verifie=False
    )
    db.add(compte)
    db.flush()
    
    utilisateur = UtilisateurLambda(
        compte_id=compte.id,
        nom=user_data.nom,
        prenom=user_data.prenom,
        telephone=user_data.telephone,
        pays=user_data.pays
    )
    db.add(utilisateur)
    db.commit()
    db.refresh(utilisateur)
    
    return UtilisateurLambdaOut(
        id=utilisateur.id,
        compte_id=utilisateur.compte_id,
        nom=utilisateur.nom,
        prenom=utilisateur.prenom,
        telephone=utilisateur.telephone,
        pays=utilisateur.pays,
        email=compte.email,
        actif=compte.actif,
        verifie=compte.verifie,
        created_at=utilisateur.created_at
    )


# ============================================
# INSCRIPTION - ENTREPRISE (B2B)
# ============================================

@router.post("/register/entreprise", response_model=UtilisateurEntrepriseOut, status_code=status.HTTP_201_CREATED)
def register_entreprise(user_data: UtilisateurEntrepriseCreate, db: Session = Depends(get_db)):
    """Inscription d'une entreprise (B2B)"""
    existing_compte = db.query(Compte).filter(Compte.email == user_data.email).first()
    if existing_compte:
        raise HTTPException(status_code=400, detail="Un compte avec cet email existe déjà")
    
    compte = Compte(
        email=user_data.email,
        mot_de_passe_hash=hash_password(user_data.mot_de_passe),
        type_utilisateur="entreprise",
        actif=True,
        verifie=False
    )
    db.add(compte)
    db.flush()
    
    utilisateur = UtilisateurEntreprise(
        compte_id=compte.id,
        nom_entreprise=user_data.nom_entreprise,
        nom_contact=user_data.nom_contact,
        prenom_contact=user_data.prenom_contact,
        fonction_contact=user_data.fonction_contact,
        secteur_activite=user_data.secteur_activite,
        taille_entreprise=user_data.taille_entreprise,
        pays=user_data.pays,
        adresse=user_data.adresse,
        telephone=user_data.telephone,
        site_web=user_data.site_web,
        numero_registre=user_data.numero_registre,
        abonnement="gratuit",
        modules_actifs=[],  # ✅ Liste vide
        limite_requetes_api=100
    )
    db.add(utilisateur)
    db.commit()
    db.refresh(utilisateur)
    
    return UtilisateurEntrepriseOut(
        id=utilisateur.id,
        compte_id=utilisateur.compte_id,
        nom_entreprise=utilisateur.nom_entreprise,
        nom_contact=utilisateur.nom_contact,
        prenom_contact=utilisateur.prenom_contact,
        fonction_contact=utilisateur.fonction_contact,
        secteur_activite=utilisateur.secteur_activite,
        taille_entreprise=utilisateur.taille_entreprise,
        pays=utilisateur.pays,
        telephone=utilisateur.telephone,
        site_web=utilisateur.site_web,
        abonnement=utilisateur.abonnement,
        modules_actifs=safe_list(utilisateur.modules_actifs),  # ✅ Conversion sécurisée
        limite_requetes_api=utilisateur.limite_requetes_api,
        email=compte.email,
        actif=compte.actif,
        verifie=compte.verifie,
        created_at=utilisateur.created_at
    )


# ============================================
# INSCRIPTION - GOUVERNEMENT (B2G)
# ============================================

@router.post("/register/gouvernement", response_model=UtilisateurGouvernementOut, status_code=status.HTTP_201_CREATED)
def register_gouvernement(user_data: UtilisateurGouvernementCreate, db: Session = Depends(get_db)):
    """Inscription d'une institution gouvernementale (B2G)"""
    existing_compte = db.query(Compte).filter(Compte.email == user_data.email).first()
    if existing_compte:
        raise HTTPException(status_code=400, detail="Un compte avec cet email existe déjà")
    
    compte = Compte(
        email=user_data.email,
        mot_de_passe_hash=hash_password(user_data.mot_de_passe),
        type_utilisateur="gouvernement",
        actif=True,
        verifie=False
    )
    db.add(compte)
    db.flush()
    
    utilisateur = UtilisateurGouvernement(
        compte_id=compte.id,
        ministere=user_data.ministere,
        departement=user_data.departement,
        nom_responsable=user_data.nom_responsable,
        prenom_responsable=user_data.prenom_responsable,
        fonction=user_data.fonction,
        pays=user_data.pays,
        telephone=user_data.telephone,
        telephone_bureau=user_data.telephone_bureau,
        adresse_bureau=user_data.adresse_bureau,
        document_autorisation=user_data.document_autorisation,
        statut_validation="en_attente"
    )
    db.add(utilisateur)
    db.commit()
    db.refresh(utilisateur)
    
    # ✅ CORRECTION : Construction manuelle avec safe_list
    return UtilisateurGouvernementOut(
        id=utilisateur.id,
        compte_id=utilisateur.compte_id,
        ministere=utilisateur.ministere,
        departement=utilisateur.departement,
        nom_responsable=utilisateur.nom_responsable,
        prenom_responsable=utilisateur.prenom_responsable,
        fonction=utilisateur.fonction,
        pays=utilisateur.pays,
        telephone=utilisateur.telephone,
        telephone_bureau=utilisateur.telephone_bureau,
        adresse_bureau=utilisateur.adresse_bureau,
        document_autorisation=utilisateur.document_autorisation,
        statut_validation=utilisateur.statut_validation,
        secteurs_autorises=safe_list(utilisateur.secteurs_autorises),  # ✅
        pays_autorises=safe_list(utilisateur.pays_autorises) if hasattr(utilisateur, 'pays_autorises') else [],  # ✅
        email=compte.email,
        actif=compte.actif,
        verifie=compte.verifie,
        created_at=utilisateur.created_at
    )


# ============================================
# INSCRIPTION - DÉVELOPPEUR (API)
# ============================================

@router.post("/register/developpeur", response_model=UtilisateurDeveloppeurOut, status_code=status.HTTP_201_CREATED)
def register_developpeur(user_data: UtilisateurDeveloppeurCreate, db: Session = Depends(get_db)):
    """Inscription d'un développeur (accès API)"""
    existing_compte = db.query(Compte).filter(Compte.email == user_data.email).first()
    if existing_compte:
        raise HTTPException(status_code=400, detail="Un compte avec cet email existe déjà")
    
    api_key = secrets.token_urlsafe(32)
    api_secret = secrets.token_urlsafe(32)
    
    compte = Compte(
        email=user_data.email,
        mot_de_passe_hash=hash_password(user_data.mot_de_passe),
        type_utilisateur="developpeur",
        actif=True,
        verifie=False
    )
    db.add(compte)
    db.flush()
    
    utilisateur = UtilisateurDeveloppeur(
        compte_id=compte.id,
        nom=user_data.nom,
        prenom=user_data.prenom,
        nom_projet=user_data.nom_projet,
        type_projet=user_data.type_projet,
        entreprise=user_data.entreprise,
        pays=user_data.pays,
        site_web=user_data.site_web,
        github=user_data.github,
        telephone=user_data.telephone,
        api_key=api_key,
        api_secret=api_secret,
        quota_journalier=1000,
        quota_mensuel=30000,
        plan_api="free"
    )
    db.add(utilisateur)
    db.commit()
    db.refresh(utilisateur)
    
    # ✅ CORRECTION : Construction manuelle
    return UtilisateurDeveloppeurOut(
        id=utilisateur.id,
        compte_id=utilisateur.compte_id,
        nom=utilisateur.nom,
        prenom=utilisateur.prenom,
        nom_projet=utilisateur.nom_projet,
        type_projet=utilisateur.type_projet,
        entreprise=utilisateur.entreprise,
        pays=utilisateur.pays,
        site_web=utilisateur.site_web,
        github=utilisateur.github,
        telephone=utilisateur.telephone,
        api_key=utilisateur.api_key,
        api_secret=utilisateur.api_secret,
        quota_journalier=utilisateur.quota_journalier,
        quota_mensuel=utilisateur.quota_mensuel,
        plan_api=utilisateur.plan_api,
        endpoints_autorises=safe_list(utilisateur.endpoints_autorises) if hasattr(utilisateur, 'endpoints_autorises') else [],  # ✅
        email=compte.email,
        actif=compte.actif,
        verifie=compte.verifie,
        created_at=utilisateur.created_at
    )


# ============================================
# INSCRIPTION - ANALYSTE
# ============================================

@router.post("/register/analyste", response_model=UtilisateurAnalysteOut, status_code=status.HTTP_201_CREATED)
def register_analyste(user_data: UtilisateurAnalysteCreate, db: Session = Depends(get_db)):
    """Inscription d'un analyste"""
    existing_compte = db.query(Compte).filter(Compte.email == user_data.email).first()
    if existing_compte:
        raise HTTPException(status_code=400, detail="Un compte avec cet email existe déjà")
    
    compte = Compte(
        email=user_data.email,
        mot_de_passe_hash=hash_password(user_data.mot_de_passe),
        type_utilisateur="analyste",
        actif=True,
        verifie=False
    )
    db.add(compte)
    db.flush()
    
    utilisateur = UtilisateurAnalyste(
        compte_id=compte.id,
        nom=user_data.nom,
        prenom=user_data.prenom,
        organisation=user_data.organisation,
        type_organisation=user_data.type_organisation,
        fonction=user_data.fonction,
        specialites=user_data.specialites,
        pays_expertise=user_data.pays_expertise,
        pays_residence=user_data.pays_residence,
        telephone=user_data.telephone,
        linkedin=user_data.linkedin,
        niveau_acces="analyste",
        modules_autorises=["analytics", "rapports"]
    )
    db.add(utilisateur)
    db.commit()
    db.refresh(utilisateur)
    
    # ✅ CORRECTION : Construction manuelle avec safe_list
    return UtilisateurAnalysteOut(
        id=utilisateur.id,
        compte_id=utilisateur.compte_id,
        nom=utilisateur.nom,
        prenom=utilisateur.prenom,
        organisation=utilisateur.organisation,
        type_organisation=utilisateur.type_organisation,
        fonction=utilisateur.fonction,
        specialites=safe_list(utilisateur.specialites),  # ✅
        pays_expertise=safe_list(utilisateur.pays_expertise),  # ✅
        pays_residence=utilisateur.pays_residence,
        telephone=utilisateur.telephone,
        linkedin=utilisateur.linkedin,
        niveau_acces=utilisateur.niveau_acces,
        modules_autorises=safe_list(utilisateur.modules_autorises),  # ✅
        email=compte.email,
        actif=compte.actif,
        verifie=compte.verifie,
        created_at=utilisateur.created_at
    )


# ============================================
# CONNEXION - UTILISATEURS AVEC 2FA
# ============================================

@router.post("/login")
def user_login(credentials: CompteLogin, db: Session = Depends(get_db)):
    """Connexion utilisateur avec 2FA - ÉTAPE 1"""
    try:
        print(f"🔐 Tentative de connexion: {credentials.email}")
        
        compte, user_type, user_id = get_user_by_email(credentials.email, db)
        
        if not compte:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Email ou mot de passe incorrect"
            )
        
        if not verify_password(credentials.mot_de_passe, compte.mot_de_passe_hash):
            print(f"❌ Mot de passe incorrect pour: {credentials.email}")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Email ou mot de passe incorrect"
            )
        
        if not compte.actif:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Ce compte est désactivé"
            )
        
        code = generate_code()
        expires_at = datetime.now() + timedelta(minutes=10)
        
        db.query(TwoFactorCode).filter(
            TwoFactorCode.email == credentials.email,
            TwoFactorCode.used == False
        ).delete()
        
        two_factor_code = TwoFactorCode(
            email=credentials.email,
            code=code,
            expires_at=expires_at,
            user_type=user_type,
            used=False
        )
        
        db.add(two_factor_code)
        db.commit()
        
        user_name = get_user_name(compte.id, user_type, db)
        send_2fa_email(credentials.email, code, user_name)
        
        print(f"🔐 Code 2FA généré pour {credentials.email}: {code}")
        
        return {
            "requires_2fa": True,
            "message": "Un code de vérification a été envoyé à votre email",
            "email": credentials.email
        }
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        print(f"❌ Erreur login: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/verify-2fa")
def verify_2fa_code(email: str, code: str, db: Session = Depends(get_db)):
    """Connexion utilisateur avec 2FA - ÉTAPE 2"""
    try:
        print(f"🔐 Vérification code 2FA pour: {email}")
        
        two_factor = db.query(TwoFactorCode).filter(
            TwoFactorCode.email == email,
            TwoFactorCode.code == code,
            TwoFactorCode.used == False
        ).first()
        
        if not two_factor:
            raise HTTPException(status_code=400, detail="Code invalide ou déjà utilisé")
        
        if two_factor.is_expired():
            raise HTTPException(status_code=400, detail="Code expiré. Veuillez vous reconnecter.")
        
        compte = db.query(Compte).filter(Compte.email == email).first()
        
        if not compte:
            raise HTTPException(status_code=404, detail="Compte introuvable")
        
        user_data = get_user_data(compte.type_utilisateur, compte.id, db)
        
        if not user_data:
            raise HTTPException(status_code=404, detail="Données utilisateur introuvables")
        
        two_factor.used = True
        compte.derniere_connexion = datetime.now()
        
        db.commit()
        
        token_data = {
            "sub": str(compte.id),
            "email": compte.email,
            "type": compte.type_utilisateur
        }
        
        access_token = create_access_token(token_data)
        
        print(f"✅ Connexion 2FA réussie pour: {email}")
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": user_data
        }
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        print(f"❌ Erreur vérification 2FA: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


# ============================================
# RÉINITIALISATION MOT DE PASSE
# ============================================

@router.post("/forgot-password")
def forgot_password(email: str, db: Session = Depends(get_db)):
    """Demande de réinitialisation de mot de passe"""
    try:
        print(f"📧 Demande reset password pour: {email}")
        
        compte = db.query(Compte).filter(Compte.email == email).first()
        
        if not compte:
            print(f"⚠️ Email inexistant: {email}")
            return {
                "message": "Si cet email existe, un code de réinitialisation a été envoyé"
            }
        
        code = generate_code()
        expires_at = datetime.now() + timedelta(minutes=15)
        
        db.query(TwoFactorCode).filter(
            TwoFactorCode.email == email,
            TwoFactorCode.used == False
        ).delete()
        
        reset_code = TwoFactorCode(
            email=email,
            code=code,
            expires_at=expires_at,
            user_type="reset_password",
            used=False
        )
        
        db.add(reset_code)
        db.commit()
        
        user_name = get_user_name(compte.id, compte.type_utilisateur, db)
        send_reset_code_email(email, code, user_name)
        
        print(f"🔐 Code reset envoyé à {email}: {code}")
        
        return {
            "message": "Si cet email existe, un code de réinitialisation a été envoyé",
            "email": email
        }
        
    except Exception as e:
        db.rollback()
        print(f"❌ Erreur forgot-password: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail="Erreur serveur")


@router.post("/verify-reset-code")
def verify_reset_code(email: str, code: str, db: Session = Depends(get_db)):
    """Vérifie le code de réinitialisation"""
    try:
        print(f"🔐 Vérification code reset pour: {email}")
        
        reset_code = db.query(TwoFactorCode).filter(
            TwoFactorCode.email == email,
            TwoFactorCode.code == code,
            TwoFactorCode.user_type == "reset_password",
            TwoFactorCode.used == False
        ).first()
        
        if not reset_code:
            raise HTTPException(status_code=400, detail="Code invalide ou déjà utilisé")
        
        if reset_code.is_expired():
            raise HTTPException(status_code=400, detail="Code expiré")
        
        print(f"✅ Code reset valide pour {email}")
        
        return {
            "valid": True,
            "message": "Code vérifié avec succès",
            "email": email
        }
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ Erreur vérification reset: {str(e)}")
        raise HTTPException(status_code=500, detail="Erreur serveur")


@router.post("/reset-password")
def reset_password(
    email: str, 
    code: str, 
    new_password: str, 
    db: Session = Depends(get_db)
):
    """Réinitialise le mot de passe"""
    try:
        print(f"🔐 Reset password pour: {email}")
        
        reset_code = db.query(TwoFactorCode).filter(
            TwoFactorCode.email == email,
            TwoFactorCode.code == code,
            TwoFactorCode.user_type == "reset_password",
            TwoFactorCode.used == False
        ).first()
        
        if not reset_code:
            raise HTTPException(status_code=400, detail="Code invalide ou déjà utilisé")
        
        if reset_code.is_expired():
            raise HTTPException(status_code=400, detail="Code expiré")
        
        compte = db.query(Compte).filter(Compte.email == email).first()
        
        if not compte:
            raise HTTPException(status_code=404, detail="Compte introuvable")
        
        compte.mot_de_passe_hash = hash_password(new_password)
        reset_code.used = True
        
        db.commit()
        
        print(f"✅ Mot de passe réinitialisé pour {email}")
        
        return {
            "message": "Mot de passe réinitialisé avec succès",
            "email": email
        }
        
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        print(f"❌ Erreur reset password: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail="Erreur serveur")


# ============================================
# CONNEXION ADMIN & PROFIL
# ============================================

@router.post("/admin/login", response_model=Token)
def admin_login(credentials: AdminLogin, db: Session = Depends(get_db)):
    """Connexion admin (sans 2FA)"""
    admin = db.query(Admin).filter(Admin.email == credentials.email).first()
    
    if not admin or not verify_password(credentials.mot_de_passe, admin.mot_de_passe_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email ou mot de passe administrateur incorrect"
        )
    
    if not admin.actif:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Ce compte administrateur est désactivé"
        )
    
    admin.derniere_connexion = datetime.now()
    db.commit()
    
    access_token = create_access_token(
        data={
            "sub": str(admin.id),
            "email": admin.email,
            "type": "admin",
            "niveau": admin.niveau_admin
        }
    )
    
    return Token(
        access_token=access_token,
        token_type="bearer",
        user_type="admin",
        user_id=admin.id
    )


@router.get("/me")
def get_current_user_info(current_user: Dict = Depends(get_current_user), db: Session = Depends(get_db)):
    """Récupérer le profil de l'utilisateur connecté"""
    compte_id = current_user.get("sub")
    user_type = current_user.get("type")
    
    compte = db.query(Compte).filter(Compte.id == compte_id).first()
    if not compte:
        raise HTTPException(status_code=404, detail="Utilisateur non trouvé")
    
    detail = None
    if user_type == "lambda":
        detail = db.query(UtilisateurLambda).filter(UtilisateurLambda.compte_id == compte_id).first()
    elif user_type == "entreprise":
        detail = db.query(UtilisateurEntreprise).filter(UtilisateurEntreprise.compte_id == compte_id).first()
    elif user_type == "gouvernement":
        detail = db.query(UtilisateurGouvernement).filter(UtilisateurGouvernement.compte_id == compte_id).first()
    elif user_type == "developpeur":
        detail = db.query(UtilisateurDeveloppeur).filter(UtilisateurDeveloppeur.compte_id == compte_id).first()
    elif user_type == "analyste":
        detail = db.query(UtilisateurAnalyste).filter(UtilisateurAnalyste.compte_id == compte_id).first()

    return {
        "compte": {
            "id": compte.id,
            "email": compte.email,
            "type_utilisateur": compte.type_utilisateur,
            "actif": compte.actif
        },
        "utilisateur": detail
    }


@router.get("/admin/me", response_model=AdminOut)
def get_current_admin_info(current_admin: Dict = Depends(get_current_admin), db: Session = Depends(get_db)):
    """Récupérer le profil de l'admin connecté"""
    admin_id = current_admin.get("sub")
    admin = db.query(Admin).filter(Admin.id == admin_id).first()
    
    if not admin:
        raise HTTPException(status_code=404, detail="Admin non trouvé")
    
    admin.derniere_connexion = datetime.now()
    db.commit()
    
    return AdminOut(
        id=admin.id,
        email=admin.email,
        nom=admin.nom,
        prenom=admin.prenom,
        niveau_admin=admin.niveau_admin,
        module_assigne=admin.module_assigne,
        permissions=admin.permissions or [],
        pays_autorises=admin.pays_autorises,
        actif=admin.actif,
        derniere_connexion=admin.derniere_connexion,
        created_at=admin.created_at
    )