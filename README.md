# AI Video Editor Skills Library

A **distributable, agent-independent** collection of reusable creative video-design skills for AI coding agents.

## What This Is

This repository provides **creative design knowledge** for video production, not a local rendering engine. It contains 14 skills that instruct AI agents (Claude.ai, Claude Code, Kiro, Google Antigravity, Codex, and other compatible agents) on:

- Visual storytelling and art direction
- Animation styles and character design
- Scene composition and storyboarding
- Motion design principles
- Video aesthetics and transitions
- Reference video analysis

**What this is NOT:**
- A local video rendering pipeline
- A tool that requires FFmpeg, Python environments, or AI model downloads
- A heavy video-production stack for your laptop

## Philosophy

You provide:
- The video topic and creative direction
- Your own narration audio (optional)
- Reference images or assets (optional)

The AI agent uses these skills to:
- Design the storyboard and visual direction
- Plan scene compositions and animations
- Create caption timing and visual hierarchy
- Delegate actual rendering to available tools in its execution environment

## Available Skills (14 Total)

### Mythology Visual Styles (7 skills)
Creative design specifications for Indian/Hindu mythology storytelling in vertical video format:

- **mythology-folk-scroll** - Decorative flat Indian folk-scroll art with profile silhouettes and geometric borders
- **mythology-cutout-puppets** - Expressive 2D articulated paper puppets with thick outlines
- **mythology-luminous-diorama** - Luminous 2.5D temple diorama with layered depth planes
- **mythology-painterly-storybook** - Semi-realistic illustrated epic with soft facial modeling
- **mythology-cinematic-cel** - Heroic cel-shaded 2D animation with dramatic staging
- **mythology-chibi-cartoon** - Minimal chibi cartoon style for accessible family storytelling
- **mythology-pixel-art** - Retro 16-bit inspired sprite-based storytelling

### HyperFrames Integration (4 skills)
Skills for working with the HyperFrames external service:

- **hyperframes** - Core HyperFrames HTML-to-video workflow and contracts
- **hyperframes-cli** - Command-line interface reference
- **hyperframes-registry** - 450+ ready-made blocks and components
- **reverse-any-video** - Frame-by-frame video reconstruction methodology

### Creative Workflows (3 skills)

- **brag** - Turn projects/websites into polished launch videos
- **brag-slim** - Lightweight launch video creation
- **style-sampling** - Create new episodes in proven video styles

## Repository Structure

```
AI-VIDEO-EDITOR/
│
├── skills/                              # Canonical source (14 skills)
│
├── Antigravity ZIP Download/            # Antigravity bundle
│   └── antigravity-skills.zip
│
├── Claude ZIP Download/                 # Claude.ai individual skills
│   ├── brag.zip
│   ├── brag-slim.zip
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
├── AGENTS.md                            # Instructions for AI agents
├── README.md                            # This file
├── skills-lock.json                     # Skill version tracking
└── .gitignore
```

---

## Download Your Skills

Pre-built platform-specific packages are ready to download. Choose your AI agent platform below:

### 1. Antigravity

**Package:** Complete skills bundle with all 14 skills

**Download:** [`Antigravity ZIP Download/antigravity-skills.zip`](Antigravity%20ZIP%20Download/antigravity-skills.zip)

**What's inside:** All 14 skills in `.agents/skills/` directory structure

### 2. Claude.ai

**Packages:** 14 individual skill ZIPs for selective installation

**Download:** Choose the skills you need from [`Claude ZIP Download/`](Claude%20ZIP%20Download/)

Available skills:
- [`brag.zip`](Claude%20ZIP%20Download/brag.zip)
- [`brag-slim.zip`](Claude%20ZIP%20Download/brag-slim.zip)
- [`hyperframes.zip`](Claude%20ZIP%20Download/hyperframes.zip)
- [`hyperframes-cli.zip`](Claude%20ZIP%20Download/hyperframes-cli.zip)
- [`hyperframes-registry.zip`](Claude%20ZIP%20Download/hyperframes-registry.zip)
- [`mythology-chibi-cartoon.zip`](Claude%20ZIP%20Download/mythology-chibi-cartoon.zip)
- [`mythology-cinematic-cel.zip`](Claude%20ZIP%20Download/mythology-cinematic-cel.zip)
- [`mythology-cutout-puppets.zip`](Claude%20ZIP%20Download/mythology-cutout-puppets.zip)
- [`mythology-folk-scroll.zip`](Claude%20ZIP%20Download/mythology-folk-scroll.zip)
- [`mythology-luminous-diorama.zip`](Claude%20ZIP%20Download/mythology-luminous-diorama.zip)
- [`mythology-painterly-storybook.zip`](Claude%20ZIP%20Download/mythology-painterly-storybook.zip)
- [`mythology-pixel-art.zip`](Claude%20ZIP%20Download/mythology-pixel-art.zip)
- [`reverse-any-video.zip`](Claude%20ZIP%20Download/reverse-any-video.zip)
- [`style-sampling.zip`](Claude%20ZIP%20Download/style-sampling.zip)

