---
inclusion: always
---

# AI Video Editor — Kiro Workspace Steering

This workspace is the **AI-Video-Editor** (`AI-Video-Editor-Pack`) production environment. All 18 video-production skills are defined canonically in `skills/` and synced to `.kiro/skills/` for Kiro discovery.

For the complete, authoritative reference of verified tool paths, versions, skill routing, and workflow gates, always consult `AGENTS.md` in the repository root.

## Core Rules

1. **Canonical Skills (`skills/`):** Never edit files inside `.kiro/skills/`, `.agents/skills/`, or `.claude/skills/` directly. Edit only `skills/<name>/` and re-run:
   - Windows: `powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\sync-skills.ps1 -Clean`
   - macOS / Linux: `bash ./scripts/sync-skills.sh`
2. **Reuse Existing Infrastructure:** Use `engine/` wrappers, `skills/` scripts, and already-installed tools (`node`, `ffmpeg`, `ffprobe`, Chrome, `~/.faceless-shorts/venv`). Do not install additional rendering engines (such as Remotion) or large optional packs without explicit user approval.
3. **Preserve Existing Projects:** Never modify or delete existing `Reel-N/` or `projects/<slug>/` directories unless explicitly requested. Isolate new projects in dedicated directories.
4. **Hardware Constraints (7.8 GB RAM, 4 cores):** Never run multiple headless browser renders (`capture.mjs`, `hyperframes render`, `anidoodle`, `huashu-art-motion`) or multiple `ffmpeg` encodes concurrently. Use draft quality when iterating.
5. **Output & Verification Gate:** Deliver `.mp4` with `libx264` (`yuv420p`, `-movflags +faststart`) and `aac` audio, and verify duration, resolution, and streams with `ffprobe` before reporting completion.
