"""
Routes de gestion des administrateurs
Super Admin peut gérer les sous-admins
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Dict
from datetime import datetime
from app.database import get_db
from app.models import Admin
from app.schema import AdminCreate, AdminOut, AdminUpdate, AdminLogin, Token
from app.auth_utils import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_admin
)

router = APIRouter(prefix="/admin", tags=["Admin Management"])

# ============================================
# AUTHENTIFICATION ADMIN - MODIFIÉ
# ============================================

@router.post("/login")
def admin_login(credentials: AdminLogin, db: Session = Depends(get_db)):
    """
    Connexion pour les administrateurs (super admin et sous-admins)
    Route séparée de la connexion utilisateurs
    RETOURNE le module_assigne pour la redirection dynamique
    """
    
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
    admin.derniere_connexion = datetime.now()
    db.commit()
    
    # Créer le token JWT avec le module_assigne
    access_token = create_access_token(
        data={
            "sub": str(admin.id),
            "email": admin.email,
            "type": "admin",
            "niveau": admin.niveau_admin,
            "module": admin.module_assigne,
            "permissions": admin.permissions or []
        }
    )
    
    # ✅ RETOURNER LE MODULE ASSIGNÉ pour la redirection
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user_type": "admin",
        "user_id": admin.id,
        "admin": {  # ← AJOUT IMPORTANT
            "id": admin.id,
            "email": admin.email,
            "nom": admin.nom,
            "prenom": admin.prenom,
            "niveau_admin": admin.niveau_admin,
            "module_assigne": admin.module_assigne,  # ← CRUCIAL pour la redirection
            "permissions": admin.permissions or [],
            "pays_autorises": admin.pays_autorises,
            "derniere_connexion": admin.derniere_connexion
        }
    }


@router.get("/me", response_model=AdminOut)
def get_current_admin_info(current_admin: Dict = Depends(get_current_admin), db: Session = Depends(get_db)):
    """Obtenir les informations de l'admin connecté"""
    
    admin_id = current_admin.get("sub")
    admin = db.query(Admin).filter(Admin.id == admin_id).first()
    
    if not admin:
        raise HTTPException(status_code=404, detail="Admin non trouvé")
    
    return admin


# ============================================
# GESTION DES SOUS-ADMINS (Super Admin uniquement)
# ============================================

def require_super_admin(current_admin: Dict = Depends(get_current_admin)):
    """Middleware pour vérifier que c'est bien un super admin"""
    if current_admin.get("niveau") != "super_admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Accès réservé au Super Admin"
        )
    return current_admin


@router.get("/sous-admins", response_model=List[AdminOut])
def list_sous_admins(
    current_admin: Dict = Depends(require_super_admin),
    db: Session = Depends(get_db)
):
    """
    Lister tous les sous-admins
    Réservé au Super Admin
    """
    
    sous_admins = db.query(Admin).filter(
        Admin.niveau_admin == "sous_admin"
    ).order_by(Admin.module_assigne).all()
    
    return sous_admins


@router.post("/sous-admins", response_model=AdminOut, status_code=status.HTTP_201_CREATED)
def create_sous_admin(
    admin_data: AdminCreate,
    current_admin: Dict = Depends(require_super_admin),
    db: Session = Depends(get_db)
):
    """
    Créer un nouveau sous-admin
    Réservé au Super Admin
    """
    
    # Vérifier que c'est bien un sous-admin qu'on crée
    if admin_data.niveau_admin != "sous_admin":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Vous ne pouvez créer que des sous-admins"
        )
    
    # Vérifier si l'email existe déjà
    existing_admin = db.query(Admin).filter(Admin.email == admin_data.email).first()
    if existing_admin:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Un admin avec cet email existe déjà"
        )
    
    # Vérifier qu'un module est assigné
    if not admin_data.module_assigne:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Un sous-admin doit avoir un module assigné"
        )
    
    # Vérifier qu'il n'existe pas déjà un sous-admin pour ce module
    existing_module_admin = db.query(Admin).filter(
        Admin.module_assigne == admin_data.module_assigne,
        Admin.actif == True
    ).first()
    
    if existing_module_admin:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Un sous-admin existe déjà pour le module {admin_data.module_assigne}"
        )
    
    # Créer le sous-admin
    new_admin = Admin(
        email=admin_data.email,
        mot_de_passe_hash=hash_password(admin_data.mot_de_passe),
        nom=admin_data.nom,
        prenom=admin_data.prenom,
        niveau_admin="sous_admin",
        module_assigne=admin_data.module_assigne,
        permissions=admin_data.permissions,
        pays_autorises=admin_data.pays_autorises or ['TGO', 'BEN', 'BFA', 'NER', 'CIV'],
        actif=True,
        created_by=int(current_admin.get("sub"))
    )
    
    db.add(new_admin)
    db.commit()
    db.refresh(new_admin)
    
    return new_admin


