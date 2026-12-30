#!/usr/bin/env python3
"""
Alignement forcé acoustique (CTC Forced Alignment) pour Diclo.
Utilise torchaudio WAV2VEC2_ASR_BASE_960H (spécialisé anglais, précision ~20 ms)
avec gestion de jokers '*' pour absorber les intros/outros non transcrites
(ex: "Texte numéro un", "Adapted from...").

Exemples d'utilisation :
  # Tester sur un fichier sans écraser
  venv/bin/python align_forced.py --audio "Fichiers audio/cc-inp 2026 annales anglais/1.mp3" \
      --json "Fichiers audio/cc-inp 2026 annales anglais/1.json" --compare

  # Régénérer toute la banque CC-INP (met à jour source + webapp/audio/cc-inp)
  venv/bin/python align_forced.py --batch-ccinp
"""

import argparse
import json
import re
import subprocess
import time
import unicodedata
from pathlib import Path

import numpy as np
import torch
import torchaudio
from num2words import num2words

SAMPLE_RATE = 16000
CHUNK_SEC = 30.0
CONTEXT_SEC = 2.0
STAR_LOGPROB = -0.5  # Bat les mots inconnus (~ -10) mais perd contre les vrais phonèmes (~ -0.01)

PAGE_NUM_RE = re.compile(r"^\d+/\d+$")
ELLIPSIS_ONLY_RE = re.compile(r"^[\s.,;:!?\"'“”‘’()\[\]…\-–—]+$")
MONTHS_SET = {
    "january", "february", "march", "april", "may", "june",
    "july", "august", "september", "october", "november", "december",
}

UNIT_MAP = {
    "bn": "billion",
    "b": "billion",
    "trn": "trillion",
    "tn": "trillion",
    "m": "million",
    "k": "thousand",
    "kg": "kilograms",
    "g": "grams",
    "mg": "milligrams",
    "km": "kilometers",
    "cm": "centimeters",
    "mm": "millimeters",
    "mph": "miles per hour",
    "kph": "kilometers per hour",
    "gb": "gigabytes",
    "mb": "megabytes",
    "tb": "terabytes",
    "kw": "kilowatts",
    "mw": "megawatts",
    "gw": "gigawatts",
    "hz": "hertz",
}

CURRENCY_MAP = {
    "$": "dollars",
    "£": "pounds",
    "€": "euros",
}


def strip_accents(s: str) -> str:
    return "".join(
        c for c in unicodedata.normalize("NFKD", s) if not unicodedata.combining(c)
    )


def number_to_words(num_str: str, is_ordinal: bool = False) -> str:
    clean = num_str.replace(",", "")
    try:
        if "." in clean:
            return num2words(float(clean), lang="en")
        n = int(clean)
        if is_ordinal:
            return num2words(n, to="ordinal", lang="en")
        if 1900 <= n <= 2099:
            return num2words(n, to="year", lang="en")
        return num2words(n, lang="en")
    except Exception:
        return ""


