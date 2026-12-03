# AGENTS.md — AI Video Editor Production Environment

> **Central Instruction & Reference Document for Antigravity Sessions**  
> **Workspace:** `C:\Content\Reels\AI-Video-Editor`  
> **OS / Shell:** Windows (`win32 x64`), PowerShell & Git Bash

This file is the authoritative guide for all AI agents operating in this workspace. Every tool path, version, skill capability, and constraint documented here has been verified against the local environment. **Do not invent missing capabilities or assume unverified tools are installed.**

---

## 1. Workspace Layout & Preservation Rules

```text
AI-Video-Editor\
├── .agents\skills\           # 11 Antigravity-discovered skills (DO NOT overwrite)
│   ├── anidoodle\            # Code-drawn 2D/3D stills, films, scores (32 styles)
│   ├── brag\                 # Project/site -> HyperFrames launch video
│   ├── brag-slim\            # Lean single-file launch video (no HyperFrames)
│   ├── faceless-shorts\      # Original 6-style vertical Shorts pipeline
│   ├── huashu-art-motion\    # 36+ art styles, 16+ recipes, 9 explainer grammars
│   ├── hyperframes\          # Core HTML/GSAP-to-video contract & workflow
│   ├── hyperframes-cli\      # HyperFrames CLI reference & recovery
│   ├── hyperframes-registry\ # ~450 reusable HyperFrames blocks & components
│   ├── media-use\            # Media resolution, audio mix, grades, TTS/STT
│   ├── reverse-any-video\    # Frame-by-frame video recreation in HyperFrames
│   └── style-sampling\       # Pro episode templates (Vox, Kurzgesagt, Fern, etc.)
├── .gitignore                # Excludes models, venvs, secrets, temp frames, renders
├── AGENTS.md                 # This file (central agent instructions)
└── README.md                 # Human-readable project & setup documentation
```

### Preservation & Organization Rules
1. **Never modify or delete existing Reels:** Any finished `Reel-N/` or `projects/<slug>/` directories must remain untouched unless the user explicitly asks to edit a specific file inside them.
2. **Isolate new video projects:** Place new Reels or video projects in dedicated directories (e.g., `Reel-2/`, `projects/<slug>/`, `brag-output/`, or `~/faceless-shorts/<short-name>/` when following `faceless-shorts` defaults). Never scatter intermediate renders, frames, or temp audio in the workspace root.
3. **Preserve `.agents/skills/`:** Never overwrite `faceless-shorts/` or any other installed skill directory when updating or adding skills.
4. **No unsolicited installs or renders:** Do not install Remotion, Anidoodle's optional 373 MB acoustic sound pack, or other large optional models/packages without explicit user approval. Do not render or upload videos without following the target skill's approval gates.

---

## 2. Installed Skills Inventory (11 Skills)

All 11 skills reside in `.agents/skills/` and are automatically discovered by Antigravity. **Always read a skill's `SKILL.md` before using it.**

