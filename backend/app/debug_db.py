# backend/app/debug_db.py
import sys
from pathlib import Path

p = Path(__file__).parent / "database.py"

# 1) afficher encodage & bytes du fichier database.py
print("Lecture binaire de database.py (début, 200 octets) :")
data = p.read_bytes()
print(data[:200])
print()

# 2) importer la variable DATABASE_URL sans exécuter engine.connect tout de suite
# pour éviter que la connexion lance l'erreur
# on utilise importlib pour afficher la valeur
import importlib.util
spec = importlib.util.spec_from_file_location("dbmod", str(p))
dbmod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dbmod)

url = getattr(dbmod, "DATABASE_URL", None)
print("DATABASE_URL repr():")
print(repr(url))
print()

# 3) afficher les octets de la DATABASE_URL (si presente)
if url is not None:
    try:
        b = url.encode("utf-8")
        print("DATABASE_URL encodée en utf-8 (OK) len:", len(b))
    except UnicodeEncodeError as e:
        print("Erreur d'encodage lors de url.encode('utf-8') :", e)
