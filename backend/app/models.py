"""
Modèles SQLAlchemy pour ISD AFRIK DATA PLATFORM
Architecture avec tables utilisateurs séparées
"""

from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, DECIMAL, Date, ARRAY, ForeignKey
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base

# ============================================
# 1. TABLE COMMUNE : COMPTES
# ============================================

class Compte(Base):
    __tablename__ = "comptes"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    mot_de_passe_hash = Column(String(255), nullable=False)
    type_utilisateur = Column(String(20), nullable=False)  # lambda, entreprise, gouvernement, developpeur, analyste
    actif = Column(Boolean, default=True)
    verifie = Column(Boolean, default=False)
    token_verification = Column(String(100), nullable=True)
    token_reset_password = Column(String(100), nullable=True)
    derniere_connexion = Column(DateTime, nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    # Relations
    utilisateur_lambda = relationship("UtilisateurLambda", back_populates="compte", uselist=False)
    utilisateur_entreprise = relationship("UtilisateurEntreprise", back_populates="compte", uselist=False)
    utilisateur_gouvernement = relationship("UtilisateurGouvernement", back_populates="compte", uselist=False)
    utilisateur_developpeur = relationship("UtilisateurDeveloppeur", back_populates="compte", uselist=False)
    utilisateur_analyste = relationship("UtilisateurAnalyste", back_populates="compte", uselist=False)
    abonnements = relationship("Abonnement", back_populates="compte")

# ============================================
# 2. TABLES UTILISATEURS SPÉCIFIQUES
# ============================================

class UtilisateurLambda(Base):
    __tablename__ = "utilisateurs_lambda"
    
    id = Column(Integer, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"), unique=True, nullable=False)
    nom = Column(String(100), nullable=False)
    prenom = Column(String(100))
    telephone = Column(String(20))
    pays = Column(String(50))
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    # Relation
    compte = relationship("Compte", back_populates="utilisateur_lambda")


class UtilisateurEntreprise(Base):
    __tablename__ = "utilisateurs_entreprise"
    
    id = Column(Integer, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"), unique=True, nullable=False)
    nom_entreprise = Column(String(200), nullable=False)
    nom_contact = Column(String(100), nullable=False)
    prenom_contact = Column(String(100))
    fonction_contact = Column(String(100))
    secteur_activite = Column(String(100), nullable=False)
    taille_entreprise = Column(String(50))  # TPE, PME, ETI, GE
    pays = Column(String(50), nullable=False)
    adresse = Column(Text)
    telephone = Column(String(20))
    site_web = Column(String(255))
    numero_registre = Column(String(100))
    abonnement = Column(String(50), default="gratuit")
    modules_actifs = Column(ARRAY(Text))
    limite_requetes_api = Column(Integer, default=100)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    # Relation
    compte = relationship("Compte", back_populates="utilisateur_entreprise")


class UtilisateurGouvernement(Base):
    __tablename__ = "utilisateurs_gouvernement"
    
    id = Column(Integer, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"), unique=True, nullable=False)
    ministere = Column(String(200), nullable=False)
    departement = Column(String(200))
    nom_responsable = Column(String(100), nullable=False)
    prenom_responsable = Column(String(100))
    fonction = Column(String(150), nullable=False)
    pays = Column(String(50), nullable=False)
    telephone = Column(String(20))
    telephone_bureau = Column(String(20))
    adresse_bureau = Column(Text)
    niveau_acces = Column(String(50), default="standard")
    secteurs_autorises = Column(ARRAY(Text))
    document_autorisation = Column(String(255))
    validateur_admin = Column(Integer)
    statut_validation = Column(String(20), default="en_attente")
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    # Relation
    compte = relationship("Compte", back_populates="utilisateur_gouvernement")


class UtilisateurDeveloppeur(Base):
    __tablename__ = "utilisateurs_developpeur"
    
    id = Column(Integer, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"), unique=True, nullable=False)
    nom = Column(String(100), nullable=False)
    prenom = Column(String(100))
    nom_projet = Column(String(200))
    type_projet = Column(String(50))
    entreprise = Column(String(200))
    pays = Column(String(50))
    site_web = Column(String(255))
    github = Column(String(255))
    telephone = Column(String(20))
    
    # API Management
    api_key = Column(String(64), unique=True, nullable=False, index=True)
    api_secret = Column(String(64), nullable=False)
    quota_journalier = Column(Integer, default=1000)
    quota_mensuel = Column(Integer, default=30000)
    requetes_utilisees_jour = Column(Integer, default=0)
    requetes_utilisees_mois = Column(Integer, default=0)
    derniere_requete = Column(DateTime)
    
    # Abonnement
    plan_api = Column(String(50), default="free")
    endpoints_autorises = Column(ARRAY(Text))
    
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    # Relations
    compte = relationship("Compte", back_populates="utilisateur_developpeur")
    logs_api = relationship("LogAPI", back_populates="developpeur")


class UtilisateurAnalyste(Base):
    __tablename__ = "utilisateurs_analyste"
    
    id = Column(Integer, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"), unique=True, nullable=False)
    nom = Column(String(100), nullable=False)
    prenom = Column(String(100))
    organisation = Column(String(200))
    type_organisation = Column(String(50))
    fonction = Column(String(100))
    specialites = Column(ARRAY(Text), nullable=False)
    pays_expertise = Column(ARRAY(Text))
    pays_residence = Column(String(50))
    telephone = Column(String(20))
    linkedin = Column(String(255))
    
    # Accès et permissions
    niveau_acces = Column(String(50), default="analyste")
    modules_autorises = Column(ARRAY(Text))
    
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    # Relation
    compte = relationship("Compte", back_populates="utilisateur_analyste")


# ============================================
# 3. TABLE ADMINS (SÉPARÉE) - HIÉRARCHISÉE
# ============================================

class Admin(Base):
    __tablename__ = "admins"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    mot_de_passe_hash = Column(String(255), nullable=False)
    nom = Column(String(100), nullable=False)
    prenom = Column(String(100))
    
    # Niveau d'administration
    niveau_admin = Column(String(20), default="sous_admin")  # super_admin ou sous_admin
    
    # Module assigné (pour sous-admins)
    module_assigne = Column(String(50))  # extraction, cleaning, analytics, api, rapports
    
    # Permissions
    permissions = Column(ARRAY(Text), default=[])
    
    # Pays autorisés (NULL = tous pour super admin)
    pays_autorises = Column(ARRAY(Text))
    
    # Statut
    actif = Column(Boolean, default=True)
    derniere_connexion = Column(DateTime)
    
    # Audit
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    created_by = Column(Integer, ForeignKey("admins.id", ondelete="SET NULL"))


# ============================================
# 4. TABLES MODULES
# ============================================

class Source(Base):
    __tablename__ = "sources"
    
    id = Column(Integer, primary_key=True, index=True)
    nom = Column(String(200), nullable=False)
    type = Column(String(50), nullable=False)
    base_url = Column(Text)
    config = Column(JSONB)
    actif = Column(Boolean, default=True)
    created_by = Column(Integer)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    # Relations
    taches = relationship("TacheExtraction", back_populates="source")
    donnees = relationship("DonneeExtraite", back_populates="source")


class TacheExtraction(Base):
    __tablename__ = "taches_extraction"
    
    id = Column(Integer, primary_key=True, index=True)
    source_id = Column(Integer, ForeignKey("sources.id", ondelete="CASCADE"))
    utilisateur_id = Column(Integer)
    type_utilisateur = Column(String(20))
    nom = Column(String(200), nullable=False)
    status = Column(String(50), default="en_attente")
    params = Column(JSONB)
    planification = Column(String(100))
    derniere_execution = Column(DateTime)
    prochaine_execution = Column(DateTime)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    # Relations
    source = relationship("Source", back_populates="taches")
    donnees = relationship("DonneeExtraite", back_populates="tache")


class DonneeExtraite(Base):
    __tablename__ = "donnees_extraites"
    
    id = Column(Integer, primary_key=True, index=True)
    tache_id = Column(Integer, ForeignKey("taches_extraction.id", ondelete="CASCADE"))
    source_id = Column(Integer, ForeignKey("sources.id"))
    donnees_brutes = Column(JSONB, nullable=False)
    donnees_nettoyees = Column(JSONB)
    status_nettoyage = Column(String(50), default="brut")
    created_at = Column(DateTime, server_default=func.now())
    
    # Relations
    tache = relationship("TacheExtraction", back_populates="donnees")
    source = relationship("Source", back_populates="donnees")


class Rapport(Base):
    __tablename__ = "rapports"
    
    id = Column(Integer, primary_key=True, index=True)
    titre = Column(String(255), nullable=False)
    type = Column(String(50))
    secteur = Column(String(100))
    pays = Column(ARRAY(Text))
    contenu = Column(Text)
    fichier_url = Column(String(255))
    auteur_id = Column(Integer)
    public = Column(Boolean, default=False)
    acces_requis = Column(String(50))
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())


class LogAPI(Base):
    __tablename__ = "logs_api"
    
    id = Column(Integer, primary_key=True, index=True)
    developpeur_id = Column(Integer, ForeignKey("utilisateurs_developpeur.id"))
    api_key = Column(String(64))
    endpoint = Column(String(255))
    methode = Column(String(10))
    status_code = Column(Integer)
    temps_reponse = Column(Integer)
    ip_address = Column(String(50))
    user_agent = Column(Text)
    created_at = Column(DateTime, server_default=func.now())
    
    # Relation
    developpeur = relationship("UtilisateurDeveloppeur", back_populates="logs_api")


class Abonnement(Base):
    __tablename__ = "abonnements"
    
    id = Column(Integer, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id"))
    type_utilisateur = Column(String(20))
    plan = Column(String(50), nullable=False)
    prix_mensuel = Column(DECIMAL(10, 2))
    devise = Column(String(10), default="XOF")
    date_debut = Column(Date, nullable=False)
    date_fin = Column(Date)
    statut = Column(String(20), default="actif")
    mode_paiement = Column(String(50))
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    # Relation
    compte = relationship("Compte", back_populates="abonnements")