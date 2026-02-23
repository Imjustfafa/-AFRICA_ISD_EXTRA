# backend/create_missing_admins.py

from app.database import SessionLocal
from app.models import Admin
from app.auth_utils import hash_password
from datetime import datetime

db = SessionLocal()

print("\n" + "="*70)
print("🔧 CRÉATION DES ADMINS MANQUANTS")
print("="*70 + "\n")

# Les 2 admins manquants
admins_to_create = [
    {
        "email": "admin.api@isdafrik.com",
        "password": "API2026@",
        "nom": "Admin",
        "prenom": "API",
        "niveau": "sous_admin",
        "module": "api",
        "permissions": '["gerer_apikeys", "voir_logs_api", "gerer_quotas"]'
    },
    {
        "email": "admin.rapports@isdafrik.com",
        "password": "Rapports2026@",
        "nom": "Admin",
        "prenom": "Rapports",
        "niveau": "sous_admin",
        "module": "rapports",
        "permissions": '["creer_rapports", "publier_rapports", "gerer_contenu"]'
    }
]

for admin_data in admins_to_create:
    # Vérifier si existe déjà
    existing = db.query(Admin).filter(Admin.email == admin_data["email"]).first()
    
    if existing:
        print(f"⏭️  {admin_data['email']} - Existe déjà (ID: {existing.id})")
        continue
    
    # Créer l'admin
    admin = Admin(
        email=admin_data["email"],
        mot_de_passe_hash=hash_password(admin_data["password"]),
        nom=admin_data["nom"],
        prenom=admin_data["prenom"],
        niveau_admin=admin_data["niveau"],
        module_assigne=admin_data["module"],
        permissions=admin_data["permissions"],
        pays_autorises="[]",
        actif=True,
        created_at=datetime.now()
    )
    
    db.add(admin)
    db.commit()
    db.refresh(admin)
    
    print(f"✅ {admin_data['email']} - Créé (ID: {admin.id})")
    print(f"   📧 Email    : {admin_data['email']}")
    print(f"   🔑 Password : {admin_data['password']}")
    print(f"   🎖️  Module   : {admin_data['module']}")
    print()

print("="*70)
print("✅ ADMINS MANQUANTS CRÉÉS !")
print("="*70 + "\n")

# Afficher tous les admins
print("📋 LISTE COMPLÈTE DES ADMINS:")
print("="*70)
all_admins = db.query(Admin).order_by(Admin.id).all()
for admin in all_admins:
    print(f"{admin.id}. {admin.email} ({admin.niveau_admin} - {admin.module_assigne or 'ALL'})")

print("="*70 + "\n")

db.close()