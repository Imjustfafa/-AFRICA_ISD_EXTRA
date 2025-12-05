from sqlalchemy.orm import sessionmaker
from backend.app.models import engine, Role, Utilisateur
from datetime import datetime, timezone
import bcrypt

Session = sessionmaker(bind=engine)
session = Session()

# Créer un rôle
role_admin = Role(nom="Admin", description="Administrateur du système")
session.add(role_admin)
session.commit()

# Hasher le mot de passe (ex : bcrypt)
pwd = "mon_mot_de_passe"
hashed = bcrypt.hashpw(pwd.encode(), bcrypt.gensalt()).decode()

# Créer un utilisateur
user1 = Utilisateur(
    nom="Farida",
    email="farida@example.com",
    mot_de_passe_hash=hashed,
    role_id=role_admin.id,
    actif=True,
    verifie=True,
    derniere_connexion=datetime.now(timezone.utc)
)
session.add(user1)
session.commit()

# Vérifier
users = session.query(Utilisateur).all()
for u in users:
    print(u.nom, u.email, u.role_id)
