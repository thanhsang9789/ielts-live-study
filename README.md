# Hai Quach IELTS

A personal, local-first, zero-build **IELTS 4-Skill Study Platform** inspired by `ielmate.com`, hosted on GitHub Pages.

## Features
- **Speaking (`?skill=speaking&part=1|2|3` & `?view=paper`)**: Two-pane topic bank, cue cards with 1-min prep / 2-min talk timers & linked Part 3 follow-ups, dark-charcoal exam runner, live mic soundcheck + `MediaRecorder` voice recording/playback/download, examiner TTS voice, and Band 7.5+ sample answers.
- **Reading (`?skill=reading`)**: Resizable split-pane passage + questions, Exam vs. Practice mode modal, passage text highlighting, font-size control, 3-level Focus Mode, instant scoring + IELTS band calculator + explanations.
- **Listening (`?skill=listening`)**: Custom audio player (`0.7x–1.5x` speed, seek, volume), authentic British/Australian starter MP3 tracks, section & full-test modes, transcript reveal after submission.
- **Writing (`?skill=writing`)**: Task 1 SVG academic charts & Task 2 essay prompts, bilingual (`VI`/`EN`) checkable Outline assistant (`Chèn ý vào bài`), dual-mode editor (**Scaffolded Template Mode** vs. **Free-Form Mode**), live word counter, Band 7–8.5 sample essays, and optional BYOK AI feedback.
- **Dictation**: Sentence-by-sentence Listening dictation trainer with word-level diff checking.
- **Vocabulary Notebook + Floating Vocab Bar**: Bottom quick-review bar, searchable Band 7–8.5 library, personal notebook, and flashcard SRS (`Chưa nhớ` / `Đã nhớ`).
- **Mock Test & 4-Skill Simulation**: Solo Reading/Listening mocks + continuous 4-skill exam mode.
- **Personal Analytics & Asset Studio (`Đề của tôi`)**: Track band scores locally (`localStorage` + JSON export/import), and create/export new JSON tests for all 4 skills right in the browser.

## Run Locally

No Node.js or build step required — just Python 3:

```bash
python scripts/build_manifest.py --strict
python -m http.server 8080
```

Then open `http://localhost:8080/?skill=speaking&part=1`.

## Adding Your Own Study Assets

See [SCHEMA.md](./SCHEMA.md) for the exact folder layout and JSON templates. Any new JSON/MP3/PNG files pushed to `main` are automatically indexed and deployed to GitHub Pages via `.github/workflows/deploy-pages.yml`.
