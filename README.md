# AI Video Editor Pack

An **agent-independent** collection of reusable creative video-design skills for AI coding agents.

## What This Is

This repository provides **creative design knowledge** for video production, not a local rendering engine. It contains skills that instruct AI agents (Claude Desktop, Kiro, Google Antigravity, Codex, and other compatible agents) on:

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

## Skills Overview

This repository contains **14 curated skills**:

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
├── .agents/skills/          # Synced skills for Antigravity & Codex
├── .claude/skills/          # Synced skills for Claude Code
├── .kiro/skills/            # Synced skills for Kiro IDE
├── skills/                  # Canonical source for all skills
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
├── scripts/
│   ├── sync-skills.sh       # Sync skills to agent directories
│   ├── sync-skills.ps1      # Windows PowerShell sync script
│   └── validate-skills.mjs  # Validate skill structure
├── AGENTS.md                # Instructions for AI agents
├── README.md                # This file
├── skills-lock.json         # Skill version tracking
└── .gitignore
```

## Setup for AI Agents

### Skill Discovery

Each AI agent discovers skills from its respective directory:

- **Antigravity & Codex**: `.agents/skills/`
- **Claude Code (Desktop)**: `.claude/skills/`
- **Kiro IDE**: `.kiro/skills/`

All agent directories are automatically synchronized with the canonical `skills/` source.

### Using Skills

1. **For AI Agents**: Read `AGENTS.md` for complete instructions on how to use this skill library
2. **For Users**: Simply reference skills by name when working with your AI agent. For example:
   - "Use mythology-folk-scroll to design a video about Ramayana"
   - "Create a launch video using brag"
   - "Apply mythology-pixel-art style to this narration"

## Maintenance

### Syncing Skills

After adding or modifying skills in `skills/`, synchronize to agent directories:

**macOS/Linux:**
```bash
bash scripts/sync-skills.sh
```

**Windows (PowerShell):**
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\sync-skills.ps1
```

### Validating Skills

Ensure all skills have proper structure and are synced correctly:

```bash
node scripts/validate-skills.mjs
```

This checks:
- Each skill has a valid `SKILL.md` with proper frontmatter
- Skill names match their directory names
- All agent directories are properly synchronized
- No drift between canonical and synced versions

## Adding New Skills

1. Create a new directory in `skills/<skill-name>/`
2. Add a `SKILL.md` file with YAML frontmatter:
   ```yaml
   ---
   name: skill-name
   description: Brief description of what this skill does
   ---
   ```
3. Add skill content below the frontmatter
4. Run the sync script to propagate to agent directories
5. Validate with `node scripts/validate-skills.mjs`

## Skill Structure

Each skill must have:

- **Directory**: `skills/<skill-name>/`
- **SKILL.md**: Main skill file with YAML frontmatter containing:
  - `name`: Must match the directory name
  - `description`: Brief description for agent discovery
- **Content**: Detailed instructions, visual references, design principles, workflows, etc.

## Contributing

This is a curated collection focused on creative design intelligence. When contributing:

1. Preserve the lightweight nature - no heavy local dependencies
2. Focus on creative direction and design knowledge
3. Ensure skills are agent-independent
4. Document workflows that delegate rendering to available tools
5. Keep instructions clear and actionable

## License

Skills are sourced from various repositories with their respective licenses:
- HyperFrames skills: From [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- Brag skills: From [latent-spaces/brag](https://github.com/latent-spaces/brag)
- Mythology skills: Original creative design specifications

See individual skill directories for specific license information.

## Questions?

- **For AI Agents**: Read `AGENTS.md` for detailed operational instructions
- **For Users**: Consult your AI agent's documentation on skill usage
- **For Contributors**: Review existing skills for structure and style examples
