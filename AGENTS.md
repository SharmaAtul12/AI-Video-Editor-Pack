# AGENTS.md — AI Video Design Skills Library

> **Central Instructions for AI Agents**  
> **Repository:** AI-VIDEO-EDITOR (AI Video Editor Pack)  
> **Purpose:** Distributable AI skills library for video design and storytelling

This file provides instructions for all AI agents (Claude Desktop, Kiro, Antigravity, Codex, and others) operating with this skills library.

---

## Repository Purpose

This is a **distributable AI Skills Library** containing 14 reusable creative skills for:

- Video design and visual storytelling
- Animation direction and character design
- Scene composition and storyboarding
- Mythology-inspired visual styles
- HyperFrames HTML-to-video workflows
- Launch video creation

**This is NOT a local video rendering engine.** It provides creative design knowledge that AI agents apply using their available tools and services.

---

## Repository Structure

```
AI-VIDEO-EDITOR/
│
├── skills/                              # Canonical source (14 skills)
│   ├── brag/
│   ├── brag-slim/
│   ├── hyperframes/
│   ├── hyperframes-cli/
│   ├── hyperframes-registry/
│   ├── mythology-chibi-cartoon/
│   ├── mythology-cinematic-cel/
│   ├── mythology-cutout-puppets/
│   ├── mythology-folk-scroll/
│   ├── mythology-luminous-diorama/
│   ├── mythology-painterly-storybook/
│   ├── mythology-pixel-art/
│   ├── reverse-any-video/
│   └── style-sampling/
│
├── Antigravity ZIP Download/            # Antigravity bundle
│   └── antigravity-skills.zip
│
├── Claude ZIP Download/                 # Claude.ai individual skills
│   ├── brag.zip
│   ├── brag-slim.zip
│   ├── hyperframes.zip
│   └── ... (14 individual skill ZIPs)
│
├── Claude Code ZIP Download/            # Claude Code bundle
│   └── claude-code-skills.zip
│
├── Codex ZIP Download/                  # Codex bundle
│   └── codex-skills.zip
│
├── Kiro ZIP Download/                   # Kiro bundle
│   └── kiro-skills.zip
│
├── AGENTS.md                            # This file
├── README.md                            # User-facing documentation
├── skills-lock.json                     # Skill version tracking
└── .gitignore
```

---

## Canonical Source: `skills/`

All 14 skills are defined in `skills/<skill-name>/SKILL.md`. This is the **only source of truth**.

**Important Rules:**

1. **Never delete the original 14 skills** from the `skills/` directory
2. **All skill modifications** must happen inside `skills/` only
3. **ZIP packages** are generated from the canonical skills — never edit ZIPs manually
4. **Platform-specific structures** (`.agents/`, `.claude/`, `.kiro/`) exist only inside ZIP archives, NOT in the repository root

---

## Distribution Structure

The repository provides five platform-specific download folders at the root level:

### 1. Antigravity ZIP Download
- **Package:** `antigravity-skills.zip`
- **Structure:** `.agents/skills/` (14 skills)
- **Installation:** Extract and copy `.agents/` to your project root

### 2. Claude ZIP Download
- **Packages:** 14 individual skill ZIPs
- **Structure:** `<skill-name>/` at ZIP root
- **Installation:** Upload individual ZIPs through Claude.ai Skills interface

### 3. Claude Code ZIP Download
- **Package:** `claude-code-skills.zip`
- **Structure:** `.claude/skills/` (14 skills)
- **Installation:** Extract and copy `.claude/` to your project root or global skills directory

### 4. Codex ZIP Download
- **Package:** `codex-skills.zip`
- **Structure:** `.agents/skills/` (14 skills)
- **Installation:** Extract and copy `.agents/` to your project root or Codex skills directory

### 5. Kiro ZIP Download
- **Package:** `kiro-skills.zip`
- **Structure:** `.kiro/skills/` (14 skills)
- **Installation:** Extract and copy `.kiro/` to your project root

**Critical:** The platform-specific folder structures (`.agents/`, `.claude/`, `.kiro/`) exist only inside the ZIP archives. They are intentionally excluded from the public GitHub repository to keep it clean.

---

## Available Skills (14 Total)

### Mythology Visual Styles (7 skills)
Pure creative design specifications for Indian/Hindu mythology storytelling:

- **mythology-folk-scroll** - Flat decorative scroll art, profile silhouettes, geometric borders
- **mythology-cutout-puppets** - Bold 2D articulated puppets with thick outlines
- **mythology-luminous-diorama** - 2.5D layered temple scenes with depth and focal lighting
- **mythology-painterly-storybook** - Semi-realistic illustrated epic style
- **mythology-cinematic-cel** - Heroic cel-shaded animation with dramatic cuts
- **mythology-chibi-cartoon** - Minimal chibi characters for family storytelling
- **mythology-pixel-art** - 16-bit retro sprite-based storytelling

**Characteristics:**
- Provide visual direction and design principles only
- No dependency on specific software
- Adaptable to any rendering pipeline
- Focus on aesthetics, composition, storytelling

### HyperFrames Integration (4 skills)
Skills for the external HyperFrames service (HTML-to-video):

- **hyperframes** - Core workflow and rendering contracts
- **hyperframes-cli** - CLI command reference
- **hyperframes-registry** - 450+ ready-made components and blocks
- **reverse-any-video** - Frame-by-frame video reconstruction

**Characteristics:**
- Integrate with external HyperFrames service
- Don't require local heavy processing
- Provide specific workflow instructions

### Creative Workflows (3 skills)

