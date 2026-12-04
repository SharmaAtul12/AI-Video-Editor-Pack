# AGENTS.md — AI Video Design Skills Library

> **Central Instructions for AI Agents**  
> **Repository:** AI-VIDEO-EDITOR (AI Video Editor Pack)  
> **Purpose:** Agent-independent video design skills library

This file provides instructions for all AI agents (Claude Desktop, Kiro, Antigravity, Codex, and others) operating in this workspace.

---

## Core Philosophy

**You are using a creative design skills library, not a local video rendering engine.**

This repository provides reusable creative intelligence for video design. Your role is to:

1. **Read and understand** the relevant skills from `skills/`
2. **Apply creative direction** from the skills to plan videos
3. **Delegate rendering** to available tools in your execution environment
4. **Never assume** local FFmpeg, Kokoro, Whisper, or heavy processing dependencies exist

---

## Repository Structure

```
AI-VIDEO-EDITOR/
├── skills/                  # Canonical source (DO NOT EDIT agent directories directly)
├── .agents/skills/          # Skill discovery for Antigravity & Codex (synced)
├── .claude/skills/          # Skill discovery for Claude Code (synced)
├── .kiro/skills/            # Skill discovery for Kiro IDE (synced)
├── scripts/                 # Maintenance utilities
├── AGENTS.md                # This file
└── README.md                # User-facing documentation
```

---

## Skill Discovery & Usage

### 1. Canonical Source: `skills/`

All skills are defined in `skills/<skill-name>/SKILL.md`. This is the **only** source of truth.

**Never edit files in:**
- `.agents/skills/`
- `.claude/skills/`
- `.kiro/skills/`

These are synchronized copies for agent discovery. Edits must go in `skills/` and be synced via scripts.

### 2. Reading Skills

Before using any skill:

1. **Read the complete `SKILL.md`** file for that skill
2. Understand its creative direction, visual principles, and workflow
3. Check what tools or services it requires
4. Adapt the workflow to your available execution environment

### 3. Available Skills (14 Total)

#### **Mythology Visual Styles** (7 skills)
Pure creative design specifications for Indian/Hindu mythology storytelling:

- `mythology-folk-scroll` - Flat decorative scroll art, profile silhouettes, geometric borders
- `mythology-cutout-puppets` - Bold 2D articulated puppets with thick outlines
- `mythology-luminous-diorama` - 2.5D layered temple scenes with depth and focal lighting
- `mythology-painterly-storybook` - Semi-realistic illustrated epic style
- `mythology-cinematic-cel` - Heroic cel-shaded animation with dramatic cuts
- `mythology-chibi-cartoon` - Minimal chibi characters for family storytelling
- `mythology-pixel-art` - 16-bit retro sprite-based storytelling

**Key trait:** These provide **design direction only**. They specify:
- Visual aesthetics and color palettes
- Character design principles
- Animation grammar and motion rules
- Composition and framing guidelines
- Caption placement and typography
- Music and sound design principles

**They do NOT:**
- Require local rendering engines
- Mandate specific software installation
- Assume FFmpeg, Python, or other dependencies

**Your job:** Read the design spec, plan the video, and use **your available tools** to render.

#### **HyperFrames Integration** (4 skills)
Skills for the external HyperFrames service (HTML-to-video):

- `hyperframes` - Core workflow and rendering contracts
- `hyperframes-cli` - CLI command reference
- `hyperframes-registry` - 450+ ready-made components and blocks
- `reverse-any-video` - Frame-by-frame video reconstruction

**Key trait:** These delegate to the **HyperFrames external service**. They don't require local heavy processing.

#### **Creative Workflows** (3 skills)

- `brag` - Launch video creation using HyperFrames
- `brag-slim` - Lightweight launch videos with minimal dependencies
- `style-sampling` - Creating episodes in proven video styles

---

## Critical Rules

### Rule 1: Never Assume Local Engine Exists

**DO NOT:**
- Install or require FFmpeg, FFprobe, or yt-dlp
- Install or require Python environments (Kokoro, Whisper, numpy, scipy)
- Install or require Node.js rendering packages beyond what's needed for lightweight scripts
- Download AI models or create local caches
- Build local TTS or transcription pipelines
- Create custom video rendering engines

**DO:**
- Use external services when available (e.g., HyperFrames for HTML-to-video)
- Delegate rendering to the user's existing tools or services
- Focus on creative planning and design specification
- Check what tools are actually available before promising outputs

### Rule 2: Skill Selection Based on Available Tools

When a user requests a video:

1. **Understand the creative direction** - Read relevant mythology or design skills
2. **Check your environment** - What rendering tools do you actually have access to?
3. **Choose the right workflow:**
   - If HyperFrames is available → Use hyperframes skills
   - If the user has specific tools → Adapt the design to those tools
   - If no rendering capability → Provide detailed design specification and storyboard
4. **Be honest** - If you can't render, say so and provide the design instead

