# backend/create_test_user.py

from app.database import SessionLocal
from app.models import Compte, UtilisateurLambda
from app.auth_utils import hash_password
from datetime import datetime

db = SessionLocal()

existing = db.query(Compte).filter(Compte.email == "samafarida350@gmail.com").first()
if existing:
    print("⚠️  Utilisateur existe déjà!")
    db.close()
    exit()

compte = Compte(
    email="samafarida350@gmail.com",
    mot_de_passe_hash=hash_password("@Sepafi25"),
    type_utilisateur="lambda",
    actif=True,
    verifie=True,
    created_at=datetime.now()
)
db.add(compte)
db.commit()
db.refresh(compte)

user = UtilisateurLambda(
    compte_id=compte.id,
    nom="SAMA",
    prenom="Farida",
    telephone="+22890000000",
    pays="Togo"
)
db.add(user)
db.commit()

print("✅ Utilisateur de test créé!")
print(f"   Email: samafarida350@gmail.com")
print(f"   Mot de passe: @Sepafi25")

db.close()