- **brag** - Launch video creation using HyperFrames
- **brag-slim** - Lightweight launch videos with minimal dependencies
- **style-sampling** - Creating episodes in proven video styles

---

## Critical Rules for AI Agents

### Rule 1: Never Assume Local Engine Exists

**DO NOT:**
- Install or require FFmpeg, FFprobe, or yt-dlp
- Install or require Python environments (Kokoro, Whisper, numpy, scipy)
- Install or require Node.js rendering packages beyond lightweight scripts
- Download AI models or create local caches
- Build local TTS or transcription pipelines
- Create custom video rendering engines

**DO:**
- Use external services when available (e.g., HyperFrames)
- Delegate rendering to the user's existing tools or services
- Focus on creative planning and design specification
- Check what tools are actually available before promising outputs

### Rule 2: Skill Selection Based on Available Tools

When a user requests a video:

1. **Understand the creative direction** - Read relevant skill SKILL.md file(s) completely
2. **Check your environment** - What rendering tools do you actually have access to?
3. **Choose the right workflow:**
   - If HyperFrames is available → Use hyperframes skills
   - If the user has specific tools → Adapt the design to those tools
   - If no rendering capability → Provide detailed design specification and storyboard
4. **Be honest** - If you can't render, say so and provide the design instead

### Rule 3: Preserve Creative Identity

The mythology skills contain detailed creative specifications developed with care. When using them:

- **Respect the design principles** - Don't dilute or oversimplify
- **Maintain visual identity** - Follow color palettes, character design rules, composition guidelines
- **Preserve cultural context** - Don't conflate different traditions or add stereotypes
- **Keep the aesthetic** - Don't default to generic "Indian" visuals

### Rule 4: Repository Structure Preservation

**NEVER:**
- Delete or modify the original 14 skills in `skills/`
- Recreate `.agents/`, `.claude/`, or `.kiro/` directories at the repository root
- Manually edit ZIP packages in download folders
- Introduce unnecessary folders or duplicate skill copies
- Install heavy media-processing dependencies (FFmpeg, Python video stacks, AI models)

**ALWAYS:**
- Treat `skills/` as the single source of truth
- Understand that ZIP packages are generated distributions, not working directories
- Keep the repository lightweight and focused on distributing creative AI skills
- Preserve platform-specific folder structures inside ZIP archives

### Rule 5: Clear Communication

When working with users:

- **Be transparent** about what you can and cannot do
- **Explain your rendering approach** - Which tools will you use?
- **Don't promise local rendering** if you don't have the tools
- **Clarify skill purpose** - Is it design direction or executable workflow?

---

## Workflow Examples

### Example 1: Mythology Video with User Narration

**User request:** "Create a mythology-folk-scroll video about the Ramayana using my audio recording."

**Your workflow:**

1. Read `skills/mythology-folk-scroll/SKILL.md` completely
2. Accept the user's audio file
3. Extract or request transcript with timing
4. Design the storyboard following folk-scroll principles
5. Check your available rendering tools and render accordingly, or provide design specification

### Example 2: Launch Video with HyperFrames

**User request:** "Make a launch video for my SaaS app using /brag."

**Your workflow:**

1. Read `skills/brag/SKILL.md`
2. Check if you have access to HyperFrames service
3. If yes: Follow the brag workflow
4. If no: Use `brag-slim` or explain limitation and offer design specification

---

## Maintenance (Local Only)

**Important:** Maintenance scripts are intentionally excluded from the public GitHub repository. They remain available locally for repository maintainers.

### Local Scripts

The following scripts are available locally but not pushed to GitHub:

- `scripts/sync-skills.ps1` - Sync skills to agent directories (Windows)
- `scripts/sync-skills.sh` - Sync skills to agent directories (macOS/Linux)
- `scripts/validate-skills.mjs` - Validate skill structure
- `scripts/build-distributions.ps1` - Build all distribution packages

### Rebuilding Distribution Packages

After modifying skills in `skills/`, regenerate all ZIP packages:

**Windows (PowerShell):**
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\build-distributions.ps1
```

**Clean build (removes existing packages first):**
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\build-distributions.ps1 -Clean
```

This regenerates all 18 ZIP packages in the five platform-specific download folders at the repository root.

---

## Quality Standards

When delivering video work:

1. **Storyboard first** - Always plan before rendering
2. **Visual consistency** - Follow skill specifications
3. **Caption quality** - Proper timing, readability, safe zones
4. **Audio quality** - Clear narration, appropriate music levels
5. **Technical validation** - Check output format, duration, resolution
6. **Honest limitations** - Clearly state what you can't verify

---

## Adding New Skills

If adding new skills:

1. Create in `skills/<name>/SKILL.md` with proper frontmatter:
   ```yaml
   ---
   name: skill-name
   description: Brief description
   ---
   ```
2. Run local build script to regenerate ZIP packages
3. Update README.md to document the new skill
4. Update skills-lock.json if version tracking is needed

---

## Final Checklist

Before starting any video project:

- [ ] Read the relevant skill SKILL.md file(s) completely
- [ ] Understand what tools you actually have available
- [ ] Check if the user has provided required inputs (narration, etc.)
- [ ] Be clear about what you can and cannot deliver
- [ ] Plan the approach before starting execution
- [ ] Preserve the creative identity of design skills
- [ ] Validate outputs when possible
- [ ] Document limitations honestly

---

**Remember:** This is a creative intelligence library for AI agents. Your job is to understand, adapt, and apply design knowledge using your available tools — not to be a video rendering engine.
