# backend/test_email.py

from app.services.email_service import email_service

def test_email():
    print("📧 Test d'envoi d'email...")
    
    result = email_service.send_2fa_email(
        to_email="votre-email-perso@gmail.com",
        code="123456",
        user_name="Test User"
    )
    
    if result:
        print("✅ Email envoyé avec succès!")
    else:
        print("❌ Échec de l'envoi")

if __name__ == "__main__":
    test_email()