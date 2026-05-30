# -*- coding: utf-8 -*-
import os
import json
import re

ROOT = os.path.dirname(os.path.abspath(__file__))
PROD_DIR = os.path.join(ROOT, "products")

META = {
    "Adeam Fashion Collections For Women _ Moda Operandi.jpg": {
        "name": "Editorial Silk Ensemble",
        "category": "dresses",
        "price": 1240,
        "tag": "New Season",
        "colors": ["Ivory", "Noir"],
        "description": "Architectural silk with a refined silhouette for evening and layered daywear.",
    },
    "High-Waist Korean Trousers with Wide Baggy Fit.jpg": {
        "name": "High-Waist Wide Trousers",
        "category": "bottoms",
        "price": 890,
        "colors": ["Charcoal", "Sand"],
        "description": "Relaxed wide-leg tailoring with a high waist and fluid drape.",
    },
    "New york top.jpg": {
        "name": "New York Structured Top",
        "category": "tops",
        "price": 420,
        "colors": ["White", "Black"],
        "description": "Clean lines and a structured shoulder in premium cotton blend.",
    },
    "Stiletto din piele lacuita Massy Claret Red pentru dama.jpg": {
        "name": "Lacquer Stiletto Heel",
        "category": "bags",
        "price": 650,
        "colors": ["Claret", "Noir"],
        "description": "Patent leather stiletto with an architectural heel and sharp profile.",
    },
}

def slug(s):
    s = s.lower()
    s = re.sub(r"[^\w\s-]", "", s, flags=re.UNICODE)
    s = re.sub(r"[\s_]+", "-", s.strip())
    return s[:48] or "item"

def guess_meta(filename, index):
    base = os.path.splitext(filename)[0]
    if filename in META:
        m = META[filename].copy()
    elif "trouser" in filename.lower() or "pant" in filename.lower():
        m = {"name": base, "category": "bottoms", "price": 340 + index * 40, "colors": ["Black"], "description": "Tailored bottoms with a relaxed, modern silhouette."}
    elif "top" in filename.lower() or "blouse" in filename.lower():
        m = {"name": base, "category": "tops", "price": 280 + index * 35, "colors": ["Cream"], "description": "Essential top with clean structure and premium finish."}
    elif "stiletto" in filename.lower() or "shoe" in filename.lower() or "heel" in filename.lower():
        m = {"name": base[:60], "category": "bags", "price": 580 + index * 30, "colors": ["Noir"], "description": "Statement footwear with lacquer finish and sharp lines."}
    elif "dress" in filename.lower() or "женщин" in base.lower() or re.search(r"\(\d+\)$", base):
        num = re.search(r"\((\d+)\)$", base)
        label = f"Editorial Dress No. {num.group(1)}" if num else ("Cerriel Editorial Dress" if "женщин" in base else base)
        m = {"name": label, "category": "dresses", "price": 980 + index * 50, "colors": ["Black", "Ivory"], "description": "Editorial dress with fluid lines and a refined silhouette."}
    elif "coat" in filename.lower() or "jacket" in filename.lower():
        m = {"name": base, "category": "outerwear", "price": 1450 + index * 40, "colors": ["Charcoal"]}
    elif "skirt" in filename.lower():
        m = {"name": base, "category": "skirts", "price": 380 + index * 25, "colors": ["Sun"]}
    else:
        m = {
            "name": "Cerriel Piece " + str(index) if "женщин" in base or len(base) < 4 else base[:70],
            "category": "dresses",
            "price": 750 + index * 45,
            "colors": ["Noir", "Ivory"],
        }
    m.setdefault("sizes", ["XS", "S", "M", "L"])
    m.setdefault("brand", "CERRIEL")
    m.setdefault("description", "Curated women's piece from the Cerriel collection.")
    return m

files = sorted(
    f
    for f in os.listdir(PROD_DIR)
    if f.lower().endswith((".jpg", ".jpeg", ".png", ".webp"))
)

catalog = []
for i, filename in enumerate(files, 1):
    meta = guess_meta(filename, i)
    rel = "products/" + filename.replace("\\", "/")
    pid = slug(os.path.splitext(filename)[0]) or f"product-{i}"
    if any(p["id"] == pid for p in catalog):
        pid = f"{pid}-{i}"
    item = {
        "id": pid,
        "name": meta["name"],
        "brand": meta["brand"],
        "price": meta["price"],
        "category": meta["category"],
        "image": rel,
        "description": meta["description"],
        "colors": meta["colors"],
        "sizes": meta["sizes"],
        "gallery": [rel],
    }
    if meta.get("tag"):
        item["tag"] = meta["tag"]
    catalog.append(item)

# Write products.js
lines = ["/** Cerriel — catalog from products/ folder */", "const CERRIEL_CATALOG = "]
lines.append(json.dumps(catalog, ensure_ascii=False, indent=2))
lines.append(";")
lines.append("")
lines.append("const CERRIEL_NEW_ARRIVAL_IDS = " + json.dumps([c["id"] for c in catalog[:4]], ensure_ascii=False) + ";")

out = os.path.join(ROOT, "products.js")
with open(out, "w", encoding="utf-8") as f:
    f.write("\n".join(lines))

print(f"Wrote {len(catalog)} products to {out}")
for c in catalog:
    print(c["id"], "->", c["image"].encode("ascii", "backslashreplace").decode())
