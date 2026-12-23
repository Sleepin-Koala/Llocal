# Llora (inspired by [Sonora](https://github.com/sonorahq/sonora) and [Nora](https://github.com/Sandakan/Nora))

A lightweight, local-first desktop music player built with **Tauri v2**, **React**, **TypeScript**, and a **Rust** audio & metadata engine.

> Built as a hands-on learning project focused on clean architecture, Rust audio/database fundamentals, and customizable visual themes.

---

## Features

- **Native Rust Audio Engine (`rodio`)** — Pure-Rust playback supporting `mp3`, `flac`, `wav`, `ogg`, and `m4a` with play/pause, stop, queue navigation, perceptual volume scaling, and live playback position tracking.
- **Fast Local Library Indexing (`walkdir` + `lofty` + `rusqlite`)** — Recursively scans your music folder, extracts track tags (`title`, `artist`, `album`, `album_artist`, `duration`), deduplicates album artwork on disk, and stores metadata in a local SQLite database.
- **Focused Views** — Browse by **Library** (track table), **Albums**, **Artists**, or **Search** across songs, albums, and artists in real time.
- **Synced Lyrics & Shareable Lyric Cards** — Parses ID3v2 `SYLT` synchronized lyrics in Rust (`lofty`), glides smoothly to the active line via `requestAnimationFrame` easing, and lets you highlight any lyric to customize and export a Spotify-style PNG card (via HTML5 `<canvas>`) or copy it to clipboard.
- **Keyboard Controls** — Control playback with `Space` (play/pause) and `ArrowLeft` / `ArrowRight` (previous/next track), plus media keys.
- **Themeable UI (`Midnight` & extensible CSS tokens)** — Warm dark surfaces (`#111110` / `#191918`), amber accents (`#d5a66b`), `Manrope` + `IBM Plex Mono` typography, and a **Settings** view ready for custom `[data-theme]` palettes.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Desktop Shell** | [Tauri v2](https://v2.tauri.app/) |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS v4, Zustand, React Router, Lucide Icons |
| **Backend (Rust)** | `rodio` (audio playback), `lofty` (audio tag, artwork & `SYLT` parsing), `rusqlite` (SQLite), `walkdir`, `serde`, `image` |

---

## Project Structure

```text
.
├── src/                        # React + TypeScript frontend
│   ├── components/
│   │   ├── LibraryView/        # Folder picker, scan loader, and track table
│   │   ├── AlbumsView/         # Album grid grouped from library tracks
│   │   ├── ArtistsView/        # Artist grid with album/track counts
│   │   ├── SearchView/         # Live search across songs, albums, and artists
│   │   ├── LyricsView/         # Synced lyrics viewer & ShareLyricsCard PNG studio
│   │   ├── SettingsView/       # Theme switcher
│   │   ├── Playerbar/          # TrackInfo, mainControls, leftControls, progressBar, VolumeExtra
│   │   ├── Sidebar.tsx
│   │   └── Topbar.tsx
│   ├── services/               # Tauri IPC wrapper (AudioPlayer.ts) & action handlers
│   ├── stores/                 # Zustand stores (playerStore, music, core)
│   ├── styles/                 # Tailwind v4 theme tokens & global styles
│   └── utils/                  # Formatters, album grouping, perceptual volume curve
└── src-tauri/                  # Rust backend
    └── src/
        ├── engine/             # Audio playback & player status commands (rodio)
        ├── database/           # SQLite schema, track queries, album inserts
        ├── utils/              # Folder scanner, metadata extractor, & SYLT lyrics parser
        ├── cache/              # App data directory helpers
        ├── type.rs             # Shared Rust structs & AudioState
        └── lib.rs              # Tauri builder & command registration
```

---

## Getting Started

### Prerequisites

- **Node.js** & **pnpm**
- **Rust** toolchain (`rustup`, `cargo`)
- **Tauri v2 system dependencies** (e.g., WebKitGTK / build essentials on Linux — see the [Tauri Prerequisites Guide](https://v2.tauri.app/start/prerequisites/))

### Run in Development

```bash
# Install frontend dependencies
pnpm install

# Start Vite + Tauri desktop app
pnpm tauri dev
```

### Build for Production

```bash
pnpm tauri build
```

Built installers/binaries will be output in `src-tauri/target/release/bundle/`.
