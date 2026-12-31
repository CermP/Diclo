#!/usr/bin/env python3
"""
CLI réutilisable pour ajouter ou mettre à jour un extrait audio aligné dans Diclo.

Fonctionnalités :
  - Télécharge une source audio distante (ou lit un fichier local) dans /tmp/diclo_build/
  - Découpe grossière optionnelle (--window-start / --window-end)
  - Auto-découpage précis aux bornes parlées via alignement forcé Wav2Vec2 (--auto-trim)
  - Normalisation de loudness EBU R128 (-16 LUFS) + fondus doux + encodage MP3 mono 64 kbps
  - Alignement forcé mot à mot final -> webapp/audio/<collection>/<slug>.json
  - Mise à jour automatique de webapp/audio/<collection>/meta.json et du catalogue global
  - Mode lot (--batch-manifest) pour charger Wav2Vec2 une seule fois
  - Mode diagnostic (--diagnose) pour afficher le décodage CTC brut d'un extrait audio

Exemple :
  ./venv/bin/python add_library_item.py \
      --collection discours \
      --slug lincoln-gettysburg \
      --audio "https://archive.org/download/gettysburg_johng_librivox/gettysburg_address_64kb.mp3" \
      --text /tmp/diclo_build/gettysburg.txt \
      --title "The Gettysburg Address" \
      --speaker "Abraham Lincoln (lu par John Greenman)" \
      --accent US \
      --source "LibriVox" \
      --license "Domaine public (CC0)" \
      --year 1863
"""

import argparse
import hashlib
import json
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

import torch
import torchaudio

import align_forced
import generate_lessons_index

BASE_DIR = Path(__file__).resolve().parent
WEBAPP_AUDIO_DIR = BASE_DIR / "webapp" / "audio"
TMP_BUILD_DIR = Path("/tmp/diclo_build")
USER_AGENT = "DicloEducationalApp/1.0 (https://cermp.github.io/Diclo; educational shadowing trainer)"
_LAST_WIKIMEDIA_REQ = 0.0


def tokenize_text(raw_text: str) -> list[dict]:
    """Découpe un texte propre en liste de tokens [{'text': ...}, ...]."""
    cleaned = raw_text.replace("\r\n", "\n").replace("\r", "\n")
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    if not cleaned:
        return []
    return [{"text": tok} for tok in cleaned.split(" ") if tok.strip()]


def probe_duration(audio_path: Path) -> float:
    cmd = [
        "ffprobe",
        "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        str(audio_path),
    ]
    out = subprocess.check_output(cmd, text=True).strip()
    return float(out)


def download_if_url(audio_arg: str) -> Path:
    if not re.match(r"^https?://", audio_arg, re.IGNORECASE):
        p = Path(audio_arg)
        if not p.exists():
            raise FileNotFoundError(f"Fichier audio introuvable : {p}")
        return p

    TMP_BUILD_DIR.mkdir(parents=True, exist_ok=True)
    url_hash = hashlib.sha1(audio_arg.encode("utf-8")).hexdigest()[:12]
    ext = Path(audio_arg.split("?")[0]).suffix.lower() or ".audio"
    if len(ext) > 6:
        ext = ".audio"
    dest = TMP_BUILD_DIR / f"src_{url_hash}{ext}"
    if dest.exists() and dest.stat().st_size > 10_000:
        return dest

    global _LAST_WIKIMEDIA_REQ
    is_wikimedia = "wikimedia.org" in audio_arg.lower()
    if is_wikimedia:
        elapsed = time.monotonic() - _LAST_WIKIMEDIA_REQ
        if elapsed < 2.5:
            time.sleep(2.5 - elapsed)

    print(f"  Téléchargement : {audio_arg}")
    for attempt in range(3):
        req = urllib.request.Request(audio_arg, headers={"User-Agent": USER_AGENT})
        try:
            with urllib.request.urlopen(req, timeout=180) as resp, open(dest, "wb") as out:
                while True:
                    chunk = resp.read(256 * 1024)
                    if not chunk:
                        break
                    out.write(chunk)
            if is_wikimedia:
                _LAST_WIKIMEDIA_REQ = time.monotonic()
            return dest
        except urllib.error.HTTPError as exc:
            if exc.code == 429 and attempt < 2:
                wait_s = int(exc.headers.get("Retry-After", 5 * (attempt + 1)))
                print(f"  HTTP 429, nouvelle tentative dans {wait_s}s…")
                time.sleep(wait_s)
                continue
            raise
    return dest