| # | Skill | Purpose & Capabilities | Key Requirements / Notes |
|---|---|---|---|
| 1 | `faceless-shorts` | End-to-end narrated vertical Shorts/Reels/TikToks 100% in code: script, Kokoro TTS, `faster-whisper` word-synced captions, 6 visual styles (`deep-dive`, `night-file`, `inside-out`, `stick-story`, `paper-atlas`, `tall-tale`), procedural SFX/music, headless Chrome capture, FFmpeg MP4 render, optional Zapier YouTube upload. | Uses `~/.faceless-shorts/venv`, Node.js, Chrome, FFmpeg. All free, local, $0. |
| 2 | `hyperframes` | HTML/CSS/GSAP-to-video engine: deterministic frame-by-frame seeking (`window.__timelines`), sub-compositions, Studio preview, layout/contrast `check`, snapshot QA, and MP4 rendering. | Needs Node.js 22.19+, FFmpeg, Chrome. CLI `0.10.10` invoked via `node .agents/skills/hyperframes/scripts/plugin-cli.mjs <cmd>`. |
| 3 | `hyperframes-cli` | Complete CLI reference for HyperFrames: `init`, `capture`, `lint`, `check`, `snapshot`, `timeline` edits, `preview`, `render`, `doctor`, `history`, `memory`. | Companion to `hyperframes`. |
| 4 | `hyperframes-registry` | ~450 ready-made editable HyperFrames blocks & components (transitions, overlays, lower thirds, kinetic type, UI/chat cards, charts, maps, 3D, camera moves). | Search offline with `catalog --query`; `add <name>` requires network. |
| 5 | `media-use` | Media acquisition & processing for HyperFrames: music, SFX, images, logos, voiceover (`tts`), transcripts (`transcribe`), cutouts (`remove-background`), color grades (`media-treatment`), audio normalization. | Supports free local tools and optional HeyGen account/credits. |
| 6 | `reverse-any-video` | Rebuilds an existing authorized video file frame-by-frame as an editable HyperFrames project (`reverse start`, `measure cuts`, `diff`). | Requires HyperFrames **Pro** plan (`npx hyperframes auth status`). |
| 7 | `style-sampling` | Creates new episodes from 5 proven templates (`collage-explainer`, `finance-explainer`, `animated-science-explainer`, `3d-brand-explainer`, `3d-true-crime`). | Requires HyperFrames **Pro** plan (`templates pull`). |
| 8 | `anidoodle` | Code-drawn stills, drawing timelapses, 2D/3D films, explainers, and interactive web art in 32 styles with code-composed scores, SFX, and narration. | Scaffolds per-project (`esbuild`, `three`, `playwright-core`, `typescript`). Optional `remotion` & 373 MB sound pack **not** installed. |
| 9 | `huashu-art-motion` | Artistic animation & explainer synthesis: 36+ implemented art styles, 16+ research recipes, 9 explainer motion grammars, storyboard linter (`storyboard_lint.py`), `qa.py`, and anti-PPT `film_gate.py`/`deliver.py`. | Uses `uv`, Python, FFmpeg, Playwright (`uv run --with playwright ...`). Playwright Chromium downloads on first render if not present. |
| 10 | `brag` | Turns the current project codebase or website into a 15–25s launch video using HyperFrames, with `--tone`, `--format`, `--duration`, and opt-in `--voice` (Kokoro via HyperFrames). | Delegates to `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`. |
| 11 | `brag-slim` | Lean single-file launch video generator for a project directory or live URL, built using tools already on the machine without HyperFrames or bundled assets. | Uses FFmpeg and headless Chrome directly. |

---

## 3. When to Use Each Skill (Video-Type Routing)

- **Narrated "What if…?" / Science / True Crime / History / Survival / Storytime Vertical Shorts (9:16, $0 local):**  
  Use **`faceless-shorts`**. Best when you want fast, repeatable vertical Reels with automatic Kokoro voice + Whisper word-level yellow-highlight captions.
- **Launch Videos / Product Promos / UI Showcases / Branded Motion Graphics:**  
  Use **`brag`** (for full HyperFrames composition + registry blocks) or **`brag-slim`** (for a lean, single-file build).
- **Custom HTML/CSS/GSAP Animations, Data/Chart Videos, Interactive Studio Previews, or Multi-Scene Timelines:**  
  Use **`hyperframes`** + **`hyperframes-cli`** + **`hyperframes-registry`** + **`media-use`**.
- **Hand-Drawn / Artistic / Painterly / Timelapse Illustrations & Scored Short Films (32 styles, pure code):**  
  Use **`anidoodle`**.
- **Fine-Art Style Replication, Long-Scroll Style Journeys, or Parameterized Explainer Grammars (Vox / Kurzgesagt / 3b1b / Whiteboard / Finance):**  
  Use **`huashu-art-motion`**.
- **Recreating an Existing Reference Video Frame-by-Frame:**  
  Use **`reverse-any-video`** (if HyperFrames Pro is active) or **`huashu-art-motion`** (mechanism extraction).
- **Making a New Episode in a Proven Channel Style (Vox, Kurzgesagt, Fern, 小Lin说):**  
  Use **`style-sampling`** (requires HyperFrames Pro).

---

## 4. Core Tools, Paths & Hardware Limitations

### Verified Installed Tools & Paths

