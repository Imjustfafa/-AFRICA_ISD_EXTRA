# app/utils/email.py
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from typing import Optional
import os
from dotenv import load_dotenv

load_dotenv()

# Configuration SMTP
SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER")  # Votre email
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")  # Mot de passe d'application
FROM_EMAIL = os.getenv("FROM_EMAIL", SMTP_USER)
FROM_NAME = os.getenv("FROM_NAME", "Africa ISD EXTRA")


def send_email(
    to_email: str,
    subject: str,
    html_content: str,
    text_content: Optional[str] = None
) -> bool:
    """
    Envoie un email
    """
    try:
        # Créer le message
        message = MIMEMultipart("alternative")
        message["Subject"] = subject
        message["From"] = f"{FROM_NAME} <{FROM_EMAIL}>"
        message["To"] = to_email

        # Ajouter le contenu texte (fallback)
        if text_content:
            part1 = MIMEText(text_content, "plain", "utf-8")
            message.attach(part1)

        # Ajouter le contenu HTML
        part2 = MIMEText(html_content, "html", "utf-8")
        message.attach(part2)

        # Se connecter au serveur SMTP
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
            server.starttls()  # Sécuriser la connexion
            server.login(SMTP_USER, SMTP_PASSWORD)
            server.send_message(message)

        print(f"✅ Email envoyé à {to_email}")
        return True

    except Exception as e:
        print(f"❌ Erreur envoi email à {to_email}: {str(e)}")
        return False


def send_welcome_email(
    email: str,
    nom: str,
    prenom: Optional[str],
    user_type: str
) -> bool:
    """
    Envoie un email de bienvenue après inscription
    """
    # Déterminer le type d'utilisateur en français
    type_labels = {
        "lambda": "Utilisateur",
        "entreprise": "Entreprise",
        "gouvernement": "Institution Gouvernementale",
        "developpeur": "Développeur",
        "analyste": "Analyste"
    }
    
    user_type_label = type_labels.get(user_type, "Utilisateur")
    full_name = f"{prenom} {nom}" if prenom else nom

    subject = f"Bienvenue sur Africa ISD EXTRA, {full_name} !"

    # Contenu HTML
    html_content = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <style>
            body {{
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
            }}
            .container {{
                background: linear-gradient(135deg, #172243 0%, #1a2951 100%);
                padding: 40px;
                border-radius: 20px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            }}
            .content {{
                background: white;
                padding: 40px;
                border-radius: 15px;
            }}
            .header {{
                text-align: center;
                margin-bottom: 30px;
            }}
            .logo {{
                width: 80px;
                height: 80px;
                background: linear-gradient(135deg, #fb9c08, #fd8c00);
                border-radius: 15px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 20px;
                font-size: 40px;
            }}
            h1 {{
                color: #172243;
                margin: 0;
                font-size: 28px;
            }}
            .user-type {{
                background: linear-gradient(135deg, #fb9c08, #fd8c00);
                color: white;
                padding: 8px 20px;
                border-radius: 25px;
                display: inline-block;
                font-weight: 600;
                margin: 15px 0;
            }}
            .message {{
                color: #374151;
                font-size: 16px;
                margin: 20px 0;
            }}
            .features {{
                background: #f3f4f6;
                padding: 20px;
                border-radius: 10px;
                margin: 25px 0;
            }}
            .feature-item {{
                margin: 12px 0;
                padding-left: 25px;
                position: relative;
            }}
            .feature-item:before {{
                content: "✓";
                position: absolute;
                left: 0;
                color: #fb9c08;
                font-weight: bold;
                font-size: 18px;
            }}
            .cta-button {{
                display: inline-block;
                background: linear-gradient(135deg, #fb9c08, #fd8c00);
                color: white;
                padding: 15px 40px;
                border-radius: 10px;
                text-decoration: none;
                font-weight: 600;
                margin: 20px 0;
                text-align: center;
            }}
            .footer {{
                text-align: center;
                margin-top: 30px;
                padding-top: 20px;
                border-top: 1px solid #e5e7eb;
                color: #6b7280;
                font-size: 14px;
            }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="content">
                <div class="header">
                    <div class="logo">📊</div>
                    <h1>Bienvenue sur Africa ISD EXTRA !</h1>
                    <div class="user-type">{user_type_label}</div>
                </div>

                <div class="message">
                    <p>Bonjour <strong>{full_name}</strong>,</p>
                    
                    <p>Nous sommes ravis de vous accueillir sur <strong>Africa ISD EXTRA</strong>, 
                    la plateforme de référence pour l'analyse des données économiques en Afrique de l'Ouest.</p>
                    
                    <p>Votre compte <strong>{user_type_label}</strong> a été créé avec succès !</p>
                </div>

                <div class="features">
                    <h3 style="color: #172243; margin-top: 0;">Ce que vous pouvez faire maintenant :</h3>
                    <div class="feature-item">Accéder aux données économiques en temps réel</div>
                    <div class="feature-item">Créer des analyses et rapports personnalisés</div>
                    <div class="feature-item">Visualiser les tendances macroéconomiques</div>
                    <div class="feature-item">Collaborer avec d'autres analystes</div>
                    {"<div class='feature-item'>Utiliser notre API pour intégrer les données</div>" if user_type == "developpeur" else ""}
                </div>

                <div style="text-align: center;">
                    <a href="http://localhost:5173/login" class="cta-button">
                        Se connecter maintenant
                    </a>
                </div>

                <div class="message">
                    <p><strong>Besoin d'aide ?</strong><br>
                    Notre équipe est à votre disposition pour toute question.</p>
                    
                    <p>Email : support@africaisd.com<br>
                    Téléphone : +229 XX XX XX XX</p>
                </div>

                <div class="footer">
                    <p>Merci de faire confiance à Africa ISD EXTRA</p>
                    <p style="font-size: 12px; color: #9ca3af;">
                        Ceci est un email automatique, merci de ne pas y répondre directement.
                    </p>
                </div>
            </div>
        </div>
    </body>
    </html>
    """

    # Contenu texte (fallback)
    text_content = f"""
    Bienvenue sur Africa ISD EXTRA !
    
    Bonjour {full_name},
    
    Nous sommes ravis de vous accueillir en tant que {user_type_label}.
    
    Votre compte a été créé avec succès !
    
    Vous pouvez maintenant vous connecter et profiter de toutes les fonctionnalités de notre plateforme.
    
    Lien de connexion : http://localhost:5173/login
    
    Besoin d'aide ? Contactez-nous à support@africaisd.com
    
    Cordialement,
    L'équipe Africa ISD EXTRA
    """

    return send_email(email, subject, html_content, text_content)