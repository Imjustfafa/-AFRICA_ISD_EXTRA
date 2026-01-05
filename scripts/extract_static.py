from extraction.utils.logger import get_logger
from extraction.utils.ua import get_headers
import requests
from bs4 import BeautifulSoup
from pathlib import Path
import os, pandas as pd
from tenacity import retry, stop_after_attempt, wait_fixed

logger = get_logger("extract_static")
OUT_DIR = Path(__file__).resolve().parents[1] / "output"
OUT_DIR.mkdir(exist_ok=True)

@retry(stop=stop_after_attempt(3), wait=wait_fixed(2))
def fetch(url):
    headers = get_headers()
    logger.info(f"Fetching {url} with UA: {headers['User-Agent']}")
    resp = requests.get(url, headers=headers, timeout=15)
    resp.raise_for_status()
    return resp.text

def parse_example(html):
    soup = BeautifulSoup(html, "html.parser")
    items = []
    for el in soup.select("h1, h2"):
        text = el.get_text(strip=True)
        if text:
            items.append({"title": text})
    return items

def save_local(items, prefix="example"):
    df = pd.DataFrame(items)
    if df.empty:
        logger.warning("Aucun item extrait.")
        return
    df.to_csv(OUT_DIR / f"{prefix}.csv", index=False)
    df.to_json(OUT_DIR / f"{prefix}.json", orient="records", force_ascii=False)
    logger.info(f"Saved {len(df)} items locally.")

def main():
    url = os.environ.get("TEST_URL", "https://example.com")
    try:
        html = fetch(url)
        items = parse_example(html)
        save_local(items, "example")
    except Exception:
        logger.exception("Extraction failed")

if __name__ == "__main__":
    main()
