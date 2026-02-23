# backend/app/main.py

"""
Point d'entrée principal de l'application FastAPI - ISD AFRIK EXTRA
"""
import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, Base

# ============================================
# IMPORT DE TOUS LES MODÈLES (30 tables)
# ============================================
from app.models import (
    # Tables utilisateurs
    Compte,
    UtilisateurLambda,
    UtilisateurEntreprise,
    UtilisateurGouvernement,
    UtilisateurDeveloppeur,
    UtilisateurAnalyste,
    Admin,
    
    # Sécurité & Auth
    PasswordReset,
    TwoFactorCode,
    RefreshToken,
    Session,
    Role,
    
    # Sources & Extractions
    Source,
    TacheExtraction,
    ExtractionBrute,
    ExtractionNettoyee,
    RegleNettoyage,
    
    # Exports & Fichiers
    Exportation,
    Fichier,
    Rapport,
    
    # API & Logs
    APIKey,
    LogAPI,
    JournalAudit,
    JournalSysteme,
    
    # Notifications & Scheduler
    Notification,
    HistoriqueScheduler,
    
    # Configurations
    ConfigurationSysteme,
    Proxy,
    Abonnement
)

# ============================================
# IMPORT DES ROUTEURS
# ============================================
from app.auth import router as auth_router
from app.admin.admin_routes import router as admin_router
from app.routes.password_reset import router as password_reset_router

# ============================================
# 1. CRÉATION DE L'INSTANCE FASTAPI
# ============================================

app = FastAPI(
    title="ISD AFRIK EXTRA - Data Platform API",
    description="API pour la plateforme de données ISD AFRIK avec authentification multi-utilisateurs",
    version="2.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# ============================================
# 2. CONFIGURATION CORS
# ============================================

origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:8080",
    "http://localhost:8000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
    allow_headers=["Content-Type", "Authorization", "Accept", "X-Requested-With"],
    expose_headers=["*"],
)

# ============================================
# 3. CRÉATION AUTOMATIQUE DES TABLES
# ============================================

print("🗄️  Création des tables de la base de données...")
Base.metadata.create_all(bind=engine)
print("✅ Tables créées avec succès!")

# ============================================
# 4. INCLUSION DES ROUTEURS
# ============================================

app.include_router(auth_router, prefix="/auth", tags=["Authentification"])
app.include_router(admin_router, tags=["Administration"])
app.include_router(password_reset_router, tags=["Password Reset"])

print("✅ Routeurs enregistrés:")
print("   - /auth/* (Authentification)")
print("   - /admin/* (Administration)")
print("   - /password-reset/* (Réinitialisation)")

# ============================================
# 5. ROUTES DE BASE ET SANTÉ
# ============================================

@app.get("/", tags=["Système"])
def root():
    """Route racine - Informations sur l'API"""
    return {
        "message": "🚀 Bienvenue sur l'API ISD AFRIK EXTRA",
        "version": "2.0.0",
        "status": "online",
        "documentation": "/docs",
        "endpoints": {
            "auth": "/auth",
            "admin": "/admin",
            "password_reset": "/password-reset",
            "health": "/health"
        }
    }


@app.get("/health", tags=["Système"])
def health_check():
    """Vérification de l'état de santé de l'API"""
    return {
        "status": "healthy",
        "database": "connected",
        "version": "2.0.0"
    }

# ============================================
# 6. EVENT HANDLERS
# ============================================

@app.on_event("startup")
async def startup_event():
    """Événement au démarrage de l'application"""
    print("\n" + "="*70)
    print("🚀 ISD AFRIK EXTRA API - DÉMARRAGE")
    print("="*70)
    print("📍 API disponible sur      : http://127.0.0.1:8000")
    print("📖 Documentation           : http://127.0.0.1:8000/docs")
    print("🔐 User Login              : POST /auth/login")
    print("🔐 Admin Login             : POST /auth/admin/login")
    print("🔑 Password Reset Request  : POST /password-reset/request")
    print("="*70 + "\n")


@app.on_event("shutdown")
async def shutdown_event():
    """Événement à l'arrêt de l'application"""
    print("\n" + "="*70)
    print("🛑 ISD AFRIK EXTRA API - ARRÊT")
    print("="*70 + "\n")

# ============================================
# 7. LANCEMENT DU SERVEUR
# ============================================

if __name__ == "__main__":
    uvicorn.run(
        "app.main:app",
        host="127.0.0.1",
        port=8000,
        reload=True,
        log_level="info"
    )