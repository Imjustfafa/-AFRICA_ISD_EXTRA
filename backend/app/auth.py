"""
Routes d'authentification pour ISD AFRIK - Multi-utilisateurs
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Dict, List, Optional
import secrets
from datetime import datetime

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

# Note: Le préfixe "/auth" est géré dans main.py. 
# On laisse APIRouter() vide ici pour éviter les doubles préfixes.
router = APIRouter(tags=["Authentication"])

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
        modules_actifs=utilisateur.modules_actifs,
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
    
   # Remplacez tout votre bloc return par :
    out_data = {
        **utilisateur.__dict__,
        "email": compte.email,
        "actif": compte.actif,
        "verifie": compte.verifie
    }
    return UtilisateurGouvernementOut(**out_data)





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
    
    return UtilisateurDeveloppeurOut(
        **utilisateur.__dict__,
        email=compte.email,
        actif=compte.actif,
        verifie=compte.verifie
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
    
    return UtilisateurAnalysteOut(
        **utilisateur.__dict__,
        email=compte.email,
        actif=compte.actif,
        verifie=compte.verifie
    )

# ============================================
# CONNEXION - UTILISATEURS (TOUS TYPES)
# ============================================

@router.post("/login", response_model=Token)
def login(credentials: CompteLogin, db: Session = Depends(get_db)):
    compte = db.query(Compte).filter(Compte.email == credentials.email).first()
    
    if not compte or not verify_password(credentials.mot_de_passe, compte.mot_de_passe_hash):
        raise HTTPException(status_code=401, detail="Email ou mot de passe incorrect")
    
    if not compte.actif:
        raise HTTPException(status_code=403, detail="Votre compte a été désactivé")
    
    if compte.type_utilisateur == "gouvernement":
        utilisateur_gouv = db.query(UtilisateurGouvernement).filter(UtilisateurGouvernement.compte_id == compte.id).first()
        if utilisateur_gouv and utilisateur_gouv.statut_validation != "validé":
            raise HTTPException(status_code=403, detail="Compte en attente de validation")
    
    compte.derniere_connexion = datetime.now()
    db.commit()
    
    access_token = create_access_token(
        data={"sub": str(compte.id), "email": compte.email, "type": compte.type_utilisateur}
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
    admin = db.query(Admin).filter(Admin.email == credentials.email).first()
    
    if not admin or not verify_password(credentials.mot_de_passe, admin.mot_de_passe_hash):
        raise HTTPException(status_code=401, detail="Email ou mot de passe administrateur incorrect")
    
    if not admin.actif:
        raise HTTPException(status_code=403, detail="Ce compte administrateur est désactivé")
    
    admin.derniere_connexion = datetime.now()
    db.commit()
    
    access_token = create_access_token(
        data={"sub": str(admin.id), "email": admin.email, "type": "admin", "niveau": admin.niveau_admin}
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
    admin_id = current_admin.get("sub")
    admin = db.query(Admin).filter(Admin.id == admin_id).first()
    if not admin:
        raise HTTPException(status_code=404, detail="Admin non trouvé")
    return admin
# ============================================
# ROUTE ADMIN/ME - PROFIL ADMIN
# ============================================

@router.get("/admin/me", response_model=AdminOut)
def get_current_admin_info(
    current_admin: Dict = Depends(get_current_admin), 
    db: Session = Depends(get_db)
):
    """
    Récupérer le profil de l'admin connecté
    """
    admin_id = current_admin.get("sub")
    admin = db.query(Admin).filter(Admin.id == admin_id).first()
    
    if not admin:
        raise HTTPException(status_code=404, detail="Admin non trouvé")
    
    # Mettre à jour la dernière connexion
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