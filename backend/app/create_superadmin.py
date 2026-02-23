# create_superadmin.py
from sqlalchemy.orm import Session
from sqlalchemy import text  # Importation pour corriger l'erreur de connexion
from passlib.context import CryptContext

# Importez vos modèles et la session
from app.models import Admin
from app.database import SessionLocal

# Configuration du hachage de mot de passe (bcrypt)
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def create_superadmin():
    """Créer ou mettre à jour le superadmin"""
    
    print("="*60)
    print("🚀 CRÉATION DU SUPERADMIN - ISD AFRIK DATA PLATFORM")
    print("="*60)
    print("\n🔧 Connexion à la base de données...")
    
    # Créer une session
    db: Session = SessionLocal()
    
    try:
        # Correction pour l'erreur "Not an executable object"
        db.execute(text("SELECT 1"))
        
        # Vérifier si le superadmin existe déjà
        print("\n🔍 Vérification de l'existence du superadmin...")
        admin = db.query(Admin).filter(Admin.email == "superadmin@isdafrik.com").first()
        
        # Hasher le mot de passe
        hashed_password = pwd_context.hash("SuperAdmin2026@")
        
        # Liste complète des permissions (Contrôle total)
        all_permissions = [
            "gerer_utilisateurs",
            "gerer_sources",
            "gerer_taches",
            "gerer_rapports",
            "gerer_admins",  # Droit sur les sous-admins
            "voir_logs",
            "tout_acces"
        ]
        
        if admin:
            print("\n✅ Superadmin existe déjà, mise à jour des droits...")
            admin.mot_de_passe_hash = hashed_password
            admin.niveau_admin = "super_admin"
            admin.actif = True
            admin.permissions = all_permissions
            admin.pays_autorises = None  # Accès à tous les pays
            admin.module_assigne = None  # Accès à tous les modules
        else:
            print("\n✅ Création d'un nouveau superadmin...")
            admin = Admin(
                email="superadmin@isdafrik.com",
                mot_de_passe_hash=hashed_password,
                nom="Super",
                prenom="Admin",
                niveau_admin="super_admin",
                actif=True,
                permissions=all_permissions,
                pays_autorises=None,
                module_assigne=None,
                derniere_connexion=None
                # 'created_by' a été supprimé car absent du modèle Admin
            )
            db.add(admin)
        
        # Sauvegarder les changements
        db.commit()
        db.refresh(admin)
        
        print("\n" + "="*60)
        print("✅ SUPERADMIN CRÉÉ/MIS À JOUR AVEC SUCCÈS!")
        print("="*60)
        print(f"📧 Email       : superadmin@isdafrik.com")
        print(f"🔑 Mot de passe : SuperAdmin2026@")
        print(f"👤 Nom         : {admin.nom} {admin.prenom}")
        print(f"🎯 Niveau      : {admin.niveau_admin}")
        print(f"✅ Statut      : {'Actif' if admin.actif else 'Inactif'}")
        print(f"🆔 ID          : {admin.id}")
        print("="*60)
        print("\n✨ Vous pouvez maintenant vous connecter sur le frontend!")
        
    except Exception as e:
        print(f"\n❌ ERREUR: {e}")
        import traceback
        traceback.print_exc()
        db.rollback()
    finally:
        db.close()
        print("\n🔌 Connexion fermée.")

if __name__ == "__main__":
    create_superadmin()