# backend/test_final_2fa.py
import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv
from datetime import datetime

load_dotenv()

def send_test_2fa():
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_password = os.getenv("SMTP_PASSWORD")
    from_email = os.getenv("FROM_EMAIL")
    from_name = os.getenv("FROM_NAME")
    
    # Email de test
    to_email = "samafarida350@gmail.com"
    test_code = "999888"
    timestamp = datetime.now().strftime("%H:%M:%S")
    
    print("="*70)
    print(f"📧 TEST D'ENVOI 2FA - {timestamp}")
    print("="*70)
    print(f"De      : {from_email} ({from_name})")
    print(f"À       : {to_email}")
    print(f"Code    : {test_code}")
    print(f"Serveur : {smtp_host}:{smtp_port}")
    print("="*70)
    
    # Créer le message
    message = MIMEMultipart()
    message["From"] = f"{from_name} <{from_email}>"
    message["To"] = to_email
    message["Subject"] = f"🔐 Code 2FA - Test {timestamp}"
    
    # Corps de l'email (HTML pour meilleure visibilité)
    html_body = f"""
    <html>
        <body style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
            <div style="background-color: white; padding: 30px; border-radius: 10px; max-width: 600px; margin: 0 auto;">
                <h1 style="color: #172243; text-align: center;">🔐 Code de Vérification 2FA</h1>
                <hr style="border: 1px solid #fb9c08; margin: 20px 0;">
                
                <p style="font-size: 16px; color: #333;">Bonjour,</p>
                
                <p style="font-size: 16px; color: #333;">
                    Voici votre code de vérification pour <strong>ISD EXTRA AFRICA</strong> :
                </p>
                
                <div style="background-color: #172243; padding: 20px; border-radius: 8px; text-align: center; margin: 30px 0;">
                    <span style="font-size: 36px; font-weight: bold; color: #fb9c08; letter-spacing: 8px;">
                        {test_code}
                    </span>
                </div>
                
                <p style="font-size: 14px; color: #666;">
                    ⏰ Ce code expire dans <strong>10 minutes</strong>.
                </p>
                
                <p style="font-size: 14px; color: #666;">
                    🕒 Heure d'envoi : {timestamp}
                </p>
                
                <hr style="border: 1px solid #eee; margin: 30px 0;">
                
                <p style="font-size: 12px; color: #999; text-align: center;">
                    Ceci est un email de test automatique.<br>
                    Si vous n'avez pas demandé ce code, ignorez cet email.
                </p>
            </div>
        </body>
    </html>
    """
    
    message.attach(MIMEText(html_body, "html"))
    
    try:
        print("\n🔄 Connexion au serveur SMTP...")
        server = smtplib.SMTP(smtp_host, smtp_port)
        server.starttls()
        
        print("🔐 Authentification...")
        server.login(smtp_user, smtp_password)
        
        print(f"📨 Envoi de l'email à {to_email}...")
        server.send_message(message)
        server.quit()
        
        print("\n" + "="*70)
        print("✅ EMAIL ENVOYÉ AVEC SUCCÈS !")
        print("="*70)
        print(f"\n📬 VÉRIFIEZ MAINTENANT :")
        print(f"   1. Boîte de réception de : {to_email}")
        print(f"   2. Onglet Promotions")
        print(f"   3. Onglet Spam ⚠️")
        print(f"   4. Cherchez l'objet : '🔐 Code 2FA - Test {timestamp}'")
        print("="*70)
        
        return True
        
    except Exception as e:
        print("\n" + "="*70)
        print("❌ ERREUR LORS DE L'ENVOI")
        print("="*70)
        print(f"Erreur: {e}")
        print("\n💡 Vérifiez:")
        print("   - Connexion internet")
        print("   - Mot de passe d'application Gmail valide")
        print("   - Validation en 2 étapes activée sur Gmail")
        return False

if __name__ == "__main__":
    send_test_2fa()
    
    print("\n" + "="*70)
    print("⏳ Attendez 30 secondes et vérifiez votre email...")
    print("="*70)