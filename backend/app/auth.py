"""
Routes d'authentification pour ISD AFRIK - Multi-utilisateurs
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Dict
import secrets
from app.database import get_db
from app.models import (
    Compte,
    UtilisateurLambda,
    UtilisateurEntreprise,
    UtilisateurGouvernement,
    UtilisateurDeveloppeur,
    UtilisateurAnalyste,
    Admin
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
router = APIRouter(prefix="/auth", tags=["Authentication"])

# ============================================
# INSCRIPTION - UTILISATEUR LAMBDA
# ============================================

@router.post("/register/lambda", response_model=UtilisateurLambdaOut, status_code=status.HTTP_201_CREATED)
def register_lambda(user_data: UtilisateurLambdaCreate, db: Session = Depends(get_db)):
    """Inscription d'un utilisateur lambda (standard)"""
    
    # Vérifier si l'email existe déjà
    existing_compte = db.query(Compte).filter(Compte.email == user_data.email).first()
    if existing_compte:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Un compte avec cet email existe déjà"
        )
    
    # Créer le compte
    compte = Compte(
        email=user_data.email,
        mot_de_passe_hash=hash_password(user_data.mot_de_passe),
        type_utilisateur="lambda",
        actif=True,
        verifie=False
    )
    db.add(compte)
    db.flush()  # Pour obtenir l'ID
    
    # Créer l'utilisateur lambda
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
    
    # Préparer la réponse
    response = UtilisateurLambdaOut(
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
    
    return response


# ============================================
# INSCRIPTION - ENTREPRISE (B2B)
# ============================================

@router.post("/register/entreprise", response_model=UtilisateurEntrepriseOut, status_code=status.HTTP_201_CREATED)
def register_entreprise(user_data: UtilisateurEntrepriseCreate, db: Session = Depends(get_db)):
    """Inscription d'une entreprise (B2B)"""
    
    # Vérifier si l'email existe déjà
    existing_compte = db.query(Compte).filter(Compte.email == user_data.email).first()
    if existing_compte:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Un compte avec cet email existe déjà"
        )
    
    # Créer le compte
    compte = Compte(
        email=user_data.email,
        mot_de_passe_hash=hash_password(user_data.mot_de_passe),
        type_utilisateur="entreprise",
        actif=True,
        verifie=False
    )
    db.add(compte)
    db.flush()
    
    # Créer l'utilisateur entreprise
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
        limite_requetes_api=100
    )
    db.add(utilisateur)
    db.commit()
    db.refresh(utilisateur)
    
    # Préparer la réponse
    response = UtilisateurEntrepriseOut(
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
        modules_actifs=utilisateur.modules_actifs,
        limite_requetes_api=utilisateur.limite_requetes_api,
        email=compte.email,
        actif=compte.actif,
        verifie=compte.verifie,
        created_at=utilisateur.created_at
    )
    
    return response


# ============================================
# INSCRIPTION - GOUVERNEMENT (B2G)
# ============================================

@router.post("/register/gouvernement", response_model=UtilisateurGouvernementOut, status_code=status.HTTP_201_CREATED)
def register_gouvernement(user_data: UtilisateurGouvernementCreate, db: Session = Depends(get_db)):
    """Inscription d'une institution gouvernementale (B2G)"""
    
    # Vérifier si l'email existe déjà
    existing_compte = db.query(Compte).filter(Compte.email == user_data.email).first()
    if existing_compte:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Un compte avec cet email existe déjà"
        )
    
    # Créer le compte
    compte = Compte(
        email=user_data.email,
        mot_de_passe_hash=hash_password(user_data.mot_de_passe),
        type_utilisateur="gouvernement",
        actif=True,
        verifie=False  # En attente de validation admin
    )
    db.add(compte)
    db.flush()
    
    # Créer l'utilisateur gouvernement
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
        statut_validation="en_attente",  # Nécessite validation admin
        niveau_acces="standard"
    )
    db.add(utilisateur)
    db.commit()
    db.refresh(utilisateur)
    
    # Préparer la réponse
    response = UtilisateurGouvernementOut(
        id=utilisateur.id,
        compte_id=utilisateur.compte_id,
        ministere=utilisateur.ministere,
        departement=utilisateur.departement,
        nom_responsable=utilisateur.nom_responsable,
        prenom_responsable=utilisateur.prenom_responsable,
        fonction=utilisateur.fonction,
        pays=utilisateur.pays,
        telephone=utilisateur.telephone,
        niveau_acces=utilisateur.niveau_acces,
        secteurs_autorises=utilisateur.secteurs_autorises,
        statut_validation=utilisateur.statut_validation,
        email=compte.email,
        actif=compte.actif,
        verifie=compte.verifie,
        created_at=utilisateur.created_at
    )
    
    return response


