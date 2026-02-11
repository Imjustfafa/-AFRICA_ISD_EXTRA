# create_admins.py
import sys
from pathlib import Path

# Ajouter le répertoire parent au path
sys.path.append(str(Path(__file__).parent.parent))

from sqlalchemy.orm import Session
from passlib.context import CryptContext
from datetime import datetime

from database import SessionLocal  # Sans "app."
from models import Admin  # Sans "app."

# Configuration du hachage (EXACTEMENT comme dans votre système d'authentification)
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# ============================================
# LES 5 SOUS-ADMINS
# ============================================

SOUS_ADMINS = [
    {
        "email": "admin.extraction@isdafrik.com",
        "mot_de_passe": "Extraction2026@",
        "nom": "KOUASSI",
        "prenom": "Jean",
        "module_assigne": "extraction",
        "permissions": [
            "configurer_sources_donnees", "ajouter_sources", "modifier_sources",
            "supprimer_sources", "gerer_taches_extraction", "creer_taches_extraction",
            "planifier_extractions", "monitorer_extractions", "voir_logs_extraction",
            "gerer_proxies", "ajouter_proxies", "modifier_proxies"
        ]
    },
    {
        "email": "admin.cleaning@isdafrik.com",
        "mot_de_passe": "Cleaning2026@",
        "nom": "DIALLO",
        "prenom": "Fatou",
        "module_assigne": "cleaning",
        "permissions": [
            "gerer_regles_nettoyage", "creer_regles_nettoyage", "modifier_regles_nettoyage",
            "valider_donnees_nettoyees", "approuver_nettoyage", "configurer_enrichissements",
            "voir_donnees_brutes", "voir_donnees_nettoyees"
        ]
    },
    {
        "email": "admin.analytics@isdafrik.com",
        "mot_de_passe": "Analytics2026@",
        "nom": "NDIAYE",
        "prenom": "Amadou",
        "module_assigne": "analytics",
        "permissions": [
            "gerer_dashboards", "creer_dashboards", "modifier_dashboards",
            "configurer_kpi", "creer_kpi", "modifier_kpi",
            "gerer_alertes", "creer_alertes", "voir_analyses"
        ]
    },
    {
        "email": "admin.api@isdafrik.com",
        "mot_de_passe": "API2026@",
        "nom": "TRAORE",
        "prenom": "Ibrahim",
        "module_assigne": "api",
        "permissions": [
            "gerer_endpoints", "creer_endpoints", "modifier_endpoints",
            "monitorer_quotas", "voir_utilisation_quotas", "configurer_limites",
            "gerer_api_keys", "voir_logs_api"
        ]
    },
    {
        "email": "admin.rapports@isdafrik.com",
        "mot_de_passe": "Rapports2026@",
        "nom": "KONE",
        "prenom": "Mariam",
        "module_assigne": "rapports",
        "permissions": [
            "creer_rapports", "modifier_rapports", "publier_rapports",
            "gerer_bibliotheque_rapports", "configurer_veilles_economiques",
            "creer_veilles", "gerer_templates_rapports"
        ]
    }
]

def verify_hash_works(plain_password: str, hashed_password: str) -> bool:
    """Vérifie que le hash fonctionne correctement"""
    return pwd_context.verify(plain_password, hashed_password)

def create_sous_admins():
    print("="*80)
    print("🚀 CRÉATION DES 5 SOUS-ADMINS AVEC VÉRIFICATION DE HASH")
    print("="*80)
    
    db: Session = SessionLocal()
    
    try:
        for data in SOUS_ADMINS:
            # Générer le hash du mot de passe
            mot_de_passe_clair = data['mot_de_passe']
            mot_de_passe_hash = pwd_context.hash(mot_de_passe_clair)
            
            # VÉRIFICATION IMMÉDIATE du hash
            verification = verify_hash_works(mot_de_passe_clair, mot_de_passe_hash)
            
            if not verification:
                print(f"\n❌ ERREUR: Le hash généré pour {data['email']} ne fonctionne pas !")
                continue
            
            # Vérifier si existe
            existing = db.query(Admin).filter(Admin.email == data['email']).first()
            
            if existing:
                print(f"\n⚠️  {data['email']} existe déjà - MISE À JOUR")
                existing.mot_de_passe_hash = mot_de_passe_hash
                existing.nom = data['nom']
                existing.prenom = data['prenom']
                existing.niveau_admin = "sous_admin"
                existing.module_assigne = data['module_assigne']
                existing.permissions = data['permissions']
                existing.pays_autorises = None
                existing.actif = True
                existing.updated_at = datetime.now()
            else:
                print(f"\n✅ CRÉATION de {data['email']}")
                new_admin = Admin(
                    email=data['email'],
                    mot_de_passe_hash=mot_de_passe_hash,
                    nom=data['nom'],
                    prenom=data['prenom'],
                    niveau_admin="sous_admin",
                    module_assigne=data['module_assigne'],
                    permissions=data['permissions'],
                    pays_autorises=None,
                    actif=True,
                    created_at=datetime.now(),
                    updated_at=datetime.now()
                )
                db.add(new_admin)
            
            print(f"   📦 Module: {data['module_assigne']}")
            print(f"   🔐 Permissions: {len(data['permissions'])}")
            print(f"   ✅ Hash vérifié: OK")
            print(f"   📏 Longueur hash: {len(mot_de_passe_hash)} caractères")
        
        # Commit en base
        db.commit()
        
        print("\n" + "="*80)
        print("✅ SOUS-ADMINS CRÉÉS/MIS À JOUR AVEC SUCCÈS")
        print("="*80)
        
        # TEST FINAL : Vérifier en base de données
        print("\n🔍 VÉRIFICATION POST-CRÉATION :")
        for data in SOUS_ADMINS:
            admin = db.query(Admin).filter(Admin.email == data['email']).first()
            if admin:
                # Test de vérification du mot de passe
                test_verify = pwd_context.verify(data['mot_de_passe'], admin.mot_de_passe_hash)
                status = "✅ OK" if test_verify else "❌ ÉCHEC"
                print(f"\n{status} {data['email']}")
                print(f"   Actif: {admin.actif}")
                print(f"   Module: {admin.module_assigne}")
                print(f"   Test password: {status}")
        
        # Afficher les identifiants
        print("\n" + "="*80)
        print("📋 IDENTIFIANTS DE CONNEXION :")
        print("="*80)
        for data in SOUS_ADMINS:
            print(f"\n🔹 {data['module_assigne'].upper()}")
            print(f"   📧 Email : {data['email']}")
            print(f"   🔑 MDP   : {data['mot_de_passe']}")
        
    except Exception as e:
        print(f"\n❌ ERREUR: {e}")
        import traceback
        traceback.print_exc()
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    create_sous_admins()