@router.get("/sous-admins/{admin_id}", response_model=AdminOut)
def get_sous_admin(
    admin_id: int,
    current_admin: Dict = Depends(require_super_admin),
    db: Session = Depends(get_db)
):
    """
    Obtenir les détails d'un sous-admin
    Réservé au Super Admin
    """
    
    admin = db.query(Admin).filter(
        Admin.id == admin_id,
        Admin.niveau_admin == "sous_admin"
    ).first()
    
    if not admin:
        raise HTTPException(status_code=404, detail="Sous-admin non trouvé")
    
    return admin


@router.put("/sous-admins/{admin_id}", response_model=AdminOut)
def update_sous_admin(
    admin_id: int,
    admin_update: AdminUpdate,
    current_admin: Dict = Depends(require_super_admin),
    db: Session = Depends(get_db)
):
    """
    Mettre à jour un sous-admin
    Réservé au Super Admin
    """
    
    admin = db.query(Admin).filter(
        Admin.id == admin_id,
        Admin.niveau_admin == "sous_admin"
    ).first()
    
    if not admin:
        raise HTTPException(status_code=404, detail="Sous-admin non trouvé")
    
    # Mettre à jour les champs fournis
    if admin_update.nom is not None:
        admin.nom = admin_update.nom
    if admin_update.prenom is not None:
        admin.prenom = admin_update.prenom
    if admin_update.permissions is not None:
        admin.permissions = admin_update.permissions
    if admin_update.pays_autorises is not None:
        admin.pays_autorises = admin_update.pays_autorises
    if admin_update.actif is not None:
        admin.actif = admin_update.actif
    
    db.commit()
    db.refresh(admin)
    
    return admin


@router.delete("/sous-admins/{admin_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_sous_admin(
    admin_id: int,
    current_admin: Dict = Depends(require_super_admin),
    db: Session = Depends(get_db)
):
    """
    Désactiver un sous-admin (soft delete)
    Réservé au Super Admin
    """
    
    admin = db.query(Admin).filter(
        Admin.id == admin_id,
        Admin.niveau_admin == "sous_admin"
    ).first()
    
    if not admin:
        raise HTTPException(status_code=404, detail="Sous-admin non trouvé")
    
    # Soft delete (désactiver au lieu de supprimer)
    admin.actif = False
    db.commit()
    
    return None


# ============================================
# GESTION DES PERMISSIONS
# ============================================

@router.post("/sous-admins/{admin_id}/permissions/add")
def add_permission(
    admin_id: int,
    permission: str,
    current_admin: Dict = Depends(require_super_admin),
    db: Session = Depends(get_db)
):
    """
    Ajouter une permission à un sous-admin
    Réservé au Super Admin
    """
    
    admin = db.query(Admin).filter(
        Admin.id == admin_id,
        Admin.niveau_admin == "sous_admin"
    ).first()
    
    if not admin:
        raise HTTPException(status_code=404, detail="Sous-admin non trouvé")
    
    # Initialiser permissions si None
    if admin.permissions is None:
        admin.permissions = []
    
    # Ajouter la permission si elle n'existe pas déjà
    if permission not in admin.permissions:
        admin.permissions.append(permission)
        db.commit()
    
    return {"message": f"Permission '{permission}' ajoutée avec succès"}


