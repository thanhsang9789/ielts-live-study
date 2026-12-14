#!/usr/bin/env python3
"""
Hai Quach IELTS — Authentic British/Australian Listening & Dictation MP3 Audio Generator
Uses Microsoft Edge Neural TTS (`edge-tts`) to synthesize multi-speaker Listening section MP3s
and records accurate sentence timestamps into the matching `content/dictation/sets/*.json` files.
"""

from __future__ import annotations

import asyncio
import json
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
LISTENING_PACK = ROOT / "content" / "listening" / "sets" / "starter-pack-01.json"
DICTATION_DIR = ROOT / "content" / "dictation" / "sets"


async def synth_line_bytes(text: str, voice: str) -> tuple[bytes, float]:
    """Synthesize a single spoken line and return (mp3_bytes, duration_seconds)."""
    comm = edge_tts.Communicate(text=text, voice=voice, rate="-4%")
    chunks: list[bytes] = []
    max_end_ticks = 0
    async for msg in comm.stream():
        if msg["type"] == "audio":
            chunks.append(msg["data"])
        elif msg["type"] in ("WordBoundary", "SentenceBoundary"):
            end_ticks = msg.get("offset", 0) + msg.get("duration", 0)
            if end_ticks > max_end_ticks:
                max_end_ticks = end_ticks

    audio_bytes = b"".join(chunks)
    # 1 tick = 100 nanoseconds => 10_000_000 ticks per second
    if max_end_ticks > 0:
        duration_sec = max_end_ticks / 10_000_000.0 + 0.35
    else:
        # Fallback estimate for 48kbps MP3 (6000 bytes/sec)
        duration_sec = max(1.5, len(audio_bytes) / 6000.0)
    return audio_bytes, duration_sec


async def build_section_audio(sec: dict) -> None:
    audio_rel = sec["audio"].lstrip("./")
    out_path = ROOT / audio_rel
    out_path.parent.mkdir(parents=True, exist_ok=True)

    combined = bytearray()
    sentences_meta = []
    cursor = 0.0

    print(f"Synthesizing Section {sec['number']} -> {audio_rel} ...")
    for idx, line in enumerate(sec["transcript"]):
        mp3_bytes, dur = await synth_line_bytes(line["text"], line["voice"])
        start_t = round(cursor, 2)
        cursor += dur
        end_t = round(cursor, 2)
        combined.extend(mp3_bytes)
        sentences_meta.append({
            "id": idx + 1,
            "speaker": line["speaker"],
            "start": start_t,
            "end": end_t,
            "text": line["text"]
        })

    out_path.write_bytes(bytes(combined))
    size_kb = out_path.stat().st_size / 1024
    print(f"  Saved {audio_rel} ({size_kb:.1f} KB, ~{cursor:.1f}s, {len(sentences_meta)} lines)")

    # Update matching dictation JSON with exact synced timestamps
    dict_path = DICTATION_DIR / f"dictation-s{sec['number']}.json"
    if dict_path.exists():
        dict_data = json.loads(dict_path.read_text(encoding="utf-8"))
        dict_data["sentences"] = sentences_meta
        dict_path.write_text(json.dumps(dict_data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


async def main() -> None:
    pack = json.loads(LISTENING_PACK.read_text(encoding="utf-8"))
    for sec in pack["sections"]:
        await build_section_audio(sec)
    print("All Listening & Dictation MP3 audio tracks generated successfully!")


if __name__ == "__main__":
    asyncio.run(main())