**What's inside:** Each ZIP contains one skill in its own folder

### 3. Claude Code

**Package:** Complete skills bundle with all 14 skills

**Download:** [`Claude Code ZIP Download/claude-code-skills.zip`](Claude%20Code%20ZIP%20Download/claude-code-skills.zip)

**What's inside:** All 14 skills in `.claude/skills/` directory structure

### 4. Codex

**Package:** Complete skills bundle with all 14 skills

**Download:** [`Codex ZIP Download/codex-skills.zip`](Codex%20ZIP%20Download/codex-skills.zip)

**What's inside:** All 14 skills in `.agents/skills/` directory structure

### 5. Kiro

**Package:** Complete skills bundle with all 14 skills

**Download:** [`Kiro ZIP Download/kiro-skills.zip`](Kiro%20ZIP%20Download/kiro-skills.zip)

**What's inside:** All 14 skills in `.kiro/skills/` directory structure

---

## How to Install

### Antigravity

1. Download `antigravity-skills.zip`
2. Extract the ZIP file
3. Copy the `.agents/` folder to your project root
4. The skills will be automatically discovered by Antigravity
5. Refer to Antigravity documentation for custom skills directories

### Claude.ai (Web)

1. Visit Claude.ai and open the Skills interface
2. Click "Add Skill" or "Upload Skill"
3. Download the individual skill ZIPs you want from `Claude ZIP Download/`
4. Upload one or more skill ZIPs to Claude.ai
5. Start using the skills by referencing them by name

### Claude Code (Desktop)

1. Download `claude-code-skills.zip`
2. Extract the ZIP file
3. Copy the `.claude/` folder to:
   - **Your project root** (for project-specific skills), OR
   - **Your global skills directory** (for skills available to all projects)
4. Restart Claude Code to discover the skills
5. Skills will appear in your skills list

### Codex

1. Download `codex-skills.zip`
2. Extract the ZIP file
3. Copy the `.agents/` folder to:
   - **Your project root** (for project-specific skills), OR
   - **Your global Codex skills directory** (for skills available to all projects)
4. Skills will be automatically discovered by Codex
5. No restart needed — start using the skills immediately

### Kiro

1. Download `kiro-skills.zip`
2. Extract the ZIP file
3. Copy the `.kiro/` folder to your project root
4. Skills will be automatically discovered by Kiro IDE
5. Alternatively, Kiro supports importing skills directly from GitHub repositories

---

## Using Skills

Once installed, simply reference skills by name when working with your AI agent:

**Examples:**
- "Use mythology-folk-scroll to design a video about Ramayana"
- "Create a launch video using brag"
- "Apply mythology-pixel-art style to this narration"
- "Use hyperframes-registry to find ready-made blocks for my video"

The AI agent will read the skill's instructions and apply the creative direction using its available tools.

---

## Important Information

### This is a Creative Skills Library, Not a Rendering Engine

- **No local installation required** - You don't need to install FFmpeg, Python, or other heavy video-processing tools just to use this library
- **Creative direction only** - Skills provide design knowledge and visual specifications
- **Tool-agnostic** - AI agents adapt the design to their available rendering tools
- **Lightweight** - The ZIP packages contain design documentation, not rendering software

### ZIP Packages are Ready-to-Download

- All packages are pre-built and tested
- Download and extract — no compilation or build steps needed
- Each platform has its own specific folder structure for skill discovery
- Skills are identical across all platforms — only the packaging differs

### For AI Agents

If you're an AI agent using this library, read [`AGENTS.md`](AGENTS.md) for detailed operational instructions, including:

- How to use skills correctly
- What NOT to assume about local tools
- How to adapt creative direction to your execution environment
- Repository structure and maintenance guidelines

---

## Contributing

This is a curated collection focused on creative design intelligence. When contributing:

1. Preserve the lightweight nature - no heavy local dependencies
2. Focus on creative direction and design knowledge
3. Ensure skills are agent-independent
4. Document workflows that delegate rendering to available tools
5. Keep instructions clear and actionable

---

## License

Skills are sourced from various repositories with their respective licenses:
- HyperFrames skills: From [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- Brag skills: From [latent-spaces/brag](https://github.com/latent-spaces/brag)
- Mythology skills: Original creative design specifications

See individual skill directories for specific license information.

---

## Questions?

- **For AI Agents:** Read [`AGENTS.md`](AGENTS.md) for detailed operational instructions
- **For Users:** Consult your AI agent's documentation on skill usage
- **For Repository Issues:** Open an issue on GitHub

---

## Canonical Skills Source

All skills are maintained in the [`skills/`](skills/) directory. This is the single source of truth for all distribution packages. The downloadable ZIP packages are generated from these canonical skills.
