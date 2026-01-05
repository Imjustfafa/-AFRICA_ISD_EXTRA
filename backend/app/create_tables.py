# create_tables.py
from backend.app.models import Base
from backend.app.database import engine

def init_db():
    """Créer toutes les tables définies dans les modèles SQLAlchemy."""
    Base.metadata.create_all(bind=engine)
    print("✅ Tables créées ou mises à jour avec succès !")

if __name__ == "__main__":
    init_db()