# ============================================
# INSCRIPTION - DÉVELOPPEUR (API)
# ============================================

@router.post("/register/developpeur", response_model=UtilisateurDeveloppeurOut, status_code=status.HTTP_201_CREATED)
def register_developpeur(user_data: UtilisateurDeveloppeurCreate, db: Session = Depends(get_db)):
    """Inscription d'un développeur (accès API)"""
    
    # Vérifier si l'email existe déjà
    existing_compte = db.query(Compte).filter(Compte.email == user_data.email).first()
    if existing_compte:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Un compte avec cet email existe déjà"
        )
    
    # Générer les clés API
    api_key = secrets.token_urlsafe(32)
    api_secret = secrets.token_urlsafe(32)
    
    # Créer le compte
    compte = Compte(
        email=user_data.email,
        mot_de_passe_hash=hash_password(user_data.mot_de_passe),
        type_utilisateur="developpeur",
        actif=True,
        verifie=False
    )
    db.add(compte)
    db.flush()
    
    # Créer l'utilisateur développeur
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
    
    # Préparer la réponse
    response = UtilisateurDeveloppeurOut(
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
        api_key=utilisateur.api_key,
        quota_journalier=utilisateur.quota_journalier,
        quota_mensuel=utilisateur.quota_mensuel,
        requetes_utilisees_jour=utilisateur.requetes_utilisees_jour,
        requetes_utilisees_mois=utilisateur.requetes_utilisees_mois,
        plan_api=utilisateur.plan_api,
        endpoints_autorises=utilisateur.endpoints_autorises,
        email=compte.email,
        actif=compte.actif,
        verifie=compte.verifie,
        created_at=utilisateur.created_at
    )
    
    return response


# ============================================
# INSCRIPTION - ANALYSTE
# ============================================

@router.post("/register/analyste", response_model=UtilisateurAnalysteOut, status_code=status.HTTP_201_CREATED)
def register_analyste(user_data: UtilisateurAnalysteCreate, db: Session = Depends(get_db)):
    """Inscription d'un analyste"""
    
    # Vérifier si l'email existe déjà
    existing_compte = db.query(Compte).filter(Compte.email == user_data.email).first()
    if existing_compte:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Un compte avec cet email existe déjà"
        )
    
    # Créer le compte
    compte = Compte(
        email=user_data.email,
        mot_de_passe_hash=hash_password(user_data.mot_de_passe),
        type_utilisateur="analyste",
        actif=True,
        verifie=False
    )
    db.add(compte)
    db.flush()
    
    # Créer l'utilisateur analyste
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
    
    # Préparer la réponse
    response = UtilisateurAnalysteOut(
        id=utilisateur.id,
        compte_id=utilisateur.compte_id,
        nom=utilisateur.nom,
        prenom=utilisateur.prenom,
        organisation=utilisateur.organisation,
        type_organisation=utilisateur.type_organisation,
        fonction=utilisateur.fonction,
        specialites=utilisateur.specialites,
        pays_expertise=utilisateur.pays_expertise,
        pays_residence=utilisateur.pays_residence,
        linkedin=utilisateur.linkedin,
        niveau_acces=utilisateur.niveau_acces,
        modules_autorises=utilisateur.modules_autorises,
        email=compte.email,
        actif=compte.actif,
        verifie=compte.verifie,
        created_at=utilisateur.created_at
    )
    
    return response


# ============================================
# CONNEXION - UTILISATEURS (TOUS TYPES)
# ============================================

