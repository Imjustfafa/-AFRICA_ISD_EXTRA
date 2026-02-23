# backend/scripts/fix_all_admins.py

import sys
from pathlib import Path
sys.path.append(str(Path(__file__).parent.parent))

from app.database import SessionLocal
from app.models import Admin
from passlib.context import CryptContext
from datetime import datetime

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

ADMINS = {
    "admin.extraction@isdafrik.com": "Extraction2026@",
    "admin.cleaning@isdafrik.com": "Cleaning2026@",
    "admin.analytics@isdafrik.com": "Analytics2026@",
    "admin.api@isdafrik.com": "API2026@",
    "admin.rapports@isdafrik.com": "Rapports2026@"
}

def fix_all_admins():
    print("="*70)
    print("🔧 RÉINITIALISATION DE TOUS LES ADMINS")
    print("="*70)
    
    db = SessionLocal()
    
    try:
        for email, password in ADMINS.items():
            print(f"\n📧 {email}")
            
            admin = db.query(Admin).filter(Admin.email == email).first()
            
            if not admin:
                print(f"   ❌ Admin non trouvé")
                continue
            
            # Générer le hash
            new_hash = pwd_context.hash(password)
            
            # Tester immédiatement
            test = pwd_context.verify(password, new_hash)
            
            if not test:
                print(f"   ❌ Le hash ne fonctionne pas!")
                continue
            
            # Mettre à jour
            admin.mot_de_passe_hash = new_hash
            admin.actif = True
            admin.updated_at = datetime.now()
            
            print(f"   ✅ Hash mis à jour")
            print(f"   🔑 MDP: {password}")
        
        # COMMIT
        db.commit()
        print("\n" + "="*70)
        print("💾 COMMIT EN BASE")
        print("="*70)
        
        # VÉRIFICATION
        print("\n" + "="*70)
        print("🔍 VÉRIFICATION")
        print("="*70)
        
        for email, password in ADMINS.items():
            admin = db.query(Admin).filter(Admin.email == email).first()
            if admin:
                test = pwd_context.verify(password, admin.mot_de_passe_hash)
                status = "✅ OK" if test else "❌ ÉCHEC"
                print(f"{status} {email}")
        
        print("\n" + "="*70)
        print("📋 IDENTIFIANTS")
        print("="*70)
        for email, password in ADMINS.items():
            module = email.split('.')[1].split('@')[0]
            print(f"\n🔹 {module.upper()}")
            print(f"   Email : {email}")
            print(f"   MDP   : {password}")
        
    except Exception as e:
        print(f"\n❌ ERREUR: {e}")
        import traceback
        traceback.print_exc()
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    fix_all_admins()