# backend/app/services/email_service.py

import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from dotenv import load_dotenv

load_dotenv()

class EmailService:
    def __init__(self):
        self.smtp_host = os.getenv("SMTP_HOST", "smtp.gmail.com")
        self.smtp_port = int(os.getenv("SMTP_PORT", "587"))
        self.smtp_user = os.getenv("SMTP_USER")
        self.smtp_password = os.getenv("SMTP_PASSWORD")
        self.from_email = os.getenv("FROM_EMAIL", self.smtp_user)
        self.from_name = os.getenv("FROM_NAME", "ISD EXTRA AFRICA")
    
    def send_2fa_email(self, to_email: str, code: str, user_name: str = ""):
        """Envoie le code 2FA par email"""
        
        subject = "🔐 Votre code de vérification ISD EXTRA AFRICA"
        
        html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                .header {{
                    background: linear-gradient(135deg, #172243 0%, #1a2951 100%);
                    color: white;
                    padding: 30px;
                    text-align: center;
                    border-radius: 10px 10px 0 0;
                }}
                .content {{ background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }}
                .code-box {{
                    background: white;
                    border: 2px dashed #fb9c08;
                    padding: 20px;
                    text-align: center;
                    font-size: 32px;
                    font-weight: bold;
                    color: #172243;
                    letter-spacing: 8px;
                    margin: 20px 0;
                    border-radius: 8px;
                }}
                .warning {{
                    background: #fff3cd;
                    border-left: 4px solid #fb9c08;
                    padding: 15px;
                    margin-top: 20px;
                    border-radius: 4px;
                }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🔐 Vérification en deux étapes</h1>
                    <p>ISD EXTRA AFRICA</p>
                </div>
                <div class="content">
                    <p>Bonjour{' ' + user_name if user_name else ''},</p>
                    <p>Voici votre code de vérification :</p>
                    <div class="code-box">{code}</div>
                    <p style="text-align: center; color: #666;">
                        Ce code est valide pendant <strong>10 minutes</strong>
                    </p>
                    <div class="warning">
                        <strong>⚠️ Important :</strong>
                        <ul>
                            <li>Ne partagez jamais ce code</li>
                            <li>Notre équipe ne vous demandera jamais ce code</li>
                        </ul>
                    </div>
                </div>
            </div>
        </body>
        </html>
        """
        
        # Affichage console pour debug
        print("\n" + "="*60)
        print(f"🔐 CODE 2FA - DOUBLE AUTHENTIFICATION")
        print("="*60)
        print(f"À      : {to_email}")
        if user_name:
            print(f"Nom    : {user_name}")
        print(f"CODE   : {code}")
        print(f"Expire : 10 minutes")
        print("="*60 + "\n")
        
        try:
            msg = MIMEMultipart('alternative')
            msg['From'] = f"{self.from_name} <{self.from_email}>"
            msg['To'] = to_email
            msg['Subject'] = subject
            
            html_part = MIMEText(html_content, 'html')
            msg.attach(html_part)
            
            with smtplib.SMTP(self.smtp_host, self.smtp_port) as server:
                server.starttls()
                server.login(self.smtp_user, self.smtp_password)
                server.send_message(msg)
            
            print(f"✅ Email 2FA envoyé avec succès à {to_email}\n")
            return True
            
        except Exception as e:
            print(f"❌ Erreur envoi email: {e}\n")
            import traceback
            traceback.print_exc()
            return False
    
    def send_reset_password_email(self, to_email: str, code: str, user_name: str = ""):
        """Envoie le code de réinitialisation de mot de passe"""
        
        subject = "🔐 Réinitialisation de votre mot de passe - ISD EXTRA AFRICA"
        
        html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                .header {{
                    background: linear-gradient(135deg, #172243 0%, #1a2951 100%);
                    color: white;
                    padding: 30px;
                    text-align: center;
                    border-radius: 10px 10px 0 0;
                }}
                .content {{ background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }}
                .code-box {{
                    background: white;
                    border: 2px dashed #dc2626;
                    padding: 20px;
                    text-align: center;
                    font-size: 32px;
                    font-weight: bold;
                    color: #172243;
                    letter-spacing: 8px;
                    margin: 20px 0;
                    border-radius: 8px;
                }}
                .warning {{
                    background: #fee2e2;
                    border-left: 4px solid #dc2626;
                    padding: 15px;
                    margin-top: 20px;
                    border-radius: 4px;
                }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🔐 Réinitialisation de mot de passe</h1>
                    <p>ISD EXTRA AFRICA</p>
                </div>
                <div class="content">
                    <p>Bonjour{' ' + user_name if user_name else ''},</p>
                    <p>Vous avez demandé à réinitialiser votre mot de passe.</p>
                    <p>Voici votre code de vérification :</p>
                    <div class="code-box">{code}</div>
                    <p style="text-align: center; color: #666;">
                        Ce code est valide pendant <strong>15 minutes</strong>
                    </p>
                    <div class="warning">
                        <strong>⚠️ Important :</strong>
                        <ul>
                            <li>Si vous n'avez pas demandé cette réinitialisation, ignorez cet email</li>
                            <li>Ne partagez jamais ce code avec personne</li>
                            <li>Notre équipe ne vous demandera jamais ce code</li>
                        </ul>
                    </div>
                </div>
            </div>
        </body>
        </html>
        """
        
        try:
            msg = MIMEMultipart('alternative')
            msg['From'] = f"{self.from_name} <{self.from_email}>"
            msg['To'] = to_email
            msg['Subject'] = subject
            
            html_part = MIMEText(html_content, 'html')
            msg.attach(html_part)
            
            with smtplib.SMTP(self.smtp_host, self.smtp_port) as server:
                server.starttls()
                server.login(self.smtp_user, self.smtp_password)
                server.send_message(msg)
            
            print(f"✅ Code réinitialisation envoyé à {to_email}")
            return True
            
        except Exception as e:
            print(f"❌ Erreur envoi email: {e}")
            import traceback
            traceback.print_exc()
            return False


# ============================================
# INSTANCE GLOBALE
# ============================================
email_service = EmailService()

# ============================================
# FONCTIONS HELPER (APPELÉES PAR auth.py)
# ============================================
def send_2fa_email(to_email: str, code: str, user_name: str = ""):
    """Wrapper pour la méthode de classe"""
    return email_service.send_2fa_email(to_email, code, user_name)


def send_reset_code_email(to_email: str, code: str, user_name: str = ""):
    """Wrapper pour la méthode de classe"""
    return email_service.send_reset_password_email(to_email, code, user_name)