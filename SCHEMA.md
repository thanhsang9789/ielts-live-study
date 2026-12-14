# Hai Quach IELTS — Content & Asset Schema Guide

This repository uses a **file-based JSON + static media architecture**. Adding new practice tests, audio tracks, Writing charts, or Vocabulary packs never requires editing JavaScript or HTML.

## Quick Workflow: Adding New Assets

1. Drop your new `.json` file into the matching folder under `content/` (use the `_template.json` inside each folder as a starting point).
2. If your test uses media:
   - Place Listening / Dictation `.mp3` files in `assets/audio/listening/`
   - Place Writing Task 1 `.png` / `.jpg` / `.svg` charts in `assets/images/writing/`
3. Rebuild the index locally (optional — GitHub Actions also runs this automatically on every push):
   ```bash
   python scripts/build_manifest.py --strict
   ```
4. Commit and push to GitHub. GitHub Actions automatically publishes your new tests to GitHub Pages.

> **Tip:** You can also create or import tests directly inside the website using **Đề của tôi (Asset Studio)** in the left sidebar, preview them immediately, and click **Export JSON** to save them into `content/`.

---

## Folder Map

| Skill / Feature | JSON Folder | Media Folder |
|---|---|---|
| Speaking Part 1 | `content/speaking/part1/*.json` | — |
| Speaking Part 2 (Cue Cards + linked Part 3) | `content/speaking/part2/*.json` | — |
| Speaking Part 3 | `content/speaking/part3/*.json` | — |
| Speaking Full Mock Papers | `content/speaking/papers/*.json` | — |
| Reading Test Sets (Full Tests & Passages) | `content/reading/sets/*.json` | — |
| Listening Test Sets (Full Tests & Sections) | `content/listening/sets/*.json` | `assets/audio/listening/*.mp3` |
| Writing Task 1 | `content/writing/task1/*.json` | `assets/images/writing/*.svg\|.png` |
| Writing Task 2 | `content/writing/task2/*.json` | — |
| Writing Two-Task (60 min) | `content/writing/two-task/*.json` | `assets/images/writing/*` |
| Listening Dictation | `content/dictation/sets/*.json` | `assets/audio/listening/*.mp3` |
| Vocabulary Packs | `content/vocab/packs/*.json` | — |

---

## Supported Reading & Listening Question Group Types

Inside any `questionGroups` array:
- `"tfng"` — True / False / Not Given
- `"ynng"` — Yes / No / Not Given
- `"mcq"` — Single Multiple Choice (radio buttons, `options: ["A. ...", "B. ...", ...]`)
- `"mcq_multi"` — Multi-Select MCQ (`maxSelect: 2`, `answer: ["A", "C"]`)
- `"matching"` — Dropdown Matching (Headings, Names, Features, Map labels; supply `options: ["A", "B", ...]`)
- `"completion"` — Inline Gap-Fill Notes / Summary / Form / Table Completion. Use `{{1}}`, `{{2}}` inside `template` HTML and match each number in `items` with `answer` (string or array of accepted variants like `["20", "twenty"]`).

---

## Open-Source Content Attribution

- Architecture & inline `{{n}}` gap-fill pattern inspired by open-source IELTS practice projects (`aknahin/ielts-on-computer`, `Leamon-Lee/IELTS-Desk`, `LuchoBazz/ielts-ai-dataset` [CC BY 4.0]).
- All starter passages, listening scripts, charts, speaking prompts, and vocabulary packs shipped in this repository are original study assets created for personal IELTS preparation.
