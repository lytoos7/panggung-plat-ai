<img src="logo.png" width="110" align="left" alt="Panggung Plat AI logo">

# Panggung Plat AI

**Turn any story into a cinematic story video** — a production skill for AI agents that builds documentary-class story videos from AI-generated illustration plates, brought to life by a virtual camera. No paid AI video models, no hand-drawn vector art.

![Preview frame](poster.jpg)

## Watch the previews

Rendered from a single deterministic HTML composition, in all three official formats:

- [9:16 vertical (1080x1920)](pratinjau.mp4) — Reels, Shorts, TikTok
- [16:9 landscape (1920x1080)](pratinjau-16x9.mp4) — YouTube, Facebook
- [1:1 square (1080x1080)](pratinjau-1x1.mp4) — Instagram / Facebook feed

Sample episode: *Sultan Indragiri*, from the Nusantara Untold series.

## How it works

1. **Production choices up front** — genre, narration language (Indonesian, English, Malaysian Malay), format, and your channel name as the on-screen brand.
2. **Narration package** — verified facts, a viral script structure (extreme claim first, curiosity ladder, debate question at the end), and ready-to-paste AI Studio style instructions per language.
3. **Audio pipeline (scripted)** — per-segment spectrum QC, 0.28s-gap joining, two-pass loudnorm to -14 LUFS, automatic karaoke subtitle timing.
4. **AI plates** — one character reference for consistency, then scene plates per segment in your chosen format.
5. **Deterministic composition** — one HTML stage with `renderFrame(t)`: virtual camera moves, word-by-word hook slam, fact chips that always fit their panel, karaoke subtitles, and a branded debate card.
6. **Capture and render (scripted)** — portable frame capture with resume, then an FFmpeg render (CRF 23, yuv420p, faststart) ready to upload.

## Get the full package

This repository is the **public showcase**. The complete product — the full SKILL.md guide, the clean episode template, all production scripts (`audio-build.cjs`, `capture.cjs`, `render.cjs`), and a complete worked example with assets and fonts — is sold as a one-time purchase:

**[Buy Panggung Plat AI on Agensi — USD 9.99](https://www.agensi.io/skills/panggung-plat-ai-turn-any-story-into-a-cinematic-story-video)**

Buyers may monetize every video they render with it, without royalties. The package itself is licensed under a commercial digital product license (redistribution and resale of the package are not permitted).

## About the maker

Built and used daily by **Lytoos**, creator of the Nusantara Untold (YouTube), Sejarah Dunia, and Tahukah Kamu? story-video series. Every hard rule in the system was earned from a real production failure, and the package is maintained against those lessons.