### Rule 3: User Provides Key Inputs

Expect the user to provide:

- **Narration audio** (their own recording)
- **Video topic** and creative requirements
- **Reference images** or assets (optional)
- **Rendering preferences** (which tools to use)

**DO NOT** automatically:
- Generate synthetic narration without asking
- Download reference media without permission
- Install heavy dependencies
- Assume what the user wants

### Rule 4: Preserve Creative Identity

The mythology skills contain detailed creative specifications developed with care. When using them:

- **Respect the design principles** - Don't dilute or oversimplify
- **Maintain visual identity** - Follow color palettes, character design rules, composition guidelines
- **Preserve cultural context** - Don't conflate different traditions or add stereotypes
- **Keep the aesthetic** - Don't default to generic "Indian" visuals

### Rule 5: Synchronization Protocol

If you need to modify or add skills:

1. **Edit only in `skills/`** - Never edit agent-specific directories directly
2. **Maintain YAML frontmatter** - Each SKILL.md needs proper `name` and `description`
3. **Run sync after changes:**
   - macOS/Linux: `bash scripts/sync-skills.sh`
   - Windows: `powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\sync-skills.ps1`
4. **Validate changes:** `node scripts/validate-skills.mjs`

### Rule 6: Clear Communication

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
4. Design the storyboard following folk-scroll principles:
   - Flat decorative illustration style
   - Profile silhouettes with geometric borders
   - Midnight plum, indigo, vermilion, mustard palette
   - Upper-sky caption placement
   - Plucked-string musical direction
5. Check your available rendering tools:
   - **If you have image generation + compositor**: Create layered scenes and render
   - **If you only have planning tools**: Provide detailed storyboard with visual specifications
   - **If HyperFrames available**: Build HTML composition following the design
6. Deliver what you can actually produce

### Example 2: Launch Video with HyperFrames

**User request:** "Make a launch video for my SaaS app using /brag."

**Your workflow:**

1. Read `skills/brag/SKILL.md`
2. Check if you have access to HyperFrames service
3. If yes: Follow the brag workflow to create HTML composition
4. If no: Use `brag-slim` or explain limitation and offer design specification

### Example 3: Style Analysis

**User request:** "Analyze this reference video's style using reverse-any-video."

**Your workflow:**

1. Read `skills/reverse-any-video/SKILL.md`
2. This skill requires HyperFrames Pro - check availability
3. If available: Follow frame-by-frame reconstruction workflow
4. If not: Offer manual style analysis and design documentation

---

## Skill Types Reference

### Type A: Pure Creative Design Skills
**Examples:** All 7 mythology skills

**Characteristics:**
- Provide visual direction and design principles
- No dependency on specific software
- Adaptable to any rendering pipeline
- Focus on aesthetics, composition, storytelling

**Agent approach:**
- Read for creative inspiration
- Apply principles to your workflow
- Adapt to available tools
- Preserve design integrity

### Type B: External Service Skills
**Examples:** hyperframes, hyperframes-cli, hyperframes-registry, reverse-any-video, style-sampling

**Characteristics:**
- Integrate with external services (HyperFrames)
- Don't require local heavy processing
- May require service access/subscription
- Provide specific workflow instructions

**Agent approach:**
- Check service availability first
- Follow integration instructions
- Handle authentication/access
- Respect service limitations

### Type C: Lightweight Workflow Skills
**Examples:** brag, brag-slim

**Characteristics:**
- Provide workflow orchestration
- May delegate to other skills or services
- Minimal local dependencies
- Focus on coordination and planning

**Agent approach:**
- Read dependencies
- Check tool availability
- Coordinate between skills
- Adapt workflow as needed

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

## Troubleshooting

### "Skill X requires tool Y which I don't have"

**Solution:** 
- Provide the design specification instead of rendered output
- Offer alternative workflows with available tools
- Be transparent with the user about limitations

### "User wants local rendering but I have no rendering engine"

**Solution:**
- Explain that this is a design library, not a rendering engine
- Provide comprehensive storyboard and asset specifications
- Suggest external tools or services the user can use
- Offer to integrate with tools they provide

### "Synced skills are out of date"

**Solution:**
- Run the appropriate sync script for the platform
- Validate with `node scripts/validate-skills.mjs`
- Check git status to understand what changed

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

## Questions & Extensions

**Adding new skills?**
- Create in `skills/<name>/SKILL.md` with proper frontmatter
- Run sync scripts to propagate
- Validate structure
- Document in README.md

**Modifying existing skills?**
- Edit canonical `skills/<name>/SKILL.md` only
- Sync to agent directories
- Validate changes
- Test with actual use cases

**Reporting issues?**
- Check if it's a design skill issue or rendering limitation
- Distinguish between skill content and execution environment
- Provide context: which agent, which skill, what was attempted

---

**Remember:** This is a creative intelligence library. Your job is to understand, adapt, and apply design knowledge - not to be a video rendering engine.
