# backend/app/models.py - VERSION COMPLÈTE AVEC TOUTES LES TABLES

"""
Modèles SQLAlchemy pour ISD AFRIK DATA PLATFORM
Architecture complète avec 30 tables
"""

from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text, DECIMAL, Date, ForeignKey, BigInteger
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from datetime import datetime
import json
from sqlalchemy import Column, Integer, String, DateTime, Boolean
from sqlalchemy.sql import func
from datetime import datetime
from app.database import Base

# ============================================
# 1. TABLE COMMUNE : COMPTES
# ============================================

class Compte(Base):
    __tablename__ = "comptes"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    mot_de_passe_hash = Column(String(255), nullable=False)
    type_utilisateur = Column(String(20), nullable=False)
    actif = Column(Boolean, default=True)
    verifie = Column(Boolean, default=False)
    token_verification = Column(String(100), nullable=True)
    token_reset_password = Column(String(100), nullable=True)
    derniere_connexion = Column(DateTime, nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    utilisateur_lambda = relationship("UtilisateurLambda", back_populates="compte", uselist=False, cascade="all, delete-orphan")
    utilisateur_entreprise = relationship("UtilisateurEntreprise", back_populates="compte", uselist=False, cascade="all, delete-orphan")
    utilisateur_gouvernement = relationship("UtilisateurGouvernement", back_populates="compte", uselist=False, cascade="all, delete-orphan")
    utilisateur_developpeur = relationship("UtilisateurDeveloppeur", back_populates="compte", uselist=False, cascade="all, delete-orphan")
    utilisateur_analyste = relationship("UtilisateurAnalyste", back_populates="compte", uselist=False, cascade="all, delete-orphan")
    abonnements = relationship("Abonnement", back_populates="compte")
    refresh_tokens = relationship("RefreshToken", back_populates="compte")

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
    taille_entreprise = Column(String(50))
    pays = Column(String(50), nullable=False)
    adresse = Column(Text)
    telephone = Column(String(20))
    site_web = Column(String(255))
    numero_registre = Column(String(100))
    abonnement = Column(String(50), default="gratuit")
    modules_actifs = Column(Text, default="[]")
    limite_requetes_api = Column(Integer, default=100)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    compte = relationship("Compte", back_populates="utilisateur_entreprise")
    
    def get_modules_actifs(self):
        try:
            return json.loads(self.modules_actifs) if self.modules_actifs else []
        except:
            return []
    
    def set_modules_actifs(self, modules_list):
        self.modules_actifs = json.dumps(modules_list)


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
    secteurs_autorises = Column(Text, default="[]")
    document_autorisation = Column(String(255))
    validateur_admin = Column(Integer)
    statut_validation = Column(String(20), default="en_attente")
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    compte = relationship("Compte", back_populates="utilisateur_gouvernement")
    
    def get_secteurs_autorises(self):
        try:
            return json.loads(self.secteurs_autorises) if self.secteurs_autorises else []
        except:
            return []
    
    def set_secteurs_autorises(self, secteurs_list):
        self.secteurs_autorises = json.dumps(secteurs_list)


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
    
    api_key = Column(String(64), unique=True, nullable=False, index=True)
    api_secret = Column(String(64), nullable=False)
    quota_journalier = Column(Integer, default=1000)
    quota_mensuel = Column(Integer, default=30000)
    requetes_utilisees_jour = Column(Integer, default=0)
    requetes_utilisees_mois = Column(Integer, default=0)
    derniere_requete = Column(DateTime)
    
    plan_api = Column(String(50), default="free")
    endpoints_autorises = Column(Text, default="[]")
    
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    compte = relationship("Compte", back_populates="utilisateur_developpeur")
    logs_api = relationship("LogAPI", back_populates="developpeur")
    api_keys = relationship("APIKey", back_populates="developpeur")
    
    def get_endpoints_autorises(self):
        try:
            return json.loads(self.endpoints_autorises) if self.endpoints_autorises else []
        except:
            return []
    
    def set_endpoints_autorises(self, endpoints_list):
        self.endpoints_autorises = json.dumps(endpoints_list)


class UtilisateurAnalyste(Base):
    __tablename__ = "utilisateurs_analyste"
    
    id = Column(Integer, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"), unique=True, nullable=False)
    nom = Column(String(100), nullable=False)
    prenom = Column(String(100))
    organisation = Column(String(200))
    type_organisation = Column(String(50))
    fonction = Column(String(100))
    specialites = Column(Text, nullable=False, default="[]")
    pays_expertise = Column(Text, default="[]")
    pays_residence = Column(String(50))
    telephone = Column(String(20))
    linkedin = Column(String(255))
    
    niveau_acces = Column(String(50), default="analyste")
    modules_autorises = Column(Text, default="[]")
    
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    compte = relationship("Compte", back_populates="utilisateur_analyste")
    
    def get_specialites(self):
        try:
            return json.loads(self.specialites) if self.specialites else []
        except:
            return []
    
    def set_specialites(self, specialites_list):
        self.specialites = json.dumps(specialites_list)
    
    def get_pays_expertise(self):
        try:
            return json.loads(self.pays_expertise) if self.pays_expertise else []
        except:
            return []
    
    def set_pays_expertise(self, pays_list):
        self.pays_expertise = json.dumps(pays_list)
    
    def get_modules_autorises(self):
        try:
            return json.loads(self.modules_autorises) if self.modules_autorises else []
        except:
            return []
    
    def set_modules_autorises(self, modules_list):
        self.modules_autorises = json.dumps(modules_list)


# ============================================
# 3. TABLE ADMINS (HIÉRARCHISÉE)
# ============================================

class Admin(Base):
    __tablename__ = "admins"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    mot_de_passe_hash = Column(String(255), nullable=False)
    nom = Column(String(100), nullable=False)
    prenom = Column(String(100))
    niveau_admin = Column(String(20), default="sous_admin")
    module_assigne = Column(String(50))
    permissions = Column(Text, default="[]")
    pays_autorises = Column(Text, default="[]")
    actif = Column(Boolean, default=True)
    derniere_connexion = Column(DateTime)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    created_by_id = Column(Integer, ForeignKey("admins.id", ondelete="SET NULL"))
    
    creator = relationship("Admin", remote_side=[id])
    
    def get_permissions(self):
        try:
            return json.loads(self.permissions) if self.permissions else []
        except:
            return []
    
    def set_permissions(self, permissions_list):
        self.permissions = json.dumps(permissions_list)
    
    def get_pays_autorises(self):
        try:
            return json.loads(self.pays_autorises) if self.pays_autorises else []
        except:
            return []
    
    def set_pays_autorises(self, pays_list):
        self.pays_autorises = json.dumps(pays_list)

# ============================================
# 4. SÉCURITÉ & AUTHENTIFICATION
# ============================================

class PasswordReset(Base):
    __tablename__ = "password_resets"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), index=True, nullable=False)
    code = Column(String(6), nullable=False)
    user_type = Column(String(20), nullable=False)
    user_id = Column(Integer, nullable=False)
    expires_at = Column(DateTime, nullable=False)
    used = Column(Boolean, default=False)
    created_at = Column(DateTime, server_default=func.now())
    
    def is_expired(self):
        return datetime.now() > self.expires_at
    
    def is_valid(self):
        return not self.used and not self.is_expired()


