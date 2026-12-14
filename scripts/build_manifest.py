#!/usr/bin/env python3
"""
Hai Quach IELTS — Content Manifest Builder & Schema Validator

Scans `content/` directories, validates all JSON study assets (skipping `_template.json`),
verifies referenced audio/image files exist on disk, and generates `content/manifest.json`.

Usage:
    python scripts/build_manifest.py
    python scripts/build_manifest.py --strict
"""

from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT_DIR = ROOT / "content"
MANIFEST_PATH = CONTENT_DIR / "manifest.json"


def load_json_folder(folder: Path, errors: list[str], seen_ids: set[str]) -> list[dict]:
    """Load all .json files in a folder (excluding _template.json), preserving sorted order."""
    items: list[dict] = []
    if not folder.exists():
        return items

    for path in sorted(folder.glob("*.json")):
        if path.name.startswith("_"):
            continue
        rel_path = path.relative_to(ROOT).as_posix()
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except Exception as exc:
            errors.append(f"[JSON ERROR] {rel_path}: {exc}")
            continue

        item_id = data.get("id")
        if not item_id:
            errors.append(f"[SCHEMA ERROR] {rel_path}: missing required 'id' field")
            continue
        if item_id in seen_ids:
            errors.append(f"[DUPLICATE ID] {rel_path}: duplicate id '{item_id}'")
            continue
        seen_ids.add(item_id)

        # Verify optional media paths if referenced
        for media_key in ("audio", "image", "chartImage"):
            media_val = data.get(media_key)
            if media_val and not str(media_val).startswith(("http://", "https://", "data:")):
                media_path = (ROOT / media_val.lstrip("./")).resolve()
                if not media_path.exists():
                    errors.append(f"[MISSING ASSET] {rel_path}: '{media_val}' not found on disk")

        # Check nested audio in listening sections or dictation lines
        for sec in data.get("sections", []):
            sec_audio = sec.get("audio")
            if sec_audio and not str(sec_audio).startswith(("http://", "https://", "data:")):
                if not (ROOT / sec_audio.lstrip("./")).resolve().exists():
                    errors.append(f"[MISSING ASSET] {rel_path}: section audio '{sec_audio}' not found")

        data["_file"] = rel_path
        items.append(data)

    return items


