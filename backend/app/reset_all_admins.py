# reset_all_admins.py
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).parent.parent))

from sqlalchemy.orm import Session
from passlib.context import CryptContext
from datetime import datetime

from database import SessionLocal
from models import Admin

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

def reset_all_passwords():
    print("="*80)
    print("🔧 RÉINITIALISATION DE TOUS LES SOUS-ADMINS")
    print("="*80)
    
    db: Session = SessionLocal()
    success_count = 0
    fail_count = 0
    
    try:
        for data in SOUS_ADMINS:
            email = data['email']
            password = data['mot_de_passe']
            
            print(f"\n{'='*60}")
            print(f"📧 {email}")
            print(f"🔑 {password}")
            print(f"{'='*60}")
            
            # Trouver l'admin
            admin = db.query(Admin).filter(Admin.email == email).first()
            
            if not admin:
                print(f"⚠️  Admin non trouvé - CRÉATION")
                admin = Admin(
                    email=email,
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
                db.add(admin)
            else:
                print(f"✅ Admin trouvé - MISE À JOUR")
                print(f"   Ancien hash : {admin.mot_de_passe_hash[:20] if admin.mot_de_passe_hash else 'NULL'}...")
            
            # Générer le nouveau hash
            new_hash = pwd_context.hash(password)
            print(f"   Nouveau hash : {new_hash[:20]}...")
            
            # Vérifier AVANT de sauvegarder
            test = pwd_context.verify(password, new_hash)
            print(f"   Test du hash : {'✅ OK' if test else '❌ ÉCHEC'}")
            
            if not test:
                print(f"   ❌ Le hash ne fonctionne pas ! Abandon de cet admin.")
                fail_count += 1
                continue
            
            # Mettre à jour
            admin.mot_de_passe_hash = new_hash
            admin.nom = data['nom']
            admin.prenom = data['prenom']
            admin.niveau_admin = "sous_admin"
            admin.module_assigne = data['module_assigne']
            admin.permissions = data['permissions']
            admin.pays_autorises = None
            admin.actif = True
            admin.updated_at = datetime.now()
            
            success_count += 1
            print(f"   ✅ Mis à jour avec succès")
        
        # Commit toutes les modifications
        db.commit()
        print(f"\n{'='*80}")
        print(f"💾 COMMIT EN BASE DE DONNÉES")
        print(f"{'='*80}")
        
        # Vérification finale
        print(f"\n{'='*80}")
        print(f"🔍 VÉRIFICATION POST-MISE À JOUR")
        print(f"{'='*80}")
        
        for data in SOUS_ADMINS:
            admin = db.query(Admin).filter(Admin.email == data['email']).first()
            
            if admin:
                # Test de vérification du mot de passe
                test_verify = pwd_context.verify(data['mot_de_passe'], admin.mot_de_passe_hash)
                status = "✅ OK" if test_verify else "❌ ÉCHEC"
                
                print(f"\n{status} {data['email']}")
                print(f"   Actif: {admin.actif}")
                print(f"   Module: {admin.module_assigne}")
                print(f"   Niveau: {admin.niveau_admin}")
                print(f"   Test mot de passe: {status}")
            else:
                print(f"\n❌ ÉCHEC {data['email']} - Non trouvé après commit")
        
        # Résumé
        print(f"\n{'='*80}")
        print(f"📊 RÉSUMÉ")
        print(f"{'='*80}")
        print(f"✅ Succès : {success_count}/{len(SOUS_ADMINS)}")
        print(f"❌ Échecs : {fail_count}/{len(SOUS_ADMINS)}")
        
        if success_count == len(SOUS_ADMINS):
            print(f"\n{'='*80}")
            print(f"🎉 TOUS LES ADMINS ONT ÉTÉ MIS À JOUR AVEC SUCCÈS !")
            print(f"{'='*80}")
            print(f"\n📋 IDENTIFIANTS DE CONNEXION :")
            print(f"{'='*80}")
            
            for data in SOUS_ADMINS:
                print(f"\n🔹 {data['module_assigne'].upper()}")
                print(f"   📧 Email : {data['email']}")
                print(f"   🔑 MDP   : {data['mot_de_passe']}")
            
            print(f"\n{'='*80}")
        
    except Exception as e:
        print(f"\n❌ ERREUR CRITIQUE : {e}")
        import traceback
        traceback.print_exc()
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    reset_all_passwords()