def normalize_token_to_words(raw_text: str) -> list[str]:
    """Convertit un token affiché (ex: '$124bn', '10-year-olds:', 'CO²')
    en liste de sous-mots composés uniquement de [A-Z'] pour WAV2VEC2_ASR_BASE_960H."""
    t = raw_text.strip()
    if not t:
        return []
    if PAGE_NUM_RE.match(t) or ELLIPSIS_ONLY_RE.match(t):
        return []

    t = re.sub(r"\[[.\u2026]+\]|\([.\u2026]+\)", " ", t)
    t = t.replace("’", "'").replace("‘", "'").replace("`", "'")
    t = t.replace("–", "-").replace("—", "-")
    t = re.sub(r"\bCO[²2]\b", "co two", t, flags=re.IGNORECASE)
    t = t.replace("&", " and ")
    t = t.replace("%", " percent ")
    t = t.replace("+", " plus ")
    t = strip_accents(t)
    t = re.sub(r'["“”()\[\]{}<>,;:!?]', " ", t)

    out_words: list[str] = []
    for part in t.split():
        part = part.strip(".-'")
        if not part:
            continue

        m_range = re.match(r"^(\d+(?:,\d+)*)-(\d+(?:,\d+)*)$", part)
        if m_range:
            part = f"{number_to_words(m_range.group(1))} to {number_to_words(m_range.group(2))}"
        else:
            m_curr = re.match(
                r"^([$£€])(\d+(?:,\d+)*(?:\.\d+)?)([a-zA-Z]*)$", part
            )
            if m_curr:
                sym, num, suffix = m_curr.groups()
                curr_word = CURRENCY_MAP.get(sym, "")
                suf_word = UNIT_MAP.get(suffix.lower(), suffix.lower())
                if "." in num and not suf_word:
                    whole, frac = num.split(".", 1)
                    part = f"{number_to_words(whole)} {curr_word} {number_to_words(frac)}"
                else:
                    part = f"{number_to_words(num)} {suf_word} {curr_word}"
            else:
                subparts = re.split(r"[-/]", part)
                expanded = []
                for sp in subparts:
                    sp = sp.strip(".")
                    if not sp:
                        continue
                    m_ord = re.match(r"^(\d+)(st|nd|rd|th)$", sp, re.IGNORECASE)
                    if m_ord:
                        expanded.append(number_to_words(m_ord.group(1), is_ordinal=True))
                        continue
                    m_num_unit = re.match(
                        r"^(\d+(?:,\d+)*(?:\.\d+)?)([a-zA-Z]+)$", sp
                    )
                    if m_num_unit:
                        num, unit = m_num_unit.groups()
                        u_low = unit.lower()
                        if u_low == "s" and len(num) == 4:
                            expanded.append(number_to_words(num))
                        else:
                            expanded.append(number_to_words(num))
                            expanded.append(UNIT_MAP.get(u_low, u_low))
                        continue
                    if re.match(r"^\d+(?:,\d+)*(?:\.\d+)?$", sp):
                        expanded.append(number_to_words(sp))
                        continue
                    expanded.append(sp)
                part = " ".join(expanded)

        for sub in re.split(r"[\s\-]+", part.upper()):
            cleaned = re.sub(r"[^A-Z']", "", sub).strip("'")
            if cleaned:
                out_words.append(cleaned)

    return out_words


def load_audio_16k(audio_path: str) -> torch.Tensor:
    """Charge n'importe quel fichier audio en mono 16 kHz float32 via ffmpeg."""
    cmd = [
        "ffmpeg",
        "-nostdin",
        "-v", "error",
        "-i", audio_path,
        "-f", "f32le",
        "-acodec", "pcm_f32le",
        "-ac", "1",
        "-ar", str(SAMPLE_RATE),
        "pipe:1",
    ]
    proc = subprocess.run(cmd, capture_output=True, check=True)
    audio = np.frombuffer(proc.stdout, dtype=np.float32).copy()
    return torch.from_numpy(audio).unsqueeze(0)


@torch.inference_mode()
def compute_emissions(
    model: torch.nn.Module,
    waveform: torch.Tensor,
    device: torch.device,
) -> tuple[torch.Tensor, float]:
    """Calcule les log-probabilités CTC par fenêtres avec contexte (zéro dérive)."""
    total_samples = waveform.size(1)
    chunk_samples = int(CHUNK_SEC * SAMPLE_RATE)
    ctx_samples = int(CONTEXT_SEC * SAMPLE_RATE)

    if total_samples <= chunk_samples + 2 * ctx_samples:
        logits, _ = model(waveform.to(device))
        em = torch.log_softmax(logits.cpu(), dim=-1)
        sec_per_frame = (total_samples / em.size(1)) / SAMPLE_RATE
        return em, sec_per_frame

    stride = 320
    pieces = []
    pos = 0
    while pos < total_samples:
        end = min(pos + chunk_samples, total_samples)
        win_start = max(0, pos - ctx_samples)
        win_end = min(total_samples, end + ctx_samples)

        chunk = waveform[:, win_start:win_end].to(device)
        logits, _ = model(chunk)
        em = torch.log_softmax(logits.cpu(), dim=-1)

        left_trim = round((pos - win_start) / stride)
        expected_frames = max(1, round((end - pos) / stride))
        right_idx = min(em.size(1), left_trim + expected_frames)
        pieces.append(em[:, left_trim:right_idx, :])
        pos = end

    full_em = torch.cat(pieces, dim=1)
    sec_per_frame = (total_samples / full_em.size(1)) / SAMPLE_RATE
    return full_em, sec_per_frame


