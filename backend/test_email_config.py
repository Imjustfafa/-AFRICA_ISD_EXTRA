# backend/test_email_config.py

import os
from dotenv import load_dotenv
import smtplib
from email.mime.text import MIMEText

load_dotenv()

def test_smtp_connection():
    print("="*60)
    print("🔧 TEST DE CONFIGURATION EMAIL")
    print("="*60)
    
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_password = os.getenv("SMTP_PASSWORD")
    from_email = os.getenv("FROM_EMAIL")
    
    print(f"\n📧 Configuration:")
    print(f"   Host: {smtp_host}")
    print(f"   Port: {smtp_port}")
    print(f"   User: {smtp_user}")
    print(f"   Password: {'*' * len(smtp_password) if smtp_password else 'VIDE!'}")
    print(f"   From: {from_email}")
    
    if not all([smtp_host, smtp_port, smtp_user, smtp_password, from_email]):
        print("\n❌ ERREUR: Configuration incomplète!")
        return
    
    try:
        print("\n🔄 Connexion au serveur SMTP...")
        server = smtplib.SMTP(smtp_host, smtp_port)
        server.starttls()
        
        print("🔐 Authentification...")
        server.login(smtp_user, smtp_password)
        
        print("📨 Envoi d'un email de test...")
        msg = MIMEText("Ceci est un email de test depuis ISD EXTRA AFRICA")
        msg['Subject'] = "Test Configuration Email"
        msg['From'] = from_email
        msg['To'] = smtp_user  # S'envoyer à soi-même
        
        server.send_message(msg)
        server.quit()
        
        print("\n" + "="*60)
        print("✅ SUCCÈS! Email envoyé avec succès!")
        print(f"📬 Vérifiez votre boîte mail : {smtp_user}")
        print("="*60)
        
    except Exception as e:
        print("\n" + "="*60)
        print("❌ ÉCHEC!")
        print(f"Erreur: {e}")
        print("="*60)
        
        if "Username and Password not accepted" in str(e):
            print("\n💡 Solutions:")
            print("1. Vérifiez que la validation en 2 étapes est activée")
            print("2. Générez un nouveau mot de passe d'application")
            print("3. Copiez le mot de passe SANS espaces")

if __name__ == "__main__":
    test_smtp_connection()