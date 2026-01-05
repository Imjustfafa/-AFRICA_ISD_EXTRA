from sqlalchemy import (
    Column, Integer, BigInteger, String, Float, Boolean, Text, DateTime, ForeignKey, JSON
)
from sqlalchemy.orm import declarative_base, relationship
from sqlalchemy import create_engine
from datetime import datetime
from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime

Base = declarative_base()

DATABASE_URL = "postgresql+psycopg2://isd:isd2025@localhost:5432/extra_africa"
engine = create_engine(DATABASE_URL)

# ============================
# AUTHENTIFICATION
# ============================

class Role(Base):
    __tablename__ = "roles"
    id = Column(Integer, primary_key=True)
    nom = Column(String, nullable=False)
    description = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

    utilisateurs = relationship("Utilisateur", back_populates="role")


class Utilisateur(Base):
    __tablename__ = "utilisateurs"
    id = Column(Integer, primary_key=True)
    role_id = Column(Integer, ForeignKey("roles.id"))
    nom = Column(String, nullable=False)
    email = Column(String, nullable=False, unique=True)
    mot_de_passe_hash = Column(Text, nullable=False)
    actif = Column(Boolean, default=True)
    verifie = Column(Boolean, default=False)
    derniere_connexion = Column(DateTime)
    created_at = Column(DateTime, default=datetime.utcnow)

    role = relationship("Role", back_populates="utilisateurs")
    apikeys = relationship("ApiKey", back_populates="utilisateur")
    sessions = relationship("Session", back_populates="utilisateur")
    sources = relationship("Source", back_populates="createur")
    taches = relationship("TacheExtraction", back_populates="createur")
    exportations = relationship("Exportation", back_populates="utilisateur")
    notifications = relationship("Notification", back_populates="utilisateur")
    fichiers = relationship("Fichier", back_populates="utilisateur")
    journaux_audit = relationship("JournalAudit", back_populates="utilisateur")


class ApiKey(Base):
    __tablename__ = "apikeys"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("utilisateurs.id"))
    nom = Column(String)
    key_hash = Column(String)
    actif = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    utilisateur = relationship("Utilisateur", back_populates="apikeys")


class Session(Base):
    __tablename__ = "sessions"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("utilisateurs.id"))
    token_jwt = Column(Text)
    expire_at = Column(DateTime)
    ip = Column(String)
    navigateur = Column(String)

    utilisateur = relationship("Utilisateur", back_populates="sessions")


# ============================
# PARAMETRAGES
# ============================

class Proxy(Base):
    __tablename__ = "proxies"
    id = Column(Integer, primary_key=True)
    adresse = Column(String)
    port = Column(Integer)
    username = Column(String)
    password = Column(String)
    actif = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)


class ConfigurationSysteme(Base):
    __tablename__ = "configurations_systeme"
    id = Column(Integer, primary_key=True)
    cle = Column(String)
    valeur = Column(Text)
    description = Column(String)
    updated_at = Column(DateTime, default=datetime.utcnow)


# ============================
# SOURCES & EXTRACTION
# ============================

class Source(Base):
    __tablename__ = "sources"
    id = Column(Integer, primary_key=True)
    nom = Column(String)
    type = Column(String)
    base_url = Column(String)
    config = Column(JSON)
    actif = Column(Boolean, default=True)
    created_by = Column(Integer, ForeignKey("utilisateurs.id"))
    created_at = Column(DateTime, default=datetime.utcnow)

    createur = relationship("Utilisateur", back_populates="sources")
    taches = relationship("TacheExtraction", back_populates="source")


class TacheExtraction(Base):
    __tablename__ = "taches_extraction"
    id = Column(Integer, primary_key=True)
    source_id = Column(Integer, ForeignKey("sources.id"))
    nom = Column(String)
    status = Column(String)
    params = Column(JSON)
    planification = Column(String)
    debut = Column(DateTime)
    fin = Column(DateTime)
    tentatives = Column(Integer, default=0)
    derniere_erreur = Column(Text)
    created_by = Column(Integer, ForeignKey("utilisateurs.id"))

    source = relationship("Source", back_populates="taches")
    createur = relationship("Utilisateur", back_populates="taches")
    regles = relationship("RegleNettoyage", back_populates="tache")
    extractions_brutes = relationship("ExtractionBrute", back_populates="tache")
    historiques = relationship("HistoriqueScheduler", back_populates="tache")
    exportations = relationship("Exportation", back_populates="tache")


