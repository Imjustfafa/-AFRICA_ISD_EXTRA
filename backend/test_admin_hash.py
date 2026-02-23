# backend/test_admin_hash.py

import sys
from pathlib import Path
sys.path.append(str(Path(__file__).parent))

from app.database import SessionLocal
from app.models import Admin
from app.auth_utils import verify_password

def test_admin_hash():
    print("="*60)
    print("🔍 TEST DES HASHS ADMIN")
    print("="*60)
    
    db = SessionLocal()
    
    # Liste des admins à tester
    test_admins = [
        ("admin.analytics@isdafrik.com", "Analytics2026@"),
        ("admin.api@isdafrik.com", "API2026@"),
        ("admin.extraction@isdafrik.com", "Extraction2026@"),
        ("admin.cleaning@isdafrik.com", "Cleaning2026@"),
        ("admin.rapports@isdafrik.com", "Rapports2026@"),
    ]
    
    try:
        for email, password in test_admins:
            print(f"\n📧 {email}")
            
            admin = db.query(Admin).filter(Admin.email == email).first()
            
            if not admin:
                print(f"   ❌ Admin non trouvé en base")
                continue
            
            print(f"   ID: {admin.id}")
            print(f"   Actif: {admin.actif}")
            print(f"   Hash: {admin.mot_de_passe_hash[:30]}...")
            
            # Tester le mot de passe
            is_valid = verify_password(password, admin.mot_de_passe_hash)
            
            if is_valid:
                print(f"   ✅ Mot de passe VALIDE")
            else:
                print(f"   ❌ Mot de passe INVALIDE")
        
    except Exception as e:
        print(f"\n❌ ERREUR: {e}")
        import traceback
        traceback.print_exc()
    finally:
        db.close()

if __name__ == "__main__":
    test_admin_hash()