class TwoFactorCode(Base):
    __tablename__ = "two_factor_codes"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), index=True, nullable=False)
    code = Column(String(6), nullable=False)
    user_type = Column(String(20), nullable=False)
    expires_at = Column(DateTime, nullable=False)
    used = Column(Boolean, default=False)  # ✅ AJOUTEZ CETTE LIGNE !
    created_at = Column(DateTime, server_default=func.now())
    
    def is_expired(self):
        return datetime.now() > self.expires_at
    
    def is_valid(self):
        return not self.used and not self.is_expired()

class RefreshToken(Base):
    __tablename__ = "refresh_tokens"
    
    id = Column(Integer, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"), nullable=False)
    token = Column(String(255), unique=True, nullable=False, index=True)
    expires_at = Column(DateTime, nullable=False)
    revoked = Column(Boolean, default=False)
    created_at = Column(DateTime, server_default=func.now())
    
    compte = relationship("Compte", back_populates="refresh_tokens")


class Session(Base):
    __tablename__ = "sessions"
    
    id = Column(Integer, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"))
    token_jwt = Column(Text)
    expire_at = Column(DateTime)
    ip = Column(String(50))
    navigateur = Column(String(255))
    created_at = Column(DateTime, server_default=func.now())


# ============================================
# 5. RÔLES & PERMISSIONS
# ============================================

class Role(Base):
    __tablename__ = "roles"
    
    id = Column(Integer, primary_key=True, index=True)
    nom = Column(String(100), nullable=False, unique=True)
    description = Column(String(255))
    created_at = Column(DateTime, server_default=func.now())


# ============================================
# 6. SOURCES & EXTRACTIONS
# ============================================

class Source(Base):
    __tablename__ = "sources"
    
    id = Column(Integer, primary_key=True, index=True)
    nom = Column(String(200), nullable=False)
    type = Column(String(50), nullable=False)
    base_url = Column(Text)
    config = Column(Text, default="{}")
    actif = Column(Boolean, default=True)
    created_by = Column(Integer)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    taches = relationship("TacheExtraction", back_populates="source")
    extractions_brutes = relationship("ExtractionBrute", back_populates="source")
    extractions_nettoyees = relationship("ExtractionNettoyee", back_populates="source")
    
    def get_config(self):
        try:
            return json.loads(self.config) if self.config else {}
        except:
            return {}
    
    def set_config(self, config_dict):
        self.config = json.dumps(config_dict)


class TacheExtraction(Base):
    __tablename__ = "taches_extraction"
    
    id = Column(Integer, primary_key=True, index=True)
    source_id = Column(Integer, ForeignKey("sources.id", ondelete="CASCADE"))
    nom = Column(String(200), nullable=False)
    status = Column(String(50), default="en_attente")
    params = Column(Text, default="{}")
    planification = Column(String(100))
    debut = Column(DateTime)
    fin = Column(DateTime)
    tentatives = Column(Integer, default=0)
    derniere_erreur = Column(Text)
    created_by = Column(Integer)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    source = relationship("Source", back_populates="taches")
    extractions_brutes = relationship("ExtractionBrute", back_populates="tache")
    extractions_nettoyees = relationship("ExtractionNettoyee", back_populates="tache")
    historiques = relationship("HistoriqueScheduler", back_populates="tache")
    regles_nettoyage = relationship("RegleNettoyage", back_populates="tache")
    exportations = relationship("Exportation", back_populates="tache")
    
    def get_params(self):
        try:
            return json.loads(self.params) if self.params else {}
        except:
            return {}
    
    def set_params(self, params_dict):
        self.params = json.dumps(params_dict)


class ExtractionBrute(Base):
    __tablename__ = "extractions_brutes"
    
    id = Column(BigInteger, primary_key=True, index=True)
    tache_id = Column(Integer, ForeignKey("taches_extraction.id", ondelete="CASCADE"))
    source_id = Column(Integer, ForeignKey("sources.id", ondelete="SET NULL"))
    date_extraction = Column(DateTime, server_default=func.now())
    donnees_brutes = Column(Text, nullable=False)
    infos_techniques = Column(Text, default="{}")
    
    tache = relationship("TacheExtraction", back_populates="extractions_brutes")
    source = relationship("Source", back_populates="extractions_brutes")
    extractions_nettoyees = relationship("ExtractionNettoyee", back_populates="extraction_brute")
    
    def get_donnees_brutes(self):
        try:
            return json.loads(self.donnees_brutes) if self.donnees_brutes else {}
        except:
            return {}
    
    def set_donnees_brutes(self, data_dict):
        self.donnees_brutes = json.dumps(data_dict)
    
    def get_infos_techniques(self):
        try:
            return json.loads(self.infos_techniques) if self.infos_techniques else {}
        except:
            return {}
    
    def set_infos_techniques(self, info_dict):
        self.infos_techniques = json.dumps(info_dict)


class ExtractionNettoyee(Base):
    __tablename__ = "extractions_nettoyees"
    
    id = Column(BigInteger, primary_key=True, index=True)
    tache_id = Column(Integer, ForeignKey("taches_extraction.id", ondelete="CASCADE"))
    source_id = Column(Integer, ForeignKey("sources.id", ondelete="SET NULL"))
    extraction_brute_id = Column(BigInteger, ForeignKey("extractions_brutes.id", ondelete="CASCADE"))
    date_nettoyage = Column(DateTime, server_default=func.now())
    donnees = Column(Text, nullable=False)
    checksum = Column(String(64))
    version = Column(Integer, default=1)
    
    tache = relationship("TacheExtraction", back_populates="extractions_nettoyees")
    source = relationship("Source", back_populates="extractions_nettoyees")
    extraction_brute = relationship("ExtractionBrute", back_populates="extractions_nettoyees")
    exportations = relationship("Exportation", back_populates="extraction_nettoyee")
    
    def get_donnees(self):
        try:
            return json.loads(self.donnees) if self.donnees else {}
        except:
            return {}
    
    def set_donnees(self, data_dict):
        self.donnees = json.dumps(data_dict)


class RegleNettoyage(Base):
    __tablename__ = "regles_nettoyage"
    
    id = Column(Integer, primary_key=True, index=True)
    tache_id = Column(Integer, ForeignKey("taches_extraction.id", ondelete="CASCADE"))
    champ = Column(String(100))
    type_regle = Column(String(50))
    pattern = Column(Text)
    created_at = Column(DateTime, server_default=func.now())
    
    tache = relationship("TacheExtraction", back_populates="regles_nettoyage")


# ============================================
# 7. EXPORTS & FICHIERS
# ============================================

class Exportation(Base):
    __tablename__ = "exportations"
    
    id = Column(Integer, primary_key=True, index=True)
    tache_id = Column(Integer, ForeignKey("taches_extraction.id", ondelete="CASCADE"))
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"))
    extraction_nettoyee_id = Column(BigInteger, ForeignKey("extractions_nettoyees.id", ondelete="CASCADE"))
    format = Column(String(20))
    params = Column(Text, default="{}")
    status = Column(String(50), default="en_attente")
    chemin_fichier = Column(Text)
    created_at = Column(DateTime, server_default=func.now())
    fin = Column(DateTime)
    
    tache = relationship("TacheExtraction", back_populates="exportations")
    extraction_nettoyee = relationship("ExtractionNettoyee", back_populates="exportations")
    
    def get_params(self):
        try:
            return json.loads(self.params) if self.params else {}
        except:
            return {}
    
    def set_params(self, params_dict):
        self.params = json.dumps(params_dict)


class Fichier(Base):
    __tablename__ = "fichiers"
    
    id = Column(Integer, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"))
    type = Column(String(50))
    chemin = Column(String(500))
    taille = Column(Integer)
    created_at = Column(DateTime, server_default=func.now())


# ============================================
# 8. RAPPORTS
# ============================================

class Rapport(Base):
    __tablename__ = "rapports"
    
    id = Column(Integer, primary_key=True, index=True)
    titre = Column(String(255), nullable=False)
    type = Column(String(50))
    secteur = Column(String(100))
    pays = Column(Text, default="[]")
    contenu = Column(Text)
    fichier_url = Column(String(255))
    auteur_id = Column(Integer)
    public = Column(Boolean, default=False)
    acces_requis = Column(String(50))
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    def get_pays(self):
        try:
            return json.loads(self.pays) if self.pays else []
        except:
            return []
    
    def set_pays(self, pays_list):
        self.pays = json.dumps(pays_list)


# ============================================
# 9. API & LOGS
# ============================================

class APIKey(Base):
    __tablename__ = "apikeys"
    
    id = Column(Integer, primary_key=True, index=True)
    developpeur_id = Column(Integer, ForeignKey("utilisateurs_developpeur.id", ondelete="CASCADE"))
    nom = Column(String(100))
    key_hash = Column(String(255), unique=True)
    actif = Column(Boolean, default=True)
    created_at = Column(DateTime, server_default=func.now())
    
    developpeur = relationship("UtilisateurDeveloppeur", back_populates="api_keys")


class LogAPI(Base):
    __tablename__ = "logs_api"
    
    id = Column(Integer, primary_key=True, index=True)
    developpeur_id = Column(Integer, ForeignKey("utilisateurs_developpeur.id", ondelete="CASCADE"))
    api_key = Column(String(64))
    endpoint = Column(String(255))
    methode = Column(String(10))
    status_code = Column(Integer)
    temps_reponse = Column(Integer)
    ip_address = Column(String(50))
    user_agent = Column(Text)
    created_at = Column(DateTime, server_default=func.now())
    
    developpeur = relationship("UtilisateurDeveloppeur", back_populates="logs_api")


class JournalAudit(Base):
    __tablename__ = "journaux_audit"
    
    id = Column(BigInteger, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"))
    action = Column(String(100))
    objet = Column(String(100))
    objet_id = Column(String(50))
    details = Column(Text, default="{}")
    created_at = Column(DateTime, server_default=func.now())
    
    def get_details(self):
        try:
            return json.loads(self.details) if self.details else {}
        except:
            return {}
    
    def set_details(self, details_dict):
        self.details = json.dumps(details_dict)


class JournalSysteme(Base):
    __tablename__ = "journaux_systeme"
    
    id = Column(BigInteger, primary_key=True, index=True)
    niveau = Column(String(20))
    message = Column(Text)
    details = Column(Text, default="{}")
    created_at = Column(DateTime, server_default=func.now())
    
    def get_details(self):
        try:
            return json.loads(self.details) if self.details else {}
        except:
            return {}
    
    def set_details(self, details_dict):
        self.details = json.dumps(details_dict)


# ============================================
# 10. NOTIFICATIONS & SCHEDULER
# ============================================

class Notification(Base):
    __tablename__ = "notifications"
    
    id = Column(Integer, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"))
    type = Column(String(50))
    message = Column(String(500))
    lu = Column(Boolean, default=False)
    created_at = Column(DateTime, server_default=func.now())


class HistoriqueScheduler(Base):
    __tablename__ = "historiques_scheduler"
    
    id = Column(Integer, primary_key=True, index=True)
    tache_id = Column(Integer, ForeignKey("taches_extraction.id", ondelete="CASCADE"))
    execution_at = Column(DateTime)
    status = Column(String(50))
    message = Column(Text)
    
    tache = relationship("TacheExtraction", back_populates="historiques")


# ============================================
# 11. CONFIGURATIONS & PROXIES
# ============================================

class ConfigurationSysteme(Base):
    __tablename__ = "configurations_systeme"
    
    id = Column(Integer, primary_key=True, index=True)
    cle = Column(String(100), unique=True)
    valeur = Column(Text)
    description = Column(String(255))
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())


class Proxy(Base):
    __tablename__ = "proxies"
    
    id = Column(Integer, primary_key=True, index=True)
    adresse = Column(String(255))
    port = Column(Integer)
    username = Column(String(100))
    password = Column(String(255))
    actif = Column(Boolean, default=True)
    created_at = Column(DateTime, server_default=func.now())


# ============================================
# 12. ABONNEMENTS
# ============================================

class Abonnement(Base):
    __tablename__ = "abonnements"
    
    id = Column(Integer, primary_key=True, index=True)
    compte_id = Column(Integer, ForeignKey("comptes.id", ondelete="CASCADE"))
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
    
    compte = relationship("Compte", back_populates="abonnements")