def slice_coarse_wav(audio_arg: str, slug: str, window_start: float | None, window_end: float | None) -> Path:
    """Extrait la fenêtre brute en WAV mono 44.1 kHz. Pour une URL distante avec fenêtre,
    ffmpeg lit directement par plages HTTP (évite de télécharger un fichier entier de 50+ Mo)."""
    TMP_BUILD_DIR.mkdir(parents=True, exist_ok=True)
    out_wav = TMP_BUILD_DIR / f"coarse_{slug}.wav"
    is_url = bool(re.match(r"^https?://", audio_arg, re.IGNORECASE))
    is_wikimedia = "wikimedia.org" in audio_arg.lower()

    if is_url and window_end is not None and not is_wikimedia:
        cmd = ["ffmpeg", "-y", "-nostdin", "-v", "error", "-user_agent", USER_AGENT]
        if window_start is not None and window_start > 0:
            cmd += ["-ss", f"{window_start:.3f}"]
        cmd += ["-i", audio_arg]
        dur = window_end - (window_start or 0.0)
        if dur > 0:
            cmd += ["-t", f"{dur:.3f}"]
        cmd += ["-vn", "-ac", "1", "-ar", "44100", "-c:a", "pcm_s16le", str(out_wav)]
        try:
            subprocess.run(cmd, check=True, timeout=90)
            if out_wav.exists() and out_wav.stat().st_size > 16000:
                return out_wav
        except Exception as e:
            print(f"  Streaming ffmpeg direct indisponible ({e}), téléchargement local…")

    src_path = download_if_url(audio_arg)
    cmd = ["ffmpeg", "-y", "-nostdin", "-v", "error"]
    if window_start is not None and window_start > 0:
        cmd += ["-ss", f"{window_start:.3f}"]
    cmd += ["-i", str(src_path)]
    if window_end is not None:
        dur = window_end - (window_start or 0.0)
        if dur > 0:
            cmd += ["-t", f"{dur:.3f}"]
    cmd += ["-vn", "-ac", "1", "-ar", "44100", "-c:a", "pcm_s16le", str(out_wav)]
    subprocess.run(cmd, check=True)
    return out_wav


def encode_final_mp3(
    src_audio: Path,
    dest_mp3: Path,
    trim_start: float,
    trim_end: float,
    bitrate: str = "64k",
) -> float:
    clip_dur = max(0.5, trim_end - trim_start)
    fade_out_start = max(0.05, clip_dur - 0.05)
    af = (
        f"loudnorm=I=-16:TP=-1.5:LRA=11,"
        f"afade=t=in:st=0:d=0.03,"
        f"afade=t=out:st={fade_out_start:.3f}:d=0.05"
    )
    dest_mp3.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg", "-y", "-nostdin", "-v", "error",
        "-ss", f"{trim_start:.3f}",
        "-t", f"{clip_dur:.3f}",
        "-i", str(src_audio),
        "-vn",
        "-af", af,
        "-ac", "1",
        "-ar", "44100",
        "-b:a", bitrate,
        str(dest_mp3),
    ]
    subprocess.run(cmd, check=True)
    return probe_duration(dest_mp3)


def ctc_greedy_decode(
    audio_path: Path,
    model: torch.nn.Module,
    labels: tuple[str, ...],
    device: torch.device,
) -> str:
    waveform = align_forced.load_audio_16k(str(audio_path))
    emission, _ = align_forced.compute_emissions(model, waveform, device)
    indices = torch.argmax(emission[0], dim=-1).tolist()
    prev = -1
    chars = []
    for idx in indices:
        if idx != prev and idx != 0:
            chars.append(labels[idx])
        prev = idx
    return "".join(chars).replace("|", " ").strip()