@router.post("/login", response_model=Token)
def login(credentials: CompteLogin, db: Session = Depends(get_db)):
    """Connexion pour tous les types d'utilisateurs (sauf admin)"""
    
    # Chercher le compte
    compte = db.query(Compte).filter(Compte.email == credentials.email).first()
    
    if not compte or not verify_password(credentials.mot_de_passe, compte.mot_de_passe_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email ou mot de passe incorrect"
        )
    
    if not compte.actif:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Votre compte a été désactivé"
        )
    
    # Vérifier la validation pour les gouvernements
    if compte.type_utilisateur == "gouvernement":
        utilisateur_gouv = db.query(UtilisateurGouvernement).filter(
            UtilisateurGouvernement.compte_id == compte.id
        ).first()
        
        if utilisateur_gouv and utilisateur_gouv.statut_validation != "validé":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Votre compte est en attente de validation par un administrateur"
            )
    
    # Mettre à jour la dernière connexion
    from datetime import datetime
    compte.derniere_connexion = datetime.now()
    db.commit()
    
    # Créer le token JWT
    access_token = create_access_token(
        data={
            "sub": str(compte.id),
            "email": compte.email,
            "type": compte.type_utilisateur
        }
    )
    
    return Token(
        access_token=access_token,
        token_type="bearer",
        user_type=compte.type_utilisateur,
        user_id=compte.id
    )


# ============================================
# CONNEXION - ADMIN (SÉPARÉE)
# ============================================

@router.post("/admin/login", response_model=Token)
def admin_login(credentials: AdminLogin, db: Session = Depends(get_db)):
    """Connexion pour les administrateurs (séparée)"""
    
    # Chercher l'admin
    admin = db.query(Admin).filter(Admin.email == credentials.email).first()
    
    if not admin or not verify_password(credentials.mot_de_passe, admin.mot_de_passe_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email ou mot de passe incorrect"
        )
    
    if not admin.actif:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Votre compte admin a été désactivé"
        )
    
    # Mettre à jour la dernière connexion
    from datetime import datetime
    admin.derniere_connexion = datetime.now()
    db.commit()
    
    # Créer le token JWT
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


# ============================================
# ROUTES DE PROFIL (PROTÉGÉES)
# ============================================

@router.get("/me")
def get_current_user_info(current_user: Dict = Depends(get_current_user), db: Session = Depends(get_db)):
    """Obtenir les informations de l'utilisateur connecté"""
    
    compte_id = current_user.get("sub")
    user_type = current_user.get("type")
    
    compte = db.query(Compte).filter(Compte.id == compte_id).first()
    
    if not compte:
        raise HTTPException(status_code=404, detail="Utilisateur non trouvé")
    
    # Récupérer les détails selon le type
    if user_type == "lambda":
        utilisateur = db.query(UtilisateurLambda).filter(UtilisateurLambda.compte_id == compte_id).first()
        return {
            "compte": {
                "id": compte.id,
                "email": compte.email,
                "type_utilisateur": compte.type_utilisateur,
                "actif": compte.actif,
                "verifie": compte.verifie
            },
            "utilisateur": {
                "id": utilisateur.id,
                "nom": utilisateur.nom,
                "prenom": utilisateur.prenom,
                "telephone": utilisateur.telephone,
                "pays": utilisateur.pays
            }
        }
    
    elif user_type == "entreprise":
        utilisateur = db.query(UtilisateurEntreprise).filter(UtilisateurEntreprise.compte_id == compte_id).first()
        return {
            "compte": {
                "id": compte.id,
                "email": compte.email,
                "type_utilisateur": compte.type_utilisateur,
                "actif": compte.actif,
                "verifie": compte.verifie
            },
            "utilisateur": {
                "id": utilisateur.id,
                "nom_entreprise": utilisateur.nom_entreprise,
                "secteur_activite": utilisateur.secteur_activite,
                "pays": utilisateur.pays,
                "abonnement": utilisateur.abonnement
            }
        }
    
    # Ajouter les autres types selon besoin...
    
    return {"message": "Type d'utilisateur non supporté pour le moment"}


@router.get("/admin/me", response_model=AdminOut)
def get_current_admin_info(current_admin: Dict = Depends(get_current_admin), db: Session = Depends(get_db)):
    """Obtenir les informations de l'admin connecté"""
    
    admin_id = current_admin.get("sub")
    
    admin = db.query(Admin).filter(Admin.id == admin_id).first()
    
    if not admin:
        raise HTTPException(status_code=404, detail="Admin non trouvé")
    
    return admin