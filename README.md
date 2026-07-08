# GoetheForge B1 — Goethe/OSD Zertifikat B1 Vorbereitung

An interactive web application for German B1 exam preparation (Goethe/OSD Zertifikat B1 — Sprechen & Schreiben).

## Features

- **67 Themes** with pro/contra arguments (Deutsch/Indonesia)
- **Presentation Builder** — interactive 5-slide practice tool for Sprechen Teil 2
- **Spaced Repetition Engine** — SM-2 algorithm based review system
- **Flashcard System** — with flip animations and keyboard shortcuts
- **Vocabulary Trainer** — article-color-coded (der/die/das)
- **Redemittel Master List** — searchable, grouped by function
- **Quiz Mode** — exercises derived from content
- **Voice Recorder** — practice speaking with in-browser recording
- **Progress Tracking** — per-module completion with streak tracking
- **Dark Mode** — full dark theme support
- **Mobile-First** — responsive design for iPad/phone study

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4
- **State:** React hooks + Zustand (with localStorage persistence)
- **Icons:** Custom hand-crafted SVG icons
- **Data:** Statically typed TypeScript data files (no backend)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Content Source

All content is transcribed from `MASTER_VOLLSTANDIG_B1_DIVO.md` into typed TypeScript data files in `src/data/`:

- `types.ts` — TypeScript interfaces for the domain model
- `themes.ts` — 67 themes with Vorteile/Nachteile arguments
- `redemittel.ts` — Complete Redemittel for Sprechen & Schreiben
- `vocabulary.ts` — Thematic vocabulary (7 categories)
- `connectors.ts` — Konnektoren & Ubergange
- `scenarios.ts` — Planning scenarios, presentation topics, letter topics
- `presentation-template.ts` — Example presentation template

## Design System

- **Background:** `#F5F3EE` (warm off-white paper)
- **Primary:** `#1D9E75` (green)
- **Article Colors:**
  - `der` (maskulin) → `#185FA5` (blue)
  - `die` (feminin) → `#993556` (red)
  - `das` (neutrum) → `#3B6D11` (green)

## Spaced Repetition

Based on the SM-2 algorithm (like Anki):
- Review intervals: +1 → +3 → +7 → +14 → +30 days
- Self-rating: Again / Hard / Good / Easy
- Ease factor adjustment per item
- All state persisted in localStorage

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Dashboard
│   ├── themen/            # Themes Explorer
│   ├── sprechen/          # Speaking module
│   ├── schreiben/         # Writing module
│   ├── wortschatz/        # Vocabulary trainer
│   ├── redemittel/        # Redemittel master list
│   └── review/            # Spaced repetition session
├── components/
│   ├── ui/               # Custom icons, base UI
│   ├── layout/           # Navbar, Footer, ThemeProvider
│   └── features/         # Flashcard, Timer, VoiceRecorder, etc.
├── data/                  # Typed content data files
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities
└── store/                 # Zustand stores
```

## License

Private — built for Divo Khairul Rahim Tarjono's B1 exam preparation.
