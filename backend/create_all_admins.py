# backend/create_all_admins.py

from app.database import SessionLocal
from app.models import Admin
from app.auth_utils import hash_password
from datetime import datetime

db = SessionLocal()

print("\n" + "="*70)
print("🔧 CRÉATION DE TOUS LES ADMINS")
print("="*70 + "\n")

# Liste de tous les admins à créer
admins_data = [
    {
        "email": "superadmin@isdafrik.com",
        "password": "SuperAdmin2026@",
        "nom": "Super",
        "prenom": "Admin",
        "niveau": "super_admin",
        "module": None,
        "permissions": ["gerer_utilisateurs", "gerer_sources", "gerer_taches", "gerer_rapports", "gerer_admins", "voir_logs", "tout_acces"],
        "pays": []
    },
    {
        "email": "admin.extraction@isdafrik.com",
        "password": "Extraction2026@",
        "nom": "Admin",
        "prenom": "Extraction",
        "niveau": "sous_admin",
        "module": "extraction",
        "permissions": ["gerer_sources", "gerer_taches", "voir_extractions"],
        "pays": []
    },
    {
        "email": "admin.cleaning@isdafrik.com",
        "password": "Cleaning2026@",
        "nom": "Admin",
        "prenom": "Cleaning",
        "niveau": "sous_admin",
        "module": "cleaning",
        "permissions": ["gerer_nettoyage", "voir_donnees", "appliquer_regles"],
        "pays": []
    },
    {
        "email": "admin.analytics@isdafrik.com",
        "password": "Analytics2026@",
        "nom": "Admin",
        "prenom": "Analytics",
        "niveau": "sous_admin",
        "module": "analytics",
        "permissions": ["voir_analytics", "creer_rapports", "exporter_donnees"],
        "pays": []
    },
    {
        "email": "admin.api@isdafrik.com",
        "password": "API2026@",
        "nom": "Admin",
        "prenom": "API",
        "niveau": "sous_admin",
        "module": "api",
        "permissions": ["gerer_apikeys", "voir_logs_api", "gerer_quotas"],
        "pays": []
    },
    {
        "email": "admin.rapports@isdafrik.com",
        "password": "Rapports2026@",
        "nom": "Admin",
        "prenom": "Rapports",
        "niveau": "sous_admin",
        "module": "rapports",
        "permissions": ["creer_rapports", "publier_rapports", "gerer_contenu"],
        "pays": []
    }
]

created_count = 0
skipped_count = 0

for admin_data in admins_data:
    # Vérifier si l'admin existe déjà
    existing = db.query(Admin).filter(Admin.email == admin_data["email"]).first()
    
    if existing:
        print(f"⏭️  {admin_data['email']} - Existe déjà (ID: {existing.id})")
        skipped_count += 1
        continue
    
    # Créer l'admin
    admin = Admin(
        email=admin_data["email"],
        mot_de_passe_hash=hash_password(admin_data["password"]),
        nom=admin_data["nom"],
        prenom=admin_data["prenom"],
        niveau_admin=admin_data["niveau"],
        module_assigne=admin_data["module"],
        permissions=str(admin_data["permissions"]).replace("'", '"'),  # JSON format
        pays_autorises="[]",
        actif=True,
        created_at=datetime.now()
    )
    
    db.add(admin)
    db.flush()  # Pour obtenir l'ID
    
    print(f"✅ {admin_data['email']} - Créé (ID: {admin.id})")
    created_count += 1

# Sauvegarder tous les changements
db.commit()

print("\n" + "="*70)
print(f"✅ {created_count} admin(s) créé(s)")
print(f"⏭️  {skipped_count} admin(s) existant(s)")
print("="*70 + "\n")

print("📋 RÉCAPITULATIF DES IDENTIFIANTS:")
print("="*70)

for admin_data in admins_data:
    print(f"\n🔹 {admin_data['module'].upper() if admin_data['module'] else 'SUPER ADMIN'}")
    print(f"   📧 Email : {admin_data['email']}")
    print(f"   🔑 MDP   : {admin_data['password']}")

print("\n" + "="*70)

db.close()