| Tool | Verified Version / Details | Path / Invocation |
|---|---|---|
| **Node.js / npm / npx** | `v24.22.1` / `11.12.0` / `11.12.0` | System PATH (`node`, `npm`, `npx`) |
| **Python (System)** | `3.13.3` | System PATH (`python`) |
| **Faceless Shorts Python Venv** | `numpy`, `scipy`, `kokoro-onnx`, `faster-whisper` (`small.en` cached locally) | `%USERPROFILE%\.faceless-shorts\venv\Scripts\python.exe` (or `bash .agents/skills/faceless-shorts/scripts/py`) |
| **uv** | Package & tool runner | `%USERPROFILE%\.local\bin\uv.exe` |
| **FFmpeg & FFprobe** | `9.1-full_build-www.gyan.dev` | System PATH (`ffmpeg`, `ffprobe`) |
| **Google Chrome** | System browser | `C:\Program Files\Google\Chrome\Application\chrome.exe` |
| **yt-dlp** | `2026.11.23` | `%USERPROFILE%\.local\bin\yt-dlp.exe` (`yt-dlp`) |
| **HyperFrames CLI** | `0.10.10` (via `npx` cache) | `node .agents/skills/hyperframes/scripts/plugin-cli.mjs <command>` |
| **Playwright (Python)** | Cached via `uv` (`uv run --with playwright ...`) | Chromium browser binary not pre-downloaded (~150–300 MB on first `huashu-art-motion` / `anidoodle` render) |

### Key Commands
- **FFmpeg / FFprobe health:** `ffmpeg -version` / `ffprobe -version`
- **yt-dlp download (authorized media only):** `yt-dlp -f "bv*+ba/b" --merge-output-format mp4 "<url>"` (or `-x --audio-format wav` for audio)
- **Kokoro TTS & Whisper (`faceless-shorts`):**
  - Voiceover: `& "$env:USERPROFILE\.faceless-shorts\venv\Scripts\python.exe" .agents\skills\faceless-shorts\scripts\voice.py <project_dir>`
  - Word timings: `& "$env:USERPROFILE\.faceless-shorts\venv\Scripts\python.exe" .agents\skills\faceless-shorts\scripts\words.py <project_dir>`
- **HyperFrames CLI:**
  - `node .agents/skills/hyperframes/scripts/plugin-cli.mjs doctor --json`
  - `node .agents/skills/hyperframes/scripts/plugin-cli.mjs check --json`
  - `node .agents/skills/hyperframes/scripts/plugin-cli.mjs render --quality delivery -o out.mp4`

### Hardware Limitations (Critical)
- **CPU:** 4 cores (`Intel Core i3-10110U @ 2.10 GHz`)
- **RAM:** **7.8 GB total** (`~0.8 GB` available during audit — `hyperframes doctor` flagged `Memory: ok=false`).
  - **Rule:** Close heavy background applications before rendering. Use draft/lower-resolution previews (`--quality draft`, or `SOFTWARE_GL=1 QS='&res=0.6&aa=0&shadow=1024' FPS=24` for 3D `faceless-shorts` if no GPU acceleration) when iterating, and only run final full-resolution renders when memory is free.
- **Disk:** `17.7 GB` free at audit time. Clean temporary frame caches (`hyperframes clean` or `work/` folders) after delivering final MP4s.

---

## 5. Engine Decision Guide

| Video Style / Goal | Recommended Engine | Why |
|---|---|---|
| Vertical 9:16 narrated Shorts (`deep-dive`, `night-file`, `inside-out`, `stick-story`, `paper-atlas`, `tall-tale`) | **Faceless Shorts** | Purpose-built 9:16 templates, automatic Kokoro + Whisper word-highlight captions, zero setup. |
| Product launches, SaaS demos, UI/code animations, kinetic typography, data charts | **HyperFrames** (or **Brag**) | Declarative HTML/CSS/GSAP timelines, 450+ registry blocks, Studio preview, deterministic frame seeking. |
| Hand-drawn / painterly illustrations, drawing timelapses, 32 bespoke art styles with procedural scores | **Anidoodle** | Pure-code canvas/Three.js mark-making engine with built-in music composition and frame-accurate determinism. |
| Fine-art style transfers, long-scroll style journeys, Vox/3b1b/Whiteboard/Finance explainer grammars | **Huashu Art Motion** | 36+ art styles + 9 explainer grammars + strict `storyboard_lint.py` and `film_gate.py` anti-PPT QA. |
| Quick, zero-dependency launch video from a codebase or URL | **Brag Slim** | Single-file approach using only FFmpeg and headless Chrome. |
| **Remotion** | *Not installed* | Explicitly excluded at this stage; do not install unless requested. |

---

## 6. Complete Production Workflow