def align_lesson(
    audio_path: str,
    words_input: list[dict],
    model: torch.nn.Module,
    label_to_id: dict[str, int],
    device: torch.device,
    strip_page_numbers: bool = True,
) -> tuple[list[dict], dict]:
    """Aligne une liste de mots [{'text': ...}, ...] sur l'audio via CTC forced_align."""
    t0 = time.time()
    waveform = load_audio_16k(audio_path)
    duration = waveform.size(1) / SAMPLE_RATE

    filtered_items = []
    removed_page_nums = 0
    for item in words_input:
        txt = item["text"].strip()
        if strip_page_numbers and PAGE_NUM_RE.match(txt):
            removed_page_nums += 1
            continue
        filtered_items.append(txt)

    # Retirer les compteurs de mots PDF résiduels en fin de texte (ex: "(454", "mots)")
    if (
        strip_page_numbers
        and len(filtered_items) >= 2
        and re.match(r"^\(\d+$", filtered_items[-2])
        and re.match(r"^(?:mots|words)\)\.?$", filtered_items[-1], re.IGNORECASE)
    ):
        filtered_items = filtered_items[:-2]
        removed_page_nums += 2

    # Détecter un pied de page final "Month Year" (ex: "September 2025") pour insérer '*'
    # juste avant lui et absorber un éventuel "Adapted from ..." non transcrit.
    footer_start_idx = None
    if (
        len(filtered_items) >= 3
        and filtered_items[-2].lower().strip(".,;:") in MONTHS_SET
        and re.match(r"^(?:19|20)\d{2}[.,]?$", filtered_items[-1])
    ):
        footer_start_idx = len(filtered_items) - 2

    # Construire la séquence de tokens CTC (caractères + séparateurs '|' + jokers '*')
    star_id = len(label_to_id)
    sep_id = label_to_id["|"]

    target_ids: list[int] = [star_id]
    # Pour chaque mot d'origine, plage d'indices (start_tok, end_tok_excl) dans target_ids
    word_char_spans: list[tuple[int, int] | None] = []

    for idx_w, txt in enumerate(filtered_items):
        if footer_start_idx is not None and idx_w == footer_start_idx and target_ids[-1] != star_id:
            target_ids.append(star_id)
        subwords = normalize_token_to_words(txt)
        if subwords:
            if target_ids[-1] != star_id:
                target_ids.append(sep_id)
            start_tok = len(target_ids)
            for s_idx, sw in enumerate(subwords):
                if s_idx > 0:
                    target_ids.append(sep_id)
                for ch in sw:
                    if ch in label_to_id:
                        target_ids.append(label_to_id[ch])
            end_tok = len(target_ids)
            if end_tok > start_tok:
                word_char_spans.append((start_tok, end_tok))
            else:
                word_char_spans.append(None)
        else:
            # Ellipse éditoriale '[…]' : insérer '*' pour absorber un éventuel passage parlé
            if target_ids[-1] != star_id:
                target_ids.append(star_id)
            word_char_spans.append(None)

    if target_ids[-1] != star_id:
        target_ids.append(star_id)

    emission, sec_per_frame = compute_emissions(model, waveform, device)
    # Ajouter la colonne '*' aux émissions
    star_col = torch.full((emission.size(0), emission.size(1), 1), STAR_LOGPROB, dtype=emission.dtype)
    em_star = torch.cat([emission, star_col], dim=-1)

    targets = torch.tensor([target_ids], dtype=torch.int32)
    aligned_tokens, token_scores = torchaudio.functional.forced_align(
        em_star, targets, blank=0
    )
    # Convertir en spans fusionnés (1 span par élément de target_ids)
    token_spans = torchaudio.functional.merge_tokens(
        aligned_tokens[0], token_scores[0].exp()
    )

    if len(token_spans) != len(target_ids):
        raise RuntimeError(
            f"Nombre de spans ({len(token_spans)}) != target_ids ({len(target_ids)})"
        )

    aligned_words: list[dict] = []
    scores: list[float] = []

    for i, txt in enumerate(filtered_items):
        span_range = word_char_spans[i]
        if span_range is not None:
            s_tok, e_tok = span_range
            first_sp = token_spans[s_tok]
            last_sp = token_spans[e_tok - 1]
            # Petit ajustement : le 1er phonème CTC commence souvent 1 frame (20ms) avant le pic
            start_sec = round(max(0.0, (first_sp.start - 1) * sec_per_frame), 3)
            # La fin CTC s'arrête juste sur le pic de la dernière lettre ; +1 frame (20ms) laisse finir la consonne finale
            end_sec = round(min(duration, (last_sp.end + 1) * sec_per_frame), 3)
            char_scores = [token_spans[k].score for k in range(s_tok, e_tok) if token_spans[k].token != sep_id]
            if char_scores:
                scores.append(sum(char_scores) / len(char_scores))
            aligned_words.append({"start": start_sec, "end": end_sec, "text": txt})
        else:
            aligned_words.append({"start": None, "end": None, "text": txt})

    # Ancrer les tokens '[…]' sans durée propre
    for i, w in enumerate(aligned_words):
        if w["start"] is None:
            prev_end = next((aligned_words[j]["end"] for j in range(i - 1, -1, -1) if aligned_words[j]["end"] is not None), None)
            next_start = next((aligned_words[j]["start"] for j in range(i + 1, len(aligned_words)) if aligned_words[j]["start"] is not None), None)
            t_anchor = next_start if next_start is not None else (prev_end if prev_end is not None else 0.0)
            w["start"] = t_anchor
            w["end"] = t_anchor

    # Monotonie stricte (sans chevauchement)
    for i, w in enumerate(aligned_words):
        if w["end"] < w["start"]:
            w["end"] = w["start"]
        if i > 0 and w["start"] < aligned_words[i - 1]["end"]:
            mid = round((w["start"] + aligned_words[i - 1]["end"]) / 2, 3)
            aligned_words[i - 1]["end"] = mid
            w["start"] = mid

    elapsed = time.time() - t0
    durations = [w["end"] - w["start"] for w in aligned_words if w["end"] > w["start"]]
    stats = {
        "duration_sec": round(duration, 2),
        "elapsed_sec": round(elapsed, 2),
        "words": len(aligned_words),
        "removed_page_nums": removed_page_nums,
        "avg_score": round(sum(scores) / len(scores), 3) if scores else 0.0,
        "short_words_lt30ms": sum(1 for d in durations if d < 0.03),
        "long_words_gt2s": sum(1 for d in durations if d > 2.0),
    }
    return aligned_words, stats


