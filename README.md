# AI Video Editor

**A local-first, AI-powered video production workspace for Antigravity and coding agents.**

**AI Video Editor** combines 11 specialized Agent Skills with local CLI tools—**FFmpeg**, **Whisper**, **Kokoro TTS**, **yt-dlp**, **HyperFrames**, **Anidoodle**, **Huashu Art Motion**, and **Brag**—into one reusable environment. It supports **faceless videos**, **face-cam / presenter videos**, **existing footage**, **voiceover-based videos** (AI or human-recorded), and **short-form vertical content** (`9:16` Reels, YouTube Shorts, TikTok) as well as landscape (`16:9`) and square (`1:1`) formats.

> [!NOTE]
> Read [AGENTS.md](AGENTS.md) if you are an AI agent operating in this workspace. It contains the verified paths, concurrency limits, and preservation rules for this machine.

---

## Table of Contents

- [Supported Video Formats & Use Cases](#supported-video-formats--use-cases)
- [Core Tools & Engines](#core-tools--engines)
- [Installed Agent Skills (11 Skills)](#installed-agent-skills-11-skills)
- [When to Use Each Skill](#when-to-use-each-skill)
- [Project Folder Structure](#project-folder-structure)
- [Hardware Requirements](#hardware-requirements)
- [Installation Guide](#installation-guide)
  - [Windows Setup (Primary / Verified)](#windows-setup-primary--verified)
  - [Linux & macOS Compatibility](#linux--macos-compatibility)
  - [Installation Profiles: Basic, Full & Custom](#installation-profiles-basic-full--custom)
- [Verification Commands](#verification-commands)
- [End-to-End Production Workflow](#end-to-end-production-workflow)
- [Configuration](#configuration)
- [Example Prompts](#example-prompts)
- [Troubleshooting](#troubleshooting)
- [Security & Copyright Precautions](#security--copyright-precautions)
- [Licensing & Attribution](#licensing--attribution)

---

## Supported Video Formats & Use Cases

- **Faceless Videos:** Fully code-generated explainers, 3D/2D stories, survival guides, history maps, and true-crime shorts (`faceless-shorts`, `anidoodle`, `huashu-art-motion`).
- **Face-Cam & Presenter Videos:** Talking-head overlays, reaction/commentary framing, and presenter-composited scenes (`huashu-art-motion` presenter/frame compositing, `hyperframes` / `media-use` overlays, `style-sampling` Finance Explainer).
- **Existing Footage & Reference Media:** Import your own `.mp4`/`.mov` clips or download authorized reference media with `yt-dlp`, then apply color grades, vignettes, cutouts, or frame-by-frame reconstruction (`media-use`, `reverse-any-video`, `FFmpeg`).
- **Voiceover-Based Videos:** Generate free local AI voiceovers with **Kokoro TTS**, or bring your own `.m4a`/`.wav` recording and synchronize word-level captions automatically with **Whisper** (`words.py --audio`).
- **Short-Form Content:** Native `9:16` (`1080×1920`, 30 fps) workflows with platform-safe UI zones (keeping captions clear of Reels/Shorts/TikTok overlays) and fast MP4 delivery.

---

## Core Tools & Engines

| Tool | Role in Pipeline | Details / Notes |
|---|---|---|
| **FFmpeg & FFprobe** | Video editing, muxing, frame extraction, audio mixing, and final MP4 rendering | Verified `9.1-full_build-www.gyan.dev` on Windows. |
| **Whisper (`faster-whisper`)** | Local speech transcription and word-level caption synchronization | Uses `small.en` model cached in `~/.faceless-shorts/venv` (~0.5 GB). |
| **Kokoro TTS (`kokoro-onnx`)** | Free, local, offline AI voiceover generation | Installed in `~/.faceless-shorts/venv` (~340 MB voice model). |
| **yt-dlp** | Downloading authorized reference videos and audio tracks | Installed via `uv tool install yt-dlp` (isolated from project venv). |
| **HyperFrames** | HTML/CSS/GSAP-to-video engine with Studio preview, layout/contrast `check`, and deterministic rendering | CLI `0.10.10` (invoked via `npx` / `plugin-cli.mjs`). Needs Node.js `22.19+`, FFmpeg, Chrome. |
| **Anidoodle** | Code-drawn stills, drawing timelapses, 2D/3D films, and web animations in 32 styles with procedural music | Per-project scaffold (`esbuild`, `three`, `playwright-core`, `typescript`). |
| **Huashu Art Motion** | Artistic animation & explainer synthesis (36+ art styles, 16+ research recipes, 9 explainer grammars, anti-PPT QA) | Uses `uv`, Python, FFmpeg, Playwright. |
| **Brag & Brag Slim** | Turn a codebase or live website into a 15–25s launch video with music and share copy | `brag` uses HyperFrames; `brag-slim` uses local FFmpeg + Chrome directly. |

---

## Installed Agent Skills (11 Skills)

All skills live in `.agents/skills/` and are automatically discovered by Antigravity:

1. **`faceless-shorts`** — Narrated 9:16 vertical Shorts in 6 built-in styles (`deep-dive`, `night-file`, `inside-out`, `stick-story`, `paper-atlas`, `tall-tale`) using Kokoro TTS, `faster-whisper` word timings, headless Chrome capture, and FFmpeg.
2. **`hyperframes`** — Core HTML/CSS/GSAP-to-video composition contract, sub-compositions, Studio preview, and deterministic frame-by-frame rendering.
3. **`hyperframes-cli`** — Command reference and recovery guide for HyperFrames (`init`, `capture`, `lint`, `check`, `snapshot`, `timeline`, `preview`, `render`, `doctor`).
4. **`hyperframes-registry`** — Searchable catalog of ~450 editable HyperFrames blocks and components (transitions, overlays, lower thirds, kinetic type, UI/chat cards, charts, maps, 3D, camera moves).
5. **`media-use`** — Media resolution, audio mixing, background removal, color grading (`media-treatment`), local TTS/transcription, and optional HeyGen integration.
6. **`reverse-any-video`** — Rebuilds an authorized video frame-by-frame as an editable HyperFrames project *(requires HyperFrames Pro)*.
7. **`style-sampling`** — Creates new episodes in 5 proven channel templates (`collage-explainer`, `finance-explainer`, `animated-science-explainer`, `3d-brand-explainer`, `3d-true-crime`) *(requires HyperFrames Pro)*.
8. **`anidoodle`** — Code-drawn 2D/3D stills, timelapses, explainers, and scored films in 32 distinct artistic mediums.
9. **`huashu-art-motion`** — 36+ implemented art styles, 16+ research recipes, 9 explainer motion grammars (Vox, Kurzgesagt, 3Blue1Brown, Whiteboard, Finance, Storytime, Kinetic Type, Keynote UI, Presenter), plus `storyboard_lint.py` and `film_gate.py`/`deliver.py` QA gates.
10. **`brag`** — Converts a project repository or website into a polished 15–25s HyperFrames launch video with optional Kokoro narration (`--voice`).
11. **`brag-slim`** — Single-file launch video generator using tools already on the machine without HyperFrames or bundled assets.

---

## When to Use Each Skill

| Goal | Recommended Skill(s) |
|---|---|
| Narrated 9:16 "What if…?", mystery, survival, history, or storytime Short ($0 local) | `faceless-shorts` |
| SaaS / product launch video from your codebase or website | `brag` (full HyperFrames) or `brag-slim` (lightweight) |
| Custom HTML/GSAP motion graphics, UI/code demos, data charts, or interactive preview | `hyperframes` + `hyperframes-cli` + `hyperframes-registry` + `media-use` |
| Painterly, hand-drawn, or timelapse animations & scored films in 32 styles | `anidoodle` |
| Fine-art style transfer, long-scroll journeys, or Vox/3b1b/Whiteboard explainers | `huashu-art-motion` |
| Recreate an existing video frame-by-frame | `reverse-any-video` (HyperFrames Pro) or `huashu-art-motion` |
| Produce an episode in a preset creator style | `style-sampling` (HyperFrames Pro) |

---

## Project Folder Structure

```text
AI-Video-Editor/
├── .agents/
│   └── skills/               # 11 Antigravity-discovered skills
│       ├── anidoodle/
│       ├── brag/
│       ├── brag-slim/
│       ├── faceless-shorts/
│       ├── huashu-art-motion/
│       ├── hyperframes/
│       ├── hyperframes-cli/
│       ├── hyperframes-registry/
│       ├── media-use/
│       ├── reverse-any-video/
│       └── style-sampling/
├── .gitignore                # Excludes models, venvs, secrets, temp frames, renders
├── AGENTS.md                 # Central instructions & constraints for AI agents
└── README.md                 # Setup & user guide (this file)
```

> **Organization Rule:** Place each new video in its own directory (e.g., `Reel-1/`, `projects/my-video/`, or `brag-output/`) so projects stay isolated and never overwrite each other.

---

## Hardware Requirements

- **Minimum:** 4-core CPU, **8 GB RAM**, 10+ GB free disk space (for models, browser caches, and temporary PNG frames).
- **Recommended:** 16+ GB RAM and a dedicated GPU for smooth 3D (`three.js`) and high-resolution Chromium rendering.
- **Low-RAM / No-GPU Tips:**
  - Close heavy background apps before rendering (on 8 GB machines, concurrent renders will cause out-of-memory failures).
  - For HyperFrames, iterate with `--quality draft` before running `--quality delivery`.
  - For 3D `faceless-shorts` styles without GPU acceleration, use software rendering flags as documented in `faceless-shorts/SKILL.md`:
    `SOFTWARE_GL=1 QS='&res=0.6&aa=0&shadow=1024' FPS=24`

---

## Installation Guide

### Windows Setup (Primary / Verified)

#### 1. Prerequisites
Install the following core tools before setting up the project:
- **Git for Windows** (includes **Git Bash**, required for `.sh` scripts): [git-scm.com](https://git-scm.com/)
- **Node.js 22.19+** (tested on `v24.22.1`): `winget install OpenJS.NodeJS.LTS`
- **Python 3.10+** (tested on `3.13.3`): `winget install Python.Python.3.13`
- **FFmpeg & FFprobe** (tested on `9.1-full_build`): `winget install Gyan.FFmpeg`
- **Google Chrome**: [google.com/chrome](https://www.google.com/chrome/)
- **uv** (Python package/tool runner):
  ```powershell
  powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
  ```

#### 2. Clone the Repository
```powershell
git clone https://github.com/SharmaAtul12/AI-Video-Editor-Pack.git
cd AI-Video-Editor-Pack
```

#### 3. Install `yt-dlp` (Isolated via `uv`)
```powershell
uv tool install yt-dlp
```

#### 4. Set Up the Local Python Environment, Kokoro TTS & Whisper (`small.en`)
Run the `faceless-shorts` setup script inside **Git Bash** (~0.9 GB one-time download for `numpy`, `scipy`, `kokoro-onnx`, `faster-whisper`, Kokoro voice ~340 MB, and Whisper `small.en` ~0.5 GB into `~/.faceless-shorts/`):
```bash
bash .agents/skills/faceless-shorts/scripts/setup.sh
```
Wait until it prints **`All set`**.

*(Optional)* Run the self-test to confirm end-to-end rendering:
```bash
bash .agents/skills/faceless-shorts/scripts/selftest.sh
```

#### 5. Install or Update Agent Skills (Only if missing from `.agents/skills/`)
If you cloned this repo directly, `.agents/skills/` is already populated. If you ever need to reinstall or update them from upstream:
```powershell
# HyperFrames core skills
npx -y skills add heygen-com/hyperframes --skill hyperframes hyperframes-cli hyperframes-registry media-use reverse-any-video style-sampling -a antigravity -y

# Anidoodle, Huashu Art Motion, and Brag
npx -y skills add alexgreensh/anidoodle --skill anidoodle -a antigravity -y
npx -y skills add alchaincyf/huashu-art-motion --skill huashu-art-motion -a antigravity -y
npx -y skills add latent-spaces/brag --skill brag brag-slim -a antigravity -y
```

---

### Linux & macOS Compatibility

The underlying tools and skill scripts include cross-platform support, though local verification in this repo was performed on Windows:
- **Core Tools:** Install `node` (22.19+), `python3` (3.10+), `ffmpeg`, Google Chrome/Chromium, and `uv` via your OS package manager (`brew` on macOS; `apt`/`dnf` on Linux).
- **Kokoro & Whisper:** `bash .agents/skills/faceless-shorts/scripts/setup.sh` supports macOS (`/Applications/Google Chrome.app/...`) and Linux (`/usr/bin/google-chrome`, `/usr/bin/chromium`) and creates `~/.faceless-shorts/venv/bin/python`.
- **yt-dlp:** `uv tool install yt-dlp` works identically on Linux and macOS.
- **Huashu Art Motion Note:** According to `huashu-art-motion/references/compatibility.md`, its optional system-voice backend was verified on macOS, while Windows/Linux system-voice backends are not implemented (use Kokoro TTS or existing recordings on Windows/Linux).

---

### Installation Profiles: Basic, Full & Custom

- **Basic Setup (~1 GB):**
  - Core prerequisites (Node.js, Python, FFmpeg, Chrome, `uv`) + `yt-dlp` + `faceless-shorts` `setup.sh` (Kokoro + Whisper `small.en`) + `brag-slim`.
  - Sufficient for `faceless-shorts`, `hyperframes` CLI (resolved on demand via `npx`), and `brag-slim`.
- **Full Setup (~1.3–1.5 GB additional):**
  - Everything in **Basic**, plus:
  - Playwright Chromium binary for `huashu-art-motion`:
    ```powershell
    uv run --with playwright playwright install chromium
    ```
  - Per-project Anidoodle dependencies when scaffolding a new Anidoodle project (`npm install && npx playwright-core install chromium`).
  - *(Optional)* Anidoodle's 373 MB acoustic instrument pack (`node .agents/skills/anidoodle/skills/anidoodle/engine/tools/soundfetch.mjs get all`) — only download if you want sampled acoustic instruments instead of synthesized audio.
  - *(Optional)* HyperFrames account login (`npx hyperframes auth login`) for HeyGen music/asset search or Pro features (`reverse-any-video`, `style-sampling`).
- **Custom Setup:**
  - Pick only the skills you need in `.agents/skills/` and omit unused engines. **Remotion** is intentionally not installed in this environment.

---

## Verification Commands

Run these in PowerShell from the repository root to verify every component:

```powershell
# 1. Core CLIs
node -v
python --version
ffmpeg -version | Select-Object -First 2
ffprobe -version | Select-Object -First 2
yt-dlp --version

# 2. Local Kokoro TTS + Whisper small.en venv
& "$env:USERPROFILE\.faceless-shorts\venv\Scripts\python.exe" -c "import numpy, scipy, kokoro_onnx, faster_whisper; from faster_whisper import WhisperModel; WhisperModel('small.en', device='cpu', compute_type='int8', local_files_only=True); print('VENV_AND_WHISPER_OK')"

# 3. HyperFrames environment check
node .agents/skills/hyperframes/scripts/plugin-cli.mjs doctor --json

# 4. Verify all 11 skills are present
Get-ChildItem .agents\skills -Directory | Select-Object Name
```

---

## End-to-End Production Workflow

1. **Import Footage or Write Script:**
   - Bring your own clips, download authorized reference media with `yt-dlp`, or write a narration script (`script.json` for `faceless-shorts`, `镜头表.md` for `huashu-art-motion`, or a HyperFrames plan).
2. **Generate or Import Voiceover:**
   - Generate local AI speech with **Kokoro TTS** (`voice.py` or `brag --voice`), or supply your own `.m4a`/`.wav` recording.
3. **Transcribe & Sync Captions:**
   - Run **Whisper (`small.en`)** via `words.py` to extract exact word-level timestamps for animated captions and cut cues.
4. **Animate & Compose:**
   - Build scenes using the selected skill (`faceless-shorts`, `hyperframes`, `anidoodle`, or `huashu-art-motion`).
5. **Edit, Mix Audio & Inspect QA:**
   - Normalize and mix voiceover, music, and SFX; inspect contact sheets or frame snapshots (`capture.mjs sheet`, `hyperframes snapshot`, `qa.py`, `film_gate.py`) to verify layout, contrast, and safe zones.
6. **Export Final MP4:**
   - Render to `H.264` (`libx264`, `yuv420p`) + `AAC` MP4 (`+faststart` for web/social playback) and verify duration, resolution, and audio streams with `ffprobe`.

---

## Configuration

- **Faceless Shorts Home (`FACELESS_HOME`):** Defaults to `~/.faceless-shorts/` (`venv/`, `kokoro/`, and Whisper cache). Override by setting `FACELESS_HOME`.
- **Chrome Path (`CHROME`):** Auto-detected from standard install paths; override with `CHROME=/path/to/chrome` if using a custom Chromium/Edge binary.
- **HyperFrames Telemetry & Preferences:** Manage standing preferences with `npx hyperframes memory` and disable anonymous CLI telemetry anytime with `npx hyperframes telemetry disable`.
- **HyperFrames Credit Limit:** If using paid HeyGen/HyperFrames features, cap spending in `.hyperframes/credit-limit.json` (`{"credits": N}`).

---

## Example Prompts

- **Faceless Short:** *"Make a Deep Dive 3D vertical short about what happens if you hold your breath for 2 minutes."*
- **Voiceover + Existing Footage:** *"Use my recording `voice.m4a` and clips in `footage/`, transcribe with Whisper, add word-synced captions, and render a 9:16 MP4."*
- **Product Launch Video:** *"`/brag --tone polished --format vertical --voice` on this web app."*
- **Artistic Animation:** *"Create a 15-second Anidoodle animation in the sumi-e style showing bamboo in the rain with a calm score."*
- **Explainer Motion:** *"Use huashu-art-motion to build a 30-second Vox-style explainer segment from this script."*

---

## Troubleshooting

- **`whisper` or `kokoro_onnx` not found in system Python:** Run Python scripts through `~/.faceless-shorts/venv/Scripts/python.exe` (or `bash .agents/skills/faceless-shorts/scripts/py`), not the global `python`.
- **`hyperframes doctor` reports `Memory: ok=false`:** Close browsers/IDEs or heavy apps before rendering; never run two Chromium renders at the same time.
- **`hyperframes doctor` warns `whisper-cpp` / global `kokoro-onnx` not found:** These are optional for HyperFrames; your `~/.faceless-shorts/venv` already provides local Whisper (`faster-whisper`) and Kokoro TTS.
- **Playwright Chromium missing on first `huashu-art-motion` or `anidoodle` render:** Run `uv run --with playwright playwright install chromium` (Huashu) or `npx playwright-core install chromium` (Anidoodle).
- **Windows Git Bash issues:** Run `.sh` scripts in **Git Bash** (installed with Git for Windows), not PowerShell or CMD.

---

## Security & Copyright Precautions

- **Authorized Media Only:** Only download videos or audio with `yt-dlp` that you own, have permission to use, or are openly licensed. Never use `reverse-any-video` or `style-sampling` to redistribute copyrighted creator assets, faces, voices, or logos.
- **No Secrets in Videos:** Never include `.env` files, API keys, tokens, internal URLs, or real user/customer PII in rendered frames, HTML compositions, or share copy.
- **Review Upstream Skills:** Agent skills run with workspace/agent permissions. Review skill updates before pulling changes from external repositories.
- **Explicit Confirmation for Publishing:** Never upload videos to YouTube, temp hosts, or social platforms without explicit user confirmation.

---

## Licensing & Attribution

This repository integrates multiple open-source tools and skills; respect each component's license:

- **Faceless Shorts:** Original skill code and assets; bundles/uses **Kokoro-82M** (Apache-2.0) via `kokoro-onnx` (MIT), `faster-whisper` + Whisper `small.en` (MIT), `numpy`, `scipy`, and Inter font (SIL Open Font License 1.1).
- **Anidoodle:** Apache-2.0 (`alexgreensh/anidoodle`).
- **Huashu Art Motion:** `alchaincyf/huashu-art-motion` (see `.agents/skills/huashu-art-motion/references/` for bundled font licenses).
- **Brag & Brag Slim:** `latent-spaces/brag`.
- **HyperFrames:** `heygen-com/hyperframes` (CLI and Agent Skills; Pro cloud/template features subject to HeyGen terms).
- **FFmpeg & yt-dlp:** Governed by their respective open-source licenses (`FFmpeg` LGPL/GPL; `yt-dlp` Unlicense).
