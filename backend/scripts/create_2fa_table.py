# backend/scripts/create_2fa_table.py
import sys
from pathlib import Path
sys.path.append(str(Path(__file__).parent.parent))

from sqlalchemy import text
from app.database import SessionLocal

def create_2fa_table():
    print("="*60)
    print("🔧 CRÉATION DE LA TABLE two_factor_codes")
    print("="*60)
    
    db = SessionLocal()
    
    try:
        # Supprimer la table si elle existe
        db.execute(text("DROP TABLE IF EXISTS two_factor_codes CASCADE;"))
        
        # Créer la table avec TOUTES les colonnes
        db.execute(text("""
            CREATE TABLE two_factor_codes (
                id SERIAL PRIMARY KEY,
                email VARCHAR(255) NOT NULL,
                code VARCHAR(6) NOT NULL,
                created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
                expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
                verified BOOLEAN DEFAULT FALSE,
                user_type VARCHAR(50) NOT NULL,
                user_id INTEGER NOT NULL
            );
        """))
        
        # Créer les index
        db.execute(text("CREATE INDEX idx_2fa_email ON two_factor_codes(email);"))
        db.execute(text("CREATE INDEX idx_2fa_code ON two_factor_codes(code);"))
        db.execute(text("CREATE INDEX idx_2fa_verified ON two_factor_codes(verified);"))
        
        db.commit()
        
        print("\n✅ Table two_factor_codes créée avec succès!")
        
        # Vérifier la structure
        result = db.execute(text("""
            SELECT column_name, data_type, is_nullable
            FROM information_schema.columns 
            WHERE table_name = 'two_factor_codes'
            ORDER BY ordinal_position;
        """))
        
        print("\n📋 Structure de la table:")
        for row in result:
            print(f"   - {row[0]}: {row[1]} (nullable: {row[2]})")
        
        print("\n" + "="*60)
        print("🎉 TERMINÉ!")
        print("="*60)
        
    except Exception as e:
        print(f"\n❌ ERREUR: {e}")
        import traceback
        traceback.print_exc()
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    create_2fa_table()