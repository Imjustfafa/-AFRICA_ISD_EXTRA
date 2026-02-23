# backend/app/routes/two_factor.py

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime

from app.database import get_db
from app.models import TwoFactorCode
from app.schema import TwoFactorVerify, TwoFactorResponse
from app.auth_utils import create_access_token

router = APIRouter(prefix="/auth/2fa", tags=["Two Factor Authentication"])

@router.post("/verify-code", response_model=TwoFactorResponse)
def verify_2fa_code(request: TwoFactorVerify, db: Session = Depends(get_db)):
    """
    Vérifie le code 2FA et retourne le token d'accès
    """
    
    print(f"🔍 Vérification du code pour {request.email}")
    
    # Récupérer le code le plus récent non vérifié
    two_factor = db.query(TwoFactorCode).filter(
        TwoFactorCode.email == request.email,
        TwoFactorCode.code == request.code,
        TwoFactorCode.verified == False
    ).order_by(TwoFactorCode.created_at.desc()).first()
    
    if not two_factor:
        print(f"❌ Code invalide ou déjà utilisé")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Code invalide ou expiré"
        )
    
    # Vérifier l'expiration
    if two_factor.is_expired():
        print(f"❌ Code expiré")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Code expiré. Demandez un nouveau code."
        )
    
    print(f"✅ Code valide!")
    
    # Marquer comme vérifié
    two_factor.verified = True
    db.commit()
    
    # Créer le token d'accès
    access_token = create_access_token(
        data={
            "sub": str(two_factor.user_id),
            "email": two_factor.email,
            "type": two_factor.user_type
        }
    )
    
    print(f"🎉 Token créé pour {request.email}")
    
    return TwoFactorResponse(
        success=True,
        message="Authentification réussie",
        access_token=access_token,
        user_type=two_factor.user_type,
        user_id=two_factor.user_id
    )

@router.post("/resend-code")
def resend_2fa_code(email: str, db: Session = Depends(get_db)):
    """Renvoie un nouveau code 2FA"""
    
    from app.auth import generate_code, get_user_by_email
    from app.services.email_service import email_service
    from datetime import timedelta
    
    print(f"📧 Renvoi du code pour {email}")
    
    # Vérifier que l'utilisateur existe
    compte, user_type, compte_id = get_user_by_email(email, db)
    
    if not compte:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Utilisateur non trouvé"
        )
    
    # Invalider les anciens codes
    db.query(TwoFactorCode).filter(
        TwoFactorCode.email == email,
        TwoFactorCode.verified == False
    ).delete()
    
    # Générer nouveau code
    code = generate_code()
    expires_at = datetime.now() + timedelta(minutes=10)
    
    two_factor_code = TwoFactorCode(
        email=email,
        code=code,
        expires_at=expires_at,
        user_type=user_type,
        user_id=compte_id
    )
    
    db.add(two_factor_code)
    db.commit()
    
    # Envoyer par email
    email_service.send_2fa_email(email, code, "")
    
    print(f"✅ Nouveau code envoyé: {code}")
    
    return {
        "success": True,
        "message": "Un nouveau code a été envoyé"
    }