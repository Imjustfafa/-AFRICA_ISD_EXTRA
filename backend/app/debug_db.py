# backend/app/debug_db.py
from pathlib import Path
import importlib.util
from sqlalchemy.engine.url import make_url

p = Path(__file__).parent / "database.py"

print("=== DEBUG DATABASE CONFIG ===")

# Lecture binaire
data = p.read_bytes()
print("Lecture binaire (200 octets):", data[:200], "\n")

# Import dynamique
spec = importlib.util.spec_from_file_location("dbmod", str(p))
dbmod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dbmod)

url = getattr(dbmod, "DATABASE_URL", None)
print("DATABASE_URL repr():", repr(url), "\n")

# Encodage UTF-8
if url:
    try:
        b = url.encode("utf-8")
        print("✅ Encodage UTF-8 OK, longueur:", len(b))
    except UnicodeEncodeError as e:
        print("❌ Erreur encodage:", e)

    # Validation SQLAlchemy
    try:
        parsed = make_url(url)
        print("✅ URL SQLAlchemy valide:", parsed)
    except Exception as e:
        print("❌ URL invalide:", e)
