# backend/app/routes/password_reset.py

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from pydantic import BaseModel, EmailStr
import random
import string

from app.database import get_db
from app.models import (
    Compte,
    PasswordReset,
    UtilisateurLambda,
    UtilisateurEntreprise,
    UtilisateurGouvernement,
    UtilisateurDeveloppeur,
    UtilisateurAnalyste,
    Admin
)
from app.auth_utils import hash_password
from app.services.email_service import email_service

router = APIRouter(prefix="/password-reset", tags=["Password Reset"])

# ============================================
# SCHÉMAS PYDANTIC
# ============================================

class PasswordResetRequest(BaseModel):
    """Demande de réinitialisation de mot de passe"""
    email: EmailStr

class PasswordResetVerify(BaseModel):
    """Vérification du code de réinitialisation"""
    email: EmailStr
    code: str

class PasswordResetComplete(BaseModel):
    """Réinitialisation finale du mot de passe"""
    email: EmailStr
    code: str
    new_password: str

# ============================================
# FONCTIONS HELPER
# ============================================

def generate_reset_code() -> str:
    """Génère un code à 6 chiffres"""
    return ''.join(random.choices(string.digits, k=6))

def get_user_email_info(email: str, db: Session):
    """Récupère les infos de l'utilisateur pour l'email"""
    
    # Vérifier dans les comptes utilisateurs
    compte = db.query(Compte).filter(Compte.email == email).first()
    if compte:
        user_type = compte.type_utilisateur
        
        # Récupérer le nom selon le type
        if user_type == "lambda":
            user = db.query(UtilisateurLambda).filter(UtilisateurLambda.compte_id == compte.id).first()
            user_name = f"{user.prenom} {user.nom}" if user else ""
        elif user_type == "entreprise":
            user = db.query(UtilisateurEntreprise).filter(UtilisateurEntreprise.compte_id == compte.id).first()
            user_name = user.nom_entreprise if user else ""
        elif user_type == "gouvernement":
            user = db.query(UtilisateurGouvernement).filter(UtilisateurGouvernement.compte_id == compte.id).first()
            user_name = f"{user.prenom_responsable} {user.nom_responsable}" if user else ""
        elif user_type == "developpeur":
            user = db.query(UtilisateurDeveloppeur).filter(UtilisateurDeveloppeur.compte_id == compte.id).first()
            user_name = f"{user.prenom} {user.nom}" if user else ""
        elif user_type == "analyste":
            user = db.query(UtilisateurAnalyste).filter(UtilisateurAnalyste.compte_id == compte.id).first()
            user_name = f"{user.prenom} {user.nom}" if user else ""
        else:
            user_name = ""
        
        return "compte", compte.id, user_name
    
    # Vérifier dans les admins
    admin = db.query(Admin).filter(Admin.email == email).first()
    if admin:
        user_name = f"{admin.prenom} {admin.nom}"
        return "admin", admin.id, user_name
    
    return None, None, None

# ============================================
# ROUTES
# ============================================

@router.post("/request")
def request_password_reset(request: PasswordResetRequest, db: Session = Depends(get_db)):
    """
    Demande de réinitialisation de mot de passe
    Envoie un code à 6 chiffres par email
    """
    
    print(f"📧 Demande de réinitialisation pour: {request.email}")
    
    # Vérifier que l'utilisateur existe
    user_type, user_id, user_name = get_user_email_info(request.email, db)
    
    if not user_type:
        # Pour la sécurité, on ne révèle pas si l'email existe ou non
        print(f"⚠️ Email non trouvé: {request.email}")
        return {
            "success": True,
            "message": "Si cet email existe, un code de vérification a été envoyé"
        }
    
    # Invalider les anciens codes non utilisés
    db.query(PasswordReset).filter(
        PasswordReset.email == request.email,
        PasswordReset.used == False
    ).delete()
    
    # Générer un nouveau code
    code = generate_reset_code()
    expires_at = datetime.now() + timedelta(minutes=15)  # 15 minutes
    
    # Sauvegarder le code
    password_reset = PasswordReset(
        email=request.email,
        code=code,
        expires_at=expires_at,
        user_type=user_type,
        user_id=user_id,
        used=False
    )
    
    db.add(password_reset)
    db.commit()
    
    # Envoyer le code par email
    email_sent = email_service.send_reset_password_email(
        to_email=request.email,
        code=code,
        user_name=user_name
    )
    
    if not email_sent:
        print(f"⚠️ Erreur envoi email - Code: {code}")
    
    print(f"🔐 Code de réinitialisation généré: {code}")
    
    return {
        "success": True,
        "message": "Un code de vérification a été envoyé à votre email",
        "expires_in_minutes": 15
    }

@router.post("/verify-code")
def verify_reset_code(request: PasswordResetVerify, db: Session = Depends(get_db)):
    """
    Vérifie le code de réinitialisation
    """
    
    print(f"🔍 Vérification du code pour: {request.email}")
    
    # Récupérer le code le plus récent non utilisé
    password_reset = db.query(PasswordReset).filter(
        PasswordReset.email == request.email,
        PasswordReset.code == request.code,
        PasswordReset.used == False
    ).order_by(PasswordReset.created_at.desc()).first()
    
    if not password_reset:
        print(f"❌ Code invalide ou déjà utilisé")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Code invalide ou expiré"
        )
    
    # Vérifier l'expiration
    if datetime.now() > password_reset.expires_at:
        print(f"❌ Code expiré")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Code expiré. Demandez un nouveau code."
        )
    
    print(f"✅ Code valide")
    
    return {
        "success": True,
        "message": "Code vérifié avec succès",
        "email": request.email
    }

@router.post("/reset")
def reset_password(request: PasswordResetComplete, db: Session = Depends(get_db)):
    """
    Réinitialise le mot de passe avec le code vérifié
    """
    
    print(f"🔐 Réinitialisation du mot de passe pour: {request.email}")
    
    # Vérifier le code
    password_reset = db.query(PasswordReset).filter(
        PasswordReset.email == request.email,
        PasswordReset.code == request.code,
        PasswordReset.used == False
    ).order_by(PasswordReset.created_at.desc()).first()
    
    if not password_reset:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Code invalide ou expiré"
        )
    
    # Vérifier l'expiration
    if datetime.now() > password_reset.expires_at:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Code expiré. Demandez un nouveau code."
        )
    
    # Valider le nouveau mot de passe
    if len(request.new_password) < 8:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Le mot de passe doit contenir au moins 8 caractères"
        )
    
    # Mettre à jour le mot de passe
    new_password_hash = hash_password(request.new_password)
    
    if password_reset.user_type == "admin":
        # Mettre à jour l'admin
        admin = db.query(Admin).filter(Admin.id == password_reset.user_id).first()
        if admin:
            admin.mot_de_passe_hash = new_password_hash
            print(f"✅ Mot de passe admin mis à jour")
    else:
        # Mettre à jour le compte utilisateur
        compte = db.query(Compte).filter(Compte.id == password_reset.user_id).first()
        if compte:
            compte.mot_de_passe_hash = new_password_hash
            print(f"✅ Mot de passe utilisateur mis à jour")
    
    # Marquer le code comme utilisé
    password_reset.used = True
    password_reset.used_at = datetime.now()
    
    db.commit()
    
    print(f"🎉 Réinitialisation terminée pour: {request.email}")
    
    return {
        "success": True,
        "message": "Mot de passe réinitialisé avec succès"
    }