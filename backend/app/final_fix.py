from app.database import SessionLocal
from app.models import Admin
from app.auth_utils import hash_password

db = SessionLocal()

# L'email que nous voyons dans vos logs SQLAlchemy
email_log = "admin@isdafrik.com"
# Le mot de passe que vous voulez utiliser dans l'interface React
# (Assurez-vous de taper exactement celui-ci)
mdp_voulu = "admin2026!" 

admin = db.query(Admin).filter(Admin.email == email_log).first()

if admin:
    # On génère un nouveau hash propre
    admin.mot_de_passe_hash = hash_password(mdp_voulu)
    admin.actif = True
    db.commit()
    print(f"✅ Succès ! L'admin {email_log} a été mis à jour.")
    print(f"🚀 Vous pouvez maintenant vous connecter avec :")
    print(f"   Email: {email_log}")
    print(f"   Password: {mdp_voulu}")
else:
    print(f"❌ Erreur : L'email {email_log} est introuvable dans la table admins.")

db.close()