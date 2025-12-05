# create_tables.py
from backend.app.models import Base, engine
Base.metadata.create_all(engine)
print("Tables recréées avec succès !")