class RegleNettoyage(Base):
    __tablename__ = "regles_nettoyage"
    id = Column(Integer, primary_key=True)
    tache_id = Column(Integer, ForeignKey("taches_extraction.id"))
    champ = Column(String)
    type_regle = Column(String)
    pattern = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    tache = relationship("TacheExtraction", back_populates="regles")

class ExtractionBrute(Base):
    __tablename__ = "extractions_brutes"
    id = Column(BigInteger, primary_key=True)
    tache_id = Column(Integer, ForeignKey("taches_extraction.id"))
    source_id = Column(Integer, ForeignKey("sources.id"))
    date_extraction = Column(DateTime)
    donnees_brutes = Column(JSON)
    infos_techniques = Column(JSON)

    # Relations
    tache = relationship("TacheExtraction", back_populates="extractions_brutes")
    extraction_nettoyee = relationship("ExtractionNettoyee", back_populates="extraction_brute", uselist=False)



class ExtractionNettoyee(Base):
    __tablename__ = "extractions_nettoyees"
    id = Column(BigInteger, primary_key=True)
    tache_id = Column(Integer, ForeignKey("taches_extraction.id"))
    source_id = Column(Integer, ForeignKey("sources.id"))
    extraction_brute_id = Column(BigInteger, ForeignKey("extractions_brutes.id"))  # OBLIGATOIRE
    date_nettoyage = Column(DateTime)
    donnees = Column(JSON)
    checksum = Column(String)
    version = Column(Integer, default=1)

    extraction_brute = relationship("ExtractionBrute", back_populates="extraction_nettoyee")
    exportations = relationship("Exportation", back_populates="extraction_nettoyee")


# ============================
# STOCKAGE
# ============================

class Fichier(Base):
    __tablename__ = "fichiers"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("utilisateurs.id"))
    type = Column(String)
    chemin = Column(String)
    taille = Column(Integer)
    created_at = Column(DateTime, default=datetime.utcnow)

    utilisateur = relationship("Utilisateur", back_populates="fichiers")


# ============================
# EXPORTATION
# ============================

class Exportation(Base):
    __tablename__ = "exportations"
    id = Column(Integer, primary_key=True)
    tache_id = Column(Integer, ForeignKey("taches_extraction.id"))
    user_id = Column(Integer, ForeignKey("utilisateurs.id"))
    extraction_nettoyee_id = Column(BigInteger, ForeignKey("extractions_nettoyees.id"))  # <-- AJOUT
    format = Column(String)
    params = Column(JSON)
    status = Column(String)
    chemin_fichier = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    fin = Column(DateTime)

    tache = relationship("TacheExtraction", back_populates="exportations")
    utilisateur = relationship("Utilisateur", back_populates="exportations")
    extraction_nettoyee = relationship("ExtractionNettoyee", back_populates="exportations")  # <-- AJOUT


# ============================
# NOTIFICATIONS
# ============================

class Notification(Base):
    __tablename__ = "notifications"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("utilisateurs.id"))
    type = Column(String)
    message = Column(String)
    lu = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    utilisateur = relationship("Utilisateur", back_populates="notifications")


# ============================
# JOURNAUX
# ============================

class JournalAudit(Base):
    __tablename__ = "journaux_audit"
    id = Column(BigInteger, primary_key=True)
    user_id = Column(Integer, ForeignKey("utilisateurs.id"))
    action = Column(String)
    objet = Column(String)
    objet_id = Column(String)
    details = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)

    utilisateur = relationship("Utilisateur", back_populates="journaux_audit")


class JournalSysteme(Base):
    __tablename__ = "journaux_systeme"
    id = Column(BigInteger, primary_key=True)
    niveau = Column(String)
    message = Column(Text)
    details = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)


class HistoriqueScheduler(Base):
    __tablename__ = "historiques_scheduler"
    id = Column(Integer, primary_key=True)
    tache_id = Column(Integer, ForeignKey("taches_extraction.id"))
    execution_at = Column(DateTime)
    status = Column(String)
    message = Column(Text)

    tache = relationship("TacheExtraction", back_populates="historiques")


# ============================
# Création des tables
# ============================

if __name__ == "__main__":
    Base.metadata.create_all(engine)
    print("Tables recréées avec succès !")
    
# models.py (ajout)

class RefreshToken(Base):
    __tablename__ = "refresh_tokens"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("utilisateurs.id"), nullable=False, index=True)
    token = Column(String, unique=True, nullable=False, index=True)
    expires_at = Column(DateTime, nullable=False)
    revoked = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("Utilisateur", backref="refresh_tokens")