def print_comparison(old_words: list[dict], new_words: list[dict], limit: int = 25):
    print(f"\n{'MOT':<22} | {'ANCIEN (Whisper)':<22} | {'NOUVEAU (W2V2 EN)':<22} | {'DIFF DÉBUT'}")
    print("─" * 86)
    n = min(limit, len(old_words), len(new_words))
    for i in range(n):
        ow = old_words[i]
        nw = new_words[i]
        old_dur = ow["end"] - ow["start"]
        new_dur = nw["end"] - nw["start"]
        diff = nw["start"] - ow["start"]
        print(
            f"{nw['text']:<22} | "
            f"{ow['start']:6.2f}→{ow['end']:6.2f} ({old_dur:4.2f}s) | "
            f"{nw['start']:6.2f}→{nw['end']:6.2f} ({new_dur:4.2f}s) | "
            f"{diff:+.2f}s"
        )


def main():
    parser = argparse.ArgumentParser(description="Alignement forcé CTC anglais (Wav2Vec2) pour Diclo")
    parser.add_argument("--audio", help="Chemin d'un fichier audio unique")
    parser.add_argument("--json", help="Chemin du JSON existant contenant les mots")
    parser.add_argument("--out", help="Chemin du JSON de sortie")
    parser.add_argument("--compare", action="store_true", help="Affiche un comparatif avant/après")
    parser.add_argument("--batch-ccinp", action="store_true", help="Régénère toute la banque CC-INP (134 textes)")
    parser.add_argument("--device", default="auto", choices=["auto", "mps", "cpu"])
    parser.add_argument("--keep-page-numbers", action="store_true", help="Ne pas supprimer les N/140 de fin")
    args = parser.parse_args()

    if args.device == "auto":
        device = torch.device("mps" if torch.backends.mps.is_available() else "cpu")
    else:
        device = torch.device(args.device)

    print(f"Chargement de WAV2VEC2_ASR_BASE_960H sur {device}…")
    t_load = time.time()
    bundle = torchaudio.pipelines.WAV2VEC2_ASR_BASE_960H
    model = bundle.get_model().to(device)
    model.eval()
    label_to_id = {c: i for i, c in enumerate(bundle.get_labels())}
    print(f"Modèle prêt en {time.time() - t_load:.1f}s.")

    if args.batch_ccinp:
        src_dir = Path("Fichiers audio/cc-inp 2026 annales anglais")
        web_dir = Path("webapp/audio/cc-inp")
        web_dir.mkdir(parents=True, exist_ok=True)
        mp3_files = sorted(
            src_dir.glob("*.mp3"),
            key=lambda p: int(p.stem) if p.stem.isdigit() else 999999,
        )
        print(f"Traitement par lot de {len(mp3_files)} fichiers CC-INP…")
        t_all = time.time()
        low_conf = []
        for idx, mp3_path in enumerate(mp3_files, 1):
            json_path = mp3_path.with_suffix(".json")
            if not json_path.exists():
                print(f"[{idx}/{len(mp3_files)}] ⚠ JSON manquant pour {mp3_path.name}, ignoré.")
                continue
            with open(json_path, "r", encoding="utf-8") as f:
                old_words = json.load(f)
            new_words, stats = align_lesson(
                str(mp3_path),
                old_words,
                model,
                label_to_id,
                device,
                strip_page_numbers=not args.keep_page_numbers,
            )
            for dest in (json_path, web_dir / json_path.name):
                with open(dest, "w", encoding="utf-8") as f:
                    json.dump(new_words, f, indent=2, ensure_ascii=False)
            flag = ""
            if stats["avg_score"] < 0.70 or stats["long_words_gt2s"] > 2:
                flag = " ⚠ À VÉRIFIER"
                low_conf.append((mp3_path.stem, stats))
            print(
                f"[{idx:3d}/{len(mp3_files)}] Texte {mp3_path.stem:>3s} | "
                f"{stats['words']:3d} mots | score={stats['avg_score']:.3f} | "
                f"<30ms:{stats['short_words_lt30ms']} >2s:{stats['long_words_gt2s']} | "
                f"{stats['elapsed_sec']:.1f}s{flag}"
            )
        print(f"\nTerminé en {time.time() - t_all:.1f}s.")
        if low_conf:
            print(f"⚠ {len(low_conf)} texte(s) à vérifier :")
            for stem, st in low_conf:
                print(f"  - Texte {stem}: {st}")
        return

    if not args.audio or not args.json:
        parser.error("Spécifiez --audio et --json, ou --batch-ccinp.")

    with open(args.json, "r", encoding="utf-8") as f:
        old_words = json.load(f)

    new_words, stats = align_lesson(
        args.audio,
        old_words,
        model,
        label_to_id,
        device,
        strip_page_numbers=not args.keep_page_numbers,
    )
    print(f"\nStats : {stats}")
    if args.compare:
        old_clean = [w for w in old_words if not (not args.keep_page_numbers and PAGE_NUM_RE.match(w["text"].strip()))]
        print_comparison(old_clean, new_words, limit=30)
        print("\n--- 12 derniers mots ---")
        print_comparison(old_clean[-12:], new_words[-12:], limit=12)
    if args.out:
        with open(args.out, "w", encoding="utf-8") as f:
            json.dump(new_words, f, indent=2, ensure_ascii=False)
        print(f"\nÉcrit dans {args.out}")


if __name__ == "__main__":
    main()