1. **Research & Intake:** Clarify topic, target platform/aspect ratio (`9:16`, `16:9`, `1:1`), duration, style, and voice mode. Verify facts/sources.
2. **Reference Media (Authorized Only):** Use `yt-dlp` for authorized reference video/audio downloads, or `media-use` (`resolve`) for HyperFrames assets/logos.
3. **Scripting & Storyboarding:**
   - Write natural spoken narration (for `faceless-shorts`, split sentences into 1.5–3.5s visual cuts in `script.json`).
   - For `huashu-art-motion`, write `镜头表.md` and pass `storyboard_lint.py`.
   - For `hyperframes` / `brag`, write the plan/brief before coding scenes.
4. **Voiceover Generation:**
   - Local free AI voice: Kokoro TTS (`kokoro-onnx` in `~/.faceless-shorts/venv` via `voice.py`, or `brag --voice`).
   - User-recorded audio: Place `.m4a`/`.wav` and run `words.py --audio` or Whisper transcription.
5. **Transcription & Word-Level Caption Sync:**
   - Run `faster-whisper` (`small.en` in `~/.faceless-shorts/venv`) via `words.py` to generate exact word timestamps for caption placement and visual cues.
6. **Animation & Composition:**
   - Build scenes in the chosen engine (`faceless-shorts`, `hyperframes`, `anidoodle`, or `huashu-art-motion`).
   - Ensure all timed visuals stay deterministic (function of frame/time, no unseeded `Math.random()` or wall-clock timers).
7. **Audio Mixing & Subtitles:**
   - Mix voiceover, background music bed, and subtle SFX (voice clear over music; normalize loudness; duck music under speech).
   - Keep captions inside platform safe zones (for `9:16` Shorts/Reels: keep readable text between ~13%–80% height and clear of the right-hand UI buttons).
8. **QA & Final MP4 Rendering:**
   - Inspect contact sheets / snapshots (`capture.mjs sheet`, `hyperframes snapshot`, `qa.py` / `film_gate.py`) before full render.
   - Render final MP4 (`H.264` `libx264`, `yuv420p`, `AAC` audio, `+faststart` for web/mobile sharing) and verify duration, resolution, and A/V sync with `ffprobe`.

---

## 7. Skill Interoperability & Concurrency Rules

### How Skills Work Together
- **`brag` → HyperFrames stack:** `brag` automatically orchestrates `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, and `media-use` (plus Kokoro when `--voice` is set).
- **Shared Audio/Transcript Pipeline:** Voiceovers (`kokoro-onnx`) and word-level transcripts (`faster-whisper` `small.en`) produced in `~/.faceless-shorts/venv` can be used as audio + timing inputs for **HyperFrames**, **Anidoodle**, or **Huashu Art Motion** projects, avoiding duplicate global installs.
- **Reference Acquisition:** `yt-dlp` downloads authorized reference clips/audio -> FFmpeg extracts frames or audio -> `reverse-any-video` or `huashu-art-motion` analyzes structure.

### What Must NOT Run Simultaneously
1. **Never run multiple headless browser renders concurrently:** Do not run `faceless-shorts` (`capture.mjs`), `hyperframes render/check/snapshot`, `anidoodle` (`render.mjs`), or `huashu-art-motion` (`render.py`) at the same time. On **7.8 GB RAM**, concurrent Chromium + FFmpeg processes will cause OOM failures or severe swapping.
2. **Never run concurrent FFmpeg encodes:** Run video encoding/muxing jobs sequentially.
3. **Never run concurrent HyperFrames project writes:** Do not run `hyperframes timeline`, `hyperframes add`, or `hyperframes render` in parallel on the same project directory (they mutate shared HTML/timeline state and `.hyperframes/` history).
4. **Never run concurrent package installs in the same environment:** Avoid parallel `npm install` or `uv` installs targeting the same project or cache.

---

## 8. Output Standards

- **Container & Codecs:** `.mp4` with `libx264` (`yuv420p`, `-movflags +faststart`) and `aac` audio (`160k`+ for delivery).
- **Standard Resolutions & Frame Rate:**
  - Vertical (Reels / Shorts / TikTok): `1080×1920` (`9:16`), `30 fps`
  - Landscape (YouTube / Launch): `1920×1080` (`16:9`), `30 fps`
  - Square (Feed): `1080×1080` (`1:1`), `30 fps`
- **Verification Gate:** Never deliver an MP4 without checking `ffprobe` metadata (duration, dimensions, audio stream) and visually inspecting key frames or a contact sheet.