def upsert_collection_meta(collection: str, item_meta: dict) -> None:
    col_dir = WEBAPP_AUDIO_DIR / collection
    col_dir.mkdir(parents=True, exist_ok=True)
    meta_path = col_dir / "meta.json"
    items: list[dict] = []
    if meta_path.exists():
        items = json.loads(meta_path.read_text(encoding="utf-8"))

    updated = False
    for i, existing in enumerate(items):
        if existing.get("slug") == item_meta["slug"]:
            items[i] = item_meta
            updated = True
            break
    if not updated:
        items.append(item_meta)

    meta_path.write_text(json.dumps(items, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def process_item(
    item: dict,
    model: torch.nn.Module,
    label_to_id: dict[str, int],
    device: torch.device,
    bitrate: str = "64k",
) -> dict:
    collection = item["collection"]
    slug = item["slug"]
    title = item["title"]
    auto_trim = item.get("auto_trim", True)
    window_start = item.get("window_start")
    window_end = item.get("window_end")

    print(f"\n[{collection}/{slug}] {title}")

    raw_text = item.get("text_content")
    if not raw_text:
        raw_text = Path(item["text"]).read_text(encoding="utf-8")
    words_input = tokenize_text(raw_text)
    if not words_input:
        raise ValueError(f"Texte vide pour {collection}/{slug}")

    # Coarse audio extraction (also extracts audio track from .ogv/.webm/.ogg cleanly)
    coarse_wav = slice_coarse_wav(item["audio"], slug, window_start, window_end)
    coarse_dur = probe_duration(coarse_wav)

    if auto_trim:
        rough_words, rough_stats = align_forced.align_lesson(
            str(coarse_wav),
            words_input,
            model,
            label_to_id,
            device,
            strip_page_numbers=False,
        )
        spoken = [w for w in rough_words if w["end"] > w["start"]]
        if not spoken:
            raise RuntimeError(f"Aucun mot aligné sur la coupe brute de {collection}/{slug}")
        first_s = spoken[0]["start"]
        last_e = spoken[-1]["end"]
        trim_start = max(0.0, first_s - 0.35)
        trim_end = min(coarse_dur, last_e + 0.45)
        print(
            f"  Auto-trim : [{first_s:.2f}s → {last_e:.2f}s] "
            f"(coupe [{trim_start:.2f}s → {trim_end:.2f}s], score brut={rough_stats['avg_score']:.3f})"
        )
    else:
        trim_start = 0.0
        trim_end = coarse_dur

    col_dir = WEBAPP_AUDIO_DIR / collection
    dest_mp3 = col_dir / f"{slug}.mp3"
    dest_json = col_dir / f"{slug}.json"

    final_dur = encode_final_mp3(coarse_wav, dest_mp3, trim_start, trim_end, bitrate=bitrate)
    aligned_words, stats = align_forced.align_lesson(
        str(dest_mp3),
        words_input,
        model,
        label_to_id,
        device,
        strip_page_numbers=False,
    )
    dest_json.write_text(json.dumps(aligned_words, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    mp3_kb = round(dest_mp3.stat().st_size / 1024, 1)
    flag = ""
    if stats["avg_score"] < 0.72 or stats["long_words_gt2s"] > 2:
        flag = " ⚠ À VÉRIFIER"
    print(
        f"  ✓ Final : {final_dur:.1f}s | {stats['words']} mots | "
        f"score={stats['avg_score']:.3f} | <30ms:{stats['short_words_lt30ms']} "
        f">2s:{stats['long_words_gt2s']} | {mp3_kb} Ko{flag}"
    )

    meta_entry = {
        "slug": slug,
        "title": title,
        "speaker": item.get("speaker", ""),
        "accent": item.get("accent", "US"),
        "source": item.get("source", ""),
        "license": item.get("license", "Domaine public"),
    }
    if item.get("year"):
        meta_entry["year"] = item["year"]
    upsert_collection_meta(collection, meta_entry)

    return {
        "collection": collection,
        "slug": slug,
        "duration_sec": round(final_dur, 1),
        "mp3_kb": mp3_kb,
        **stats,
    }


def load_model(device_choice: str = "auto"):
    if device_choice == "auto":
        device = torch.device("mps" if torch.backends.mps.is_available() else "cpu")
    else:
        device = torch.device(device_choice)
    bundle = torchaudio.pipelines.WAV2VEC2_ASR_BASE_960H
    model = bundle.get_model().to(device)
    model.eval()
    labels = bundle.get_labels()
    label_to_id = {c: i for i, c in enumerate(labels)}
    return model, labels, label_to_id, device


def main():
    parser = argparse.ArgumentParser(description="Ajoute un extrait audio aligné dans une bibliothèque Diclo")
    parser.add_argument("--collection", help="Nom de la collection (discours, litterature, actualite, ...)")
    parser.add_argument("--slug", help="Identifiant URL-safe (ex: jfk-moon)")
    parser.add_argument("--audio", help="Chemin local ou URL HTTP(S) de l'audio source")
    parser.add_argument("--text", help="Chemin vers un fichier .txt contenant la transcription exacte")
    parser.add_argument("--title", help="Titre affiché")
    parser.add_argument("--speaker", default="", help="Auteur / orateur / narrateur")
    parser.add_argument("--accent", default="US", help="Accent (US, UK, etc.)")
    parser.add_argument("--source", default="", help="Source (Wikimedia Commons, LibriVox, VOA...)")
    parser.add_argument("--license", default="Domaine public", help="Licence")
    parser.add_argument("--year", type=int, default=None, help="Année optionnelle")
    parser.add_argument("--window-start", type=float, default=None, help="Début de fenêtre brute (sec)")
    parser.add_argument("--window-end", type=float, default=None, help="Fin de fenêtre brute (sec)")
    parser.add_argument("--no-auto-trim", action="store_true", help="Désactive l'auto-trim Wav2Vec2")
    parser.add_argument("--bitrate", default="64k", help="Bitrate MP3 mono (défaut: 64k)")
    parser.add_argument("--batch-manifest", help="Fichier JSON listant plusieurs extraits à ingérer en une passe")
    parser.add_argument("--diagnose", action="store_true", help="Décode le texte CTC brut d'un audio (--audio + fenêtres)")
    parser.add_argument("--device", default="auto", choices=["auto", "mps", "cpu"])
    parser.add_argument("--skip-catalog", action="store_true", help="Ne pas regénérer catalog.json à la fin")
    args = parser.parse_args()

    model, labels, label_to_id, device = load_model(args.device)

    if args.diagnose:
        if not args.audio:
            parser.error("--diagnose requiert --audio")
        wav = slice_coarse_wav(args.audio, "diagnose", args.window_start, args.window_end)
        print(ctc_greedy_decode(wav, model, labels, device))
        return

    reports = []
    if args.batch_manifest:
        manifest = json.loads(Path(args.batch_manifest).read_text(encoding="utf-8"))
        for entry in manifest:
            reports.append(process_item(entry, model, label_to_id, device, bitrate=entry.get("bitrate", args.bitrate)))
    else:
        for req_field in ("collection", "slug", "audio", "text", "title"):
            if not getattr(args, req_field):
                parser.error(f"--{req_field} est requis (ou utilisez --batch-manifest).")
        item = {
            "collection": args.collection,
            "slug": args.slug,
            "audio": args.audio,
            "text": args.text,
            "title": args.title,
            "speaker": args.speaker,
            "accent": args.accent,
            "source": args.source,
            "license": args.license,
            "year": args.year,
            "window_start": args.window_start,
            "window_end": args.window_end,
            "auto_trim": not args.no_auto_trim,
        }
        reports.append(process_item(item, model, label_to_id, device, bitrate=args.bitrate))

    if not args.skip_catalog:
        generate_lessons_index.generate_catalog()

    low = [r for r in reports if r["avg_score"] < 0.72 or r["long_words_gt2s"] > 2]
    if low:
        print(f"\n⚠ {len(low)} extrait(s) à vérifier :")
        for r in low:
            print(f"  - {r['collection']}/{r['slug']}: score={r['avg_score']}, >2s={r['long_words_gt2s']}")
        sys.exit(2)


if __name__ == "__main__":
    main()
