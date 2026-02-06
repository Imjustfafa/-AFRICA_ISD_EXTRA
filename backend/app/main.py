"""
Point d'entrée principal de l'application FastAPI - ISD AFRIK EXTRA
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from fastapi import FastAPI
from app.admin.admin_routes import router as admin_router

app = FastAPI()

# Inclure les routes admin
app.include_router(admin_router)


# Importer vos modèles pour créer les tables
from app.models import (
    Compte,
    UtilisateurLambda,
    UtilisateurEntreprise,
    UtilisateurGouvernement,
    UtilisateurDeveloppeur,
    UtilisateurAnalyste,
    Admin,
    Source,
    TacheExtraction,
    DonneeExtraite,
    Rapport,
    LogAPI,
    Abonnement,
)


# Importer les routers

from app.auth import router as auth_router
# Créer l'application FastAPI
app = FastAPI(
    title="ISD AFRIK EXTRA - Data Platform API",
    description="API pour la plateforme de données ISD AFRIK avec authentification multi-utilisateurs",
    version="2.0.0"
)

# Configuration CORS pour permettre les requêtes depuis le frontend React
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # React dev server
        "http://localhost:5173",  # Vite dev server
        "http://localhost:8080",  # Autre port possible
        # Ajoutez vos domaines de production ici
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Créer les tables au démarrage (si elles n'existent pas)
# Note: En production, utilisez Alembic pour les migrations
Base.metadata.create_all(bind=engine)

# Inclure les routers
app.include_router(auth_router)

# Route de santé
@app.get("/")
def root():
    return {
        "message": "Bienvenue sur l'API ISD AFRIK EXTRA",
        "version": "2.0.0",
        "status": "online"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}


# Point d'entrée pour lancer le serveur
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True  # Auto-reload en développement
    )