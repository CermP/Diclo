#!/usr/bin/env python3
"""
Générateur de catalogue multi-bibliothèques pour Diclo.

Produit :
  - webapp/audio/catalog.json  (schéma v2 : 4 collections + métadonnées riches)
  - webapp/audio/lessons.json  (rétrocompatibilité : tableau des 134 textes CC-INP normalisés)
"""

import glob
import json
import os
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
WEBAPP_AUDIO_DIR = BASE_DIR / "webapp" / "audio"
CCINP_JSON_DIR = WEBAPP_AUDIO_DIR / "cc-inp"
CCINP_SRC_DIR = BASE_DIR / "Fichiers audio" / "cc-inp 2026 annales anglais"
PDF_PATH = BASE_DIR / "Fichiers audio" / "Recueil de textes de l'épreuve orale.pdf"
CATALOG_OUT = WEBAPP_AUDIO_DIR / "catalog.json"
LEGACY_OUT = WEBAPP_AUDIO_DIR / "lessons.json"

COLLECTIONS_CONFIG = [
    {
        "id": "cc-inp",
        "label": "CC-INP",
        "fullTitle": "Annales CC-INP 2026",
        "eyebrow": "L’ATELIER / CC-INP",
        "description": "134 articles de presse contemporains issus du recueil officiel d’anglais oral.",
        "itemPrefix": "Texte",
        "unitSingular": "texte",
        "unitPlural": "textes",
        "emblem": "cc-inp",
    },
    {
        "id": "discours",
        "label": "Discours",
        "fullTitle": "Discours & Éloquence",
        "eyebrow": "L’ATELIER / DISCOURS & ÉLOQUENCE",
        "description": "Grands discours historiques en version originale pour travailler le rythme, l’emphase et la rhétorique.",
        "itemPrefix": "Discours",
        "unitSingular": "discours",
        "unitPlural": "discours",
        "emblem": "discours",
    },
    {
        "id": "litterature",
        "label": "Littérature",
        "fullTitle": "Littérature & Classiques",
        "eyebrow": "L’ATELIER / LITTÉRATURE & CLASSIQUES",
        "description": "Extraits emblématiques de romans classiques lus par des narrateurs natifs britanniques et américains.",
        "itemPrefix": "Extrait",
        "unitSingular": "extrait",
        "unitPlural": "extraits",
        "emblem": "litterature",
    },
    {
        "id": "actualite",
        "label": "Actualité",
        "fullTitle": "Actualité, Sciences & Essais",
        "eyebrow": "L’ATELIER / ACTUALITÉ, SCIENCES & ESSAIS",
        "description": "Articles scientifiques, reportages et essais d’idées pour enrichir votre vocabulaire et votre diction.",
        "itemPrefix": "Article",
        "unitSingular": "article",
        "unitPlural": "articles",
        "emblem": "actualite",
    },
]

MINOR_WORDS = {
    "a", "an", "the", "and", "but", "or", "nor", "for", "so", "yet",
    "in", "on", "at", "to", "from", "by", "of", "with", "as", "into",
    "onto", "over", "under", "off", "via", "per", "vs", "if",
}

SPECIAL_WORDS = {
    "ai": "AI",
    "us": "US",
    "u.s.": "U.S.",
    "uk": "UK",
    "eu": "EU",
    "un": "UN",
    "tv": "TV",
    "dna": "DNA",
    "co2": "CO2",
    "aws": "AWS",
    "nasa": "NASA",
    "bbc": "BBC",
    "nhs": "NHS",
    "ceo": "CEO",
    "mps": "MPs",
    "maga": "MAGA",
    "cop30": "COP30",
    "adhd": "ADHD",
    "vip": "VIP",
    "mit": "MIT",
    "chatgpt": "ChatGPT",
    "youtube": "YouTube",
    "onlyfans": "OnlyFans",
    "airbnb": "Airbnb",
    "mccartney": "McCartney",
    "iphone": "iPhone",
    "ig": "Ig",
    "z": "Z",
    "z-ers": "Z-ers",
}


