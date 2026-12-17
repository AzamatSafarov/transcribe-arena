#!/usr/bin/env python
import json
import urllib.request
from pathlib import Path

HANDY_CATALOG_URL = "https://raw.githubusercontent.com/cjpais/Handy/main/src-tauri/src/catalog/catalog.json"
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data" / "models.js"


def fetch_catalog() -> dict:
    with urllib.request.urlopen(HANDY_CATALOG_URL, timeout=60) as response:
        return json.load(response)


def main() -> None:
    catalog = fetch_catalog()
    models = catalog["models"]
    header = [
        "// Synced from Handy upstream catalog",
        f"// Source: {HANDY_CATALOG_URL}",
        f"// generated_at: {catalog.get('generated_at', 'unknown')}",
        f"// model_count: {len(models)}",
    ]
    payload = "window.HANDY_MODELS = " + json.dumps(models, ensure_ascii=False, indent=2) + ";\n"
    OUT.write_text("\n".join(header) + "\n" + payload, encoding="utf-8")
    print(f"Wrote {len(models)} models to {OUT}")


if __name__ == "__main__":
    main()