@router.post("/sous-admins/{admin_id}/permissions/remove")
def remove_permission(
    admin_id: int,
    permission: str,
    current_admin: Dict = Depends(require_super_admin),
    db: Session = Depends(get_db)
):
    """
    Retirer une permission d'un sous-admin
    Réservé au Super Admin
    """
    
    admin = db.query(Admin).filter(
        Admin.id == admin_id,
        Admin.niveau_admin == "sous_admin"
    ).first()
    
    if not admin:
        raise HTTPException(status_code=404, detail="Sous-admin non trouvé")
    
    if admin.permissions and permission in admin.permissions:
        admin.permissions.remove(permission)
        db.commit()
    
    return {"message": f"Permission '{permission}' retirée avec succès"}


# ============================================
# GESTION DES PAYS
# ============================================

@router.post("/sous-admins/{admin_id}/pays/add")
def add_country_access(
    admin_id: int,
    country_code: str,
    current_admin: Dict = Depends(require_super_admin),
    db: Session = Depends(get_db)
):
    """
    Ajouter l'accès à un pays pour un sous-admin
    Réservé au Super Admin
    """
    
    admin = db.query(Admin).filter(
        Admin.id == admin_id,
        Admin.niveau_admin == "sous_admin"
    ).first()
    
    if not admin:
        raise HTTPException(status_code=404, detail="Sous-admin non trouvé")
    
    # Valider le code pays
    valid_countries = ['TGO', 'BEN', 'BFA', 'NER', 'CIV']
    if country_code not in valid_countries:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Code pays invalide. Valeurs acceptées: {', '.join(valid_countries)}"
        )
    
    # Initialiser pays_autorises si None
    if admin.pays_autorises is None:
        admin.pays_autorises = []
    
    # Ajouter le pays si pas déjà présent
    if country_code not in admin.pays_autorises:
        admin.pays_autorises.append(country_code)
        db.commit()
    
    return {"message": f"Accès au pays {country_code} ajouté avec succès"}


@router.post("/sous-admins/{admin_id}/pays/remove")
def remove_country_access(
    admin_id: int,
    country_code: str,
    current_admin: Dict = Depends(require_super_admin),
    db: Session = Depends(get_db)
):
    """
    Retirer l'accès à un pays pour un sous-admin
    Réservé au Super Admin
    """
    
    admin = db.query(Admin).filter(
        Admin.id == admin_id,
        Admin.niveau_admin == "sous_admin"
    ).first()
    
    if not admin:
        raise HTTPException(status_code=404, detail="Sous-admin non trouvé")
    
    if admin.pays_autorises and country_code in admin.pays_autorises:
        admin.pays_autorises.remove(country_code)
        db.commit()
    
    return {"message": f"Accès au pays {country_code} retiré avec succès"}


# ============================================
# STATISTIQUES
# ============================================

@router.get("/stats")
def get_admin_stats(
    current_admin: Dict = Depends(require_super_admin),
    db: Session = Depends(get_db)
):
    """
    Obtenir les statistiques des admins
    Réservé au Super Admin
    """
    
    total_admins = db.query(Admin).count()
    super_admins = db.query(Admin).filter(Admin.niveau_admin == "super_admin").count()
    sous_admins = db.query(Admin).filter(Admin.niveau_admin == "sous_admin").count()
    actifs = db.query(Admin).filter(Admin.actif == True).count()
    
    # Stats par module
    stats_par_module = {}
    modules = ['extraction', 'cleaning', 'analytics', 'api', 'rapports']
    
    for module in modules:
        count = db.query(Admin).filter(
            Admin.module_assigne == module,
            Admin.actif == True
        ).count()
        stats_par_module[module] = count
    
    return {
        "total_admins": total_admins,
        "super_admins": super_admins,
        "sous_admins": sous_admins,
        "admins_actifs": actifs,
        "admins_inactifs": total_admins - actifs,
        "par_module": stats_par_module
    }