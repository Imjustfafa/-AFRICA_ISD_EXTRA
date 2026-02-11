from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import UtilisateurGouvernement, Admin
from app.auth_utils import get_current_admin # Votre dépendance de sécurité

router = APIRouter(prefix="/admin/validation", tags=["Admin - Validation"])

@router.post("/gouvernement/{user_id}/valider")
def valider_compte_gouvernement(
    user_id: int, 
    db: Session = Depends(get_db),
    current_admin: Admin = Depends(get_current_admin)
):
    """Permet à un administrateur de valider un compte gouvernemental"""
    
    user_gov = db.query(UtilisateurGouvernement).filter(UtilisateurGouvernement.id == user_id).first()
    
    if not user_gov:
        raise HTTPException(status_code=404, detail="Utilisateur non trouvé")
    
    # Mise à jour du statut
    user_gov.statut_validation = "valide"
    user_gov.validateur_admin = current_admin.id  # On trace qui a validé
    
    db.commit()
    
    return {"message": f"Le compte de {user_gov.nom_responsable} a été validé avec succès."}