def format_duration(duration_sec: float) -> str:
    mins = int(duration_sec // 60)
    secs = int(duration_sec % 60)
    return f"{mins}m {secs:02d}s" if mins > 0 else f"{secs}s"


def _capitalize_core(core: str, force_cap: bool) -> str:
    low = core.lower()
    if low in SPECIAL_WORDS:
        return SPECIAL_WORDS[low]

    # Handle contractions / possessives like DON'T, HERE'S, TRUMP'S, ZAMBIA'S
    if "'" in core:
        parts = core.split("'")
        head = parts[0]
        tail = "'".join(parts[1:])
        head_low = head.lower()
        if head_low in SPECIAL_WORDS:
            head_out = SPECIAL_WORDS[head_low]
        elif not force_cap and head_low in MINOR_WORDS:
            head_out = head_low
        else:
            head_out = head_low.capitalize()
        tail_low = tail.lower()
        if tail_low in {"s", "t", "re", "ve", "ll", "d", "m", ""}:
            return f"{head_out}'{tail_low}"
        return f"{head_out}'{tail_low.capitalize()}"

    if not force_cap and low in MINOR_WORDS:
        return low
    return low.capitalize()


def _format_token(token: str, force_cap: bool) -> str:
    if not token:
        return token
    # Preserve ellipsis / brackets / standalone punctuation
    if not any(ch.isalpha() for ch in token):
        return token

    # Split leading and trailing punctuation
    m = re.match(r"^([^A-Za-z0-9]*)(.*?)([^A-Za-z0-9]*)$", token)
    if not m:
        return token
    lead, body, trail = m.groups()
    if not body:
        return token

    # Keep period inside U.S. attached to body
    if (body + trail).lower() == "u.s.":
        return f"{lead}U.S."

    # Check whole body first (e.g., Z-ers)
    body_low = body.lower()
    if body_low in SPECIAL_WORDS:
        return f"{lead}{SPECIAL_WORDS[body_low]}{trail}"

    # Handle hyphenated compounds like CANCER-FIGHTING, UP-AND-COMING, AI-POWERED, E-BIKES
    if "-" in body:
        subparts = body.split("-")
        formatted = []
        for idx, sp in enumerate(subparts):
            if not sp:
                formatted.append(sp)
                continue
            # Special case: Gen Z-ers
            if idx == 0 and sp.lower() == "z" and len(subparts) == 2 and subparts[1].lower() == "ers":
                formatted.append("Z")
                continue
            if idx == 1 and subparts[0].lower() == "z" and sp.lower() == "ers":
                formatted.append("ers")
                continue
            sp_force = (idx == 0) or (idx == len(subparts) - 1) or force_cap
            formatted.append(_capitalize_core(sp, force_cap=sp_force))
        return f"{lead}{'-'.join(formatted)}{trail}"

    return f"{lead}{_capitalize_core(body, force_cap=force_cap)}{trail}"


def normalize_ccinp_title(raw_title: str) -> str:
    """Convertit un titre CC-INP en majuscules vers un Title Case éditorial propre."""
    if not raw_title:
        return raw_title

    t = raw_title.strip()
    # Clean known OCR/formatting artifacts
    t = re.sub(r"\bWEDON'T\b", "WE DON'T", t, flags=re.IGNORECASE)
    t = re.sub(r"\s*-\s+(?=[A-Za-z])", "-", t)  # UP- AND- COMING, AI- POWERED
    # Wait: restore spaced dashes like "BANS - ARE" or "BEAT - ACCORDING"
    # Fix: handle spaced hyphen before touching stray hyphen spaces
    t = raw_title.strip()
    t = re.sub(r"\bWEDON'T\b", "WE DON'T", t, flags=re.IGNORECASE)
    # Replace " - " (spaced hyphen acting as dash) with en-dash first
    t = re.sub(r"\s+-\s+", " – ", t)
    # Now remove stray space right after a compound hyphen (e.g. "UP- AND- COMING", "AI- POWERED")
    t = re.sub(r"([A-Za-z0-9])-\s+([A-Za-z0-9])", r"\1-\2", t)
    # Normalize curly double quotes
    t = t.replace("“", '"').replace("”", '"')
    # Fix mismatched single quotes: opening ‘ paired with straight closing '
    if "‘" in t:
        # Replace straight apostrophe when at end of quoted span (before space, punctuation, or EOL)
        t = re.sub(r"‘([^‘’]+?)'(?=\s|$|[.,;:!?])", r"‘\1’", t)
        t = re.sub(r"‘([^‘’]+?),'", r"‘\1,’", t)
    # Also normalize straight single-quoted words like 'VILLAGE' -> ‘VILLAGE’
    t = re.sub(r"(^|\s)'([A-Za-z][^']*?[A-Za-z0-9.,!?])'(?=\s|$|[.,;:!?])", r"\1‘\2’", t)
    # Normalize curly apostrophes inside words to straight apostrophe
    t = re.sub(r"(?<=[A-Za-z])’(?=[A-Za-z])", "'", t)
    # Collapse multiple spaces
    t = re.sub(r"\s+", " ", t).strip()
    # Remove stray trailing period on headlines (e.g. #37)
    if t.endswith(".") and not t.endswith("...") and not t.endswith("U.S."):
        t = t[:-1].rstrip()

    tokens = t.split(" ")
    out = []
    n = len(tokens)
    for i, tok in enumerate(tokens):
        is_first = i == 0
        is_last = i == n - 1
        prev_tok = tokens[i - 1] if i > 0 else ""
        after_break = (
            prev_tok in {"–", "—", "-", ":"}
            or (prev_tok.endswith((":", ".", "!", "?", "–", "—")) and prev_tok.upper() != "U.S.")
        )
        starts_quote = tok.startswith(('"', "‘", "“"))
        force_cap = is_first or is_last or after_break
        if starts_quote and not is_first:
            # Capitalize first word of a full quoted sentence after colon, otherwise normal Title Case
            force_cap = force_cap or prev_tok.endswith(":")
        out.append(_format_token(tok, force_cap=force_cap))

    result = " ".join(out)
    # Clean specific multi-word brand/phrase nuances
    result = re.sub(r"\bGen z\b", "Gen Z", result)
    result = re.sub(r"\bGen Z-Ers\b", "Gen Z-ers", result)
    result = re.sub(r"\bHelp US\b", "Help Us", result)
    return result


def load_existing_ccinp_titles() -> dict[int, str]:
    titles: dict[int, str] = {}
    if LEGACY_OUT.exists():
        try:
            data = json.loads(LEGACY_OUT.read_text(encoding="utf-8"))
            for item in data:
                if "id" in item and "title" in item:
                    titles[int(item["id"])] = item["title"]
        except Exception as e:
            print(f"Warning: could not read existing {LEGACY_OUT}: {e}")
    return titles


def extract_pdf_titles(pdf_path: Path) -> dict[int, str]:
    titles: dict[int, str] = {}
    try:
        import fitz  # type: ignore

        if pdf_path.exists():
            doc = fitz.open(str(pdf_path))
            full_text = "\n".join(p.get_text() for p in doc)
            lines = [line.strip() for line in full_text.splitlines() if line.strip()]
            for i in range(1, 135):
                for idx, line in enumerate(lines):
                    if re.match(rf"^Texte\s+{i}$", line):
                        title_parts = []
                        for next_l in lines[idx + 1 : idx + 6]:
                            letters = [c for c in next_l if c.isalpha()]
                            if not letters:
                                continue
                            if sum(1 for c in letters if c.isupper()) / len(letters) > 0.7:
                                title_parts.append(next_l)
                            else:
                                break
                        clean_t = " ".join(title_parts).strip()
                        clean_t = re.sub(r"Adapted from.*", "", clean_t, flags=re.IGNORECASE).strip()
                        titles[i] = clean_t
                        break
    except Exception:
        pass
    return titles


def build_ccinp_lessons() -> list[dict]:
    existing_titles = load_existing_ccinp_titles()
    pdf_titles = extract_pdf_titles(PDF_PATH) if len(existing_titles) < 134 else {}

    json_dir = CCINP_JSON_DIR if CCINP_JSON_DIR.exists() else CCINP_SRC_DIR
    files = sorted(
        glob.glob(str(json_dir / "*.json")),
        key=lambda x: int(re.search(r"(\d+)\.json$", os.path.basename(x)).group(1)),
    )

    lessons = []
    for f in files:
        num = int(re.search(r"(\d+)\.json$", os.path.basename(f)).group(1))
        with open(f, "r", encoding="utf-8") as jf:
            data = json.load(jf)

        raw_title = existing_titles.get(num) or pdf_titles.get(num)
        if not raw_title:
            words = [w["text"] for w in data]
            title_words = []
            for w in words[:25]:
                clean = re.sub(r"[^\w]", "", w)
                if not clean:
                    title_words.append(w)
                    continue
                if clean.isupper() or clean.isdigit():
                    title_words.append(w)
                else:
                    break
            raw_title = " ".join(title_words).strip() or f"Texte {num}"

        title = normalize_ccinp_title(raw_title)
        duration_sec = round(data[-1]["end"], 1) if data else 0.0
        lessons.append(
            {
                "key": f"cc-inp:{num}",
                "id": num,
                "storageId": str(num),
                "collection": "cc-inp",
                "title": title,
                "speaker": "",
                "accent": "UK / US",
                "source": "Annales CC-INP 2026",
                "license": "Épreuve orale CC-INP",
                "wordsCount": len(data),
                "durationSec": duration_sec,
                "duration": format_duration(duration_sec),
                "audioUrl": f"audio/cc-inp/{num}.mp3",
                "remoteAudioUrl": f"https://cermp.github.io/Diclo/audio/cc-inp/{num}.mp3",
                "jsonUrl": f"audio/cc-inp/{num}.json",
            }
        )
    return lessons


def build_curated_collection(col_id: str) -> list[dict]:
    col_dir = WEBAPP_AUDIO_DIR / col_id
    meta_path = col_dir / "meta.json"
    if not meta_path.exists():
        return []

    meta_items = json.loads(meta_path.read_text(encoding="utf-8"))
    lessons = []
    for idx, item in enumerate(meta_items, 1):
        slug = item["slug"]
        json_path = col_dir / f"{slug}.json"
        mp3_path = col_dir / f"{slug}.mp3"
        if not json_path.exists() or not mp3_path.exists():
            print(f"Warning: skipping {col_id}/{slug} (missing mp3 or json)")
            continue
        words = json.loads(json_path.read_text(encoding="utf-8"))
        duration_sec = round(words[-1]["end"], 1) if words else 0.0
        entry = {
            "key": f"{col_id}:{slug}",
            "id": idx,
            "slug": slug,
            "storageId": f"{col_id}_{slug}",
            "collection": col_id,
            "title": item["title"],
            "speaker": item.get("speaker", ""),
            "accent": item.get("accent", "US"),
            "source": item.get("source", ""),
            "license": item.get("license", "Domaine public"),
            "wordsCount": len(words),
            "durationSec": duration_sec,
            "duration": format_duration(duration_sec),
            "audioUrl": f"audio/{col_id}/{slug}.mp3",
            "jsonUrl": f"audio/{col_id}/{slug}.json",
        }
        if item.get("year"):
            entry["year"] = item["year"]
        lessons.append(entry)
    return lessons


def generate_catalog(print_ccinp_titles: bool = False) -> dict:
    WEBAPP_AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    collections = []

    ccinp_lessons = build_ccinp_lessons()
    for cfg in COLLECTIONS_CONFIG:
        col_id = cfg["id"]
        lessons = ccinp_lessons if col_id == "cc-inp" else build_curated_collection(col_id)
        collections.append({**cfg, "lessons": lessons})

    catalog = {
        "version": 2,
        "collections": collections,
    }
    CATALOG_OUT.write_text(json.dumps(catalog, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # Backwards-compatible legacy lessons.json (CC-INP array with cleaned titles)
    legacy = [
        {
            "id": l["id"],
            "title": l["title"],
            "wordsCount": l["wordsCount"],
            "durationSec": l["durationSec"],
            "duration": l["duration"],
            "audioUrl": l["remoteAudioUrl"],
            "jsonUrl": l["jsonUrl"],
        }
        for l in ccinp_lessons
    ]
    LEGACY_OUT.write_text(json.dumps(legacy, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    total = sum(len(c["lessons"]) for c in collections)
    print(f"Catalogue généré : {CATALOG_OUT} ({total} textes au total)")
    for c in collections:
        col_dir = WEBAPP_AUDIO_DIR / c["id"]
        mp3_bytes = sum(p.stat().st_size for p in col_dir.glob("*.mp3")) if col_dir.exists() else 0
        size_str = f"{mp3_bytes / (1024 * 1024):.1f} Mo" if mp3_bytes else "externe/Pages"
        print(f"  - {c['id']:<12s} ({c['fullTitle']}): {len(c['lessons']):3d} textes | MP3 locaux: {size_str}")

    if print_ccinp_titles:
        print("\n=== 134 TITRES CC-INP NORMALISÉS ===")
        for l in ccinp_lessons:
            print(f"{l['id']:3d}. {l['title']}")

    return catalog


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description="Génère catalog.json et lessons.json pour Diclo")
    parser.add_argument("--print-ccinp", action="store_true", help="Affiche les 134 titres CC-INP normalisés")
    args = parser.parse_args()
    generate_catalog(print_ccinp_titles=args.print_ccinp)