def build_manifest(strict: bool = False) -> int:
    errors: list[str] = []
    seen_ids: set[str] = set()

    speaking_p1 = load_json_folder(CONTENT_DIR / "speaking" / "part1", errors, seen_ids)
    speaking_p2 = load_json_folder(CONTENT_DIR / "speaking" / "part2", errors, seen_ids)
    speaking_p3 = load_json_folder(CONTENT_DIR / "speaking" / "part3", errors, seen_ids)
    speaking_papers = load_json_folder(CONTENT_DIR / "speaking" / "papers", errors, seen_ids)

    reading_sets = load_json_folder(CONTENT_DIR / "reading" / "sets", errors, seen_ids)
    listening_sets = load_json_folder(CONTENT_DIR / "listening" / "sets", errors, seen_ids)

    writing_t1 = load_json_folder(CONTENT_DIR / "writing" / "task1", errors, seen_ids)
    writing_t2 = load_json_folder(CONTENT_DIR / "writing" / "task2", errors, seen_ids)
    writing_two = load_json_folder(CONTENT_DIR / "writing" / "two-task", errors, seen_ids)

    dictation_sets = load_json_folder(CONTENT_DIR / "dictation" / "sets", errors, seen_ids)
    vocab_packs = load_json_folder(CONTENT_DIR / "vocab" / "packs", errors, seen_ids)

    # Count items for top skill bar badges
    reading_count = sum(1 + len(s.get("passages", [])) for s in reading_sets)
    listening_count = sum(1 + len(s.get("sections", [])) for s in listening_sets)
    writing_count = len(writing_t1) + len(writing_t2) + len(writing_two)
    speaking_count = len(speaking_p1) + len(speaking_p2) + len(speaking_p3) + len(speaking_papers)
    vocab_word_count = sum(len(p.get("words", [])) for p in vocab_packs)

    manifest = {
        "brand": "Hai Quach IELTS",
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "counts": {
            "reading": reading_count,
            "listening": listening_count,
            "writing": writing_count,
            "speaking": speaking_count,
            "speakingPapers": len(speaking_papers),
            "dictation": len(dictation_sets),
            "vocabWords": vocab_word_count,
        },
        "speaking": {
            "part1": [
                {
                    "id": x["id"],
                    "topic": x["topic"],
                    "cycle": x.get("cycle", "Q3-2026"),
                    "category": x.get("category", "General"),
                    "questionCount": len(x.get("questions", [])),
                    "file": x["_file"],
                }
                for x in speaking_p1
            ],
            "part2": [
                {
                    "id": x["id"],
                    "topic": x["topic"],
                    "cycle": x.get("cycle", "Q3-2026"),
                    "category": x.get("category", "General"),
                    "linkedPart3Count": len(x.get("part3FollowUps", [])),
                    "file": x["_file"],
                }
                for x in speaking_p2
            ],
            "part3": [
                {
                    "id": x["id"],
                    "topic": x["topic"],
                    "cycle": x.get("cycle", "Q3-2026"),
                    "category": x.get("category", "General"),
                    "questionCount": len(x.get("questions", [])),
                    "file": x["_file"],
                }
                for x in speaking_p3
            ],
            "papers": [
                {
                    "id": x["id"],
                    "title": x["title"],
                    "cycle": x.get("cycle", "Q3-2026"),
                    "difficulty": x.get("difficulty", "Band 6.5–8.0"),
                    "part1Topic": x.get("part1", {}).get("topic", ""),
                    "part2Topic": x.get("part2", {}).get("topic", ""),
                    "file": x["_file"],
                }
                for x in speaking_papers
            ],
        },
        "reading": [
            {
                "id": x["id"],
                "title": x["title"],
                "set": x.get("set", "Starter Pack"),
                "category": x.get("category", "Academic"),
                "durationMinutes": x.get("durationMinutes", 60),
                "totalQuestions": x.get("totalQuestions", 40),
                "questionTypes": x.get("questionTypes", []),
                "passages": [
                    {
                        "id": p["id"],
                        "number": p["number"],
                        "title": p["title"],
                        "durationMinutes": p.get("durationMinutes", 20),
                        "questionRange": p.get("questionRange", ""),
                        "questionTypes": p.get("questionTypes", []),
                    }
                    for p in x.get("passages", [])
                ],
                "file": x["_file"],
            }
            for x in reading_sets
        ],
        "listening": [
            {
                "id": x["id"],
                "title": x["title"],
                "set": x.get("set", "Starter Pack"),
                "category": x.get("category", "Academic"),
                "durationMinutes": x.get("durationMinutes", 40),
                "totalQuestions": x.get("totalQuestions", 40),
                "questionTypes": x.get("questionTypes", []),
                "sections": [
                    {
                        "id": s["id"],
                        "number": s["number"],
                        "title": s["title"],
                        "durationMinutes": s.get("durationMinutes", 10),
                        "questionRange": s.get("questionRange", ""),
                        "questionTypes": s.get("questionTypes", []),
                        "audio": s.get("audio", ""),
                    }
                    for s in x.get("sections", [])
                ],
                "file": x["_file"],
            }
            for x in listening_sets
        ],
        "writing": {
            "task1": [
                {
                    "id": x["id"],
                    "task": 1,
                    "title": x["title"],
                    "year": x.get("year", 2026),
                    "essayType": x.get("essayType", "Bar Chart"),
                    "topic": x.get("topic", "General"),
                    "durationMinutes": x.get("durationMinutes", 20),
                    "minWords": x.get("minWords", 150),
                    "chartImage": x.get("chartImage", ""),
                    "sampleCount": len(x.get("samples", [])),
                    "file": x["_file"],
                }
                for x in writing_t1
            ],
            "task2": [
                {
                    "id": x["id"],
                    "task": 2,
                    "title": x["title"],
                    "year": x.get("year", 2026),
                    "essayType": x.get("essayType", "Opinion"),
                    "topic": x.get("topic", "General"),
                    "durationMinutes": x.get("durationMinutes", 40),
                    "minWords": x.get("minWords", 250),
                    "sampleCount": len(x.get("samples", [])),
                    "file": x["_file"],
                }
                for x in writing_t2
            ],
            "twoTask": [
                {
                    "id": x["id"],
                    "title": x["title"],
                    "year": x.get("year", 2026),
                    "durationMinutes": x.get("durationMinutes", 60),
                    "task1Title": x.get("task1", {}).get("title", ""),
                    "task2Title": x.get("task2", {}).get("title", ""),
                    "file": x["_file"],
                }
                for x in writing_two
            ],
        },
        "dictation": [
            {
                "id": x["id"],
                "title": x["title"],
                "set": x.get("set", "Listening Starter"),
                "sectionCount": x.get("sectionCount", 1),
                "sentenceCount": len(x.get("sentences", [])),
                "accent": x.get("accent", "British English"),
                "audio": x.get("audio", ""),
                "file": x["_file"],
            }
            for x in dictation_sets
        ],
        "vocab": [
            {
                "id": x["id"],
                "topic": x["topic"],
                "topicVi": x.get("topicVi", x["topic"]),
                "level": x.get("level", "Band 7.0+"),
                "wordCount": len(x.get("words", [])),
                "file": x["_file"],
            }
            for x in vocab_packs
        ],
    }

    CONTENT_DIR.mkdir(parents=True, exist_ok=True)
    MANIFEST_PATH.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    print(f"Generated {MANIFEST_PATH.relative_to(ROOT).as_posix()}")
    print(f"  Reading items   : {reading_count}")
    print(f"  Listening items : {listening_count}")
    print(f"  Writing prompts : {writing_count}")
    print(f"  Speaking items  : {speaking_count} ({len(speaking_papers)} full papers)")
    print(f"  Dictation sets  : {len(dictation_sets)}")
    print(f"  Vocab words     : {vocab_word_count}")

    if errors:
        print(f"\nFound {len(errors)} validation issue(s):")
        for err in errors:
            print(f"  - {err}")
        if strict:
            return 1
    else:
        print("Validation passed with 0 errors.")

    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Build Hai Quach IELTS content manifest.")
    parser.add_argument("--strict", action="store_true", help="Exit with code 1 on any schema/asset error.")
    args = parser.parse_args()
    return build_manifest(strict=args.strict)


if __name__ == "__main__":
    sys.exit(main())
