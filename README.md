# Keynote Design

A Claude Code skill for generating professional, insight-driven presentations — from a topic, reference material, or both.

## What This Does

**Keynote Design** generates Apple Keynote-quality HTML presentations with zero dependencies. It focuses on **content quality** — every slide must deliver a clear insight with evidence, not generic summaries.

### Two Ways to Use

1. **As a Claude Code Skill** — Type `/keynote-design` in Claude Code to generate self-contained HTML presentations
2. **As a Web App** — Run the Express server for a visual editor with drag-and-drop, themes, and live presentation mode

### Key Features

- **Zero Dependencies** — Single HTML files with inline CSS/JS. Opens in any browser.
- **Content Quality First** — Every title is an opinion, every point has evidence, every slide earns its place.
- **11 Slide Types** — Title, Content, Quote, Two-Column, Diagram (5 styles), Stats, Hero Image, Hero Video, Code, Section, Closing
- **8 Visual Presets** — Midnight, Neon Signal, Deep Indigo, Dark Botanical, Clean White, Paper Minimal, Electric Gradient, Ocean Wave
- **Build Animations** — Step-by-step reveals, staggered entrances, Ken Burns, Magic Move (FLIP transitions)
- **Responsive** — clamp()-based typography, dvh viewport units, breakpoints from 500px to 1440px+

## Installation

### As a Claude Code Skill

Clone directly to your skills directory:

```bash
git clone https://github.com/anxiong2025/keynote-design.git ~/.claude/skills/keynote-design
```

Then use it in Claude Code:

```
/keynote-design

> "Create a 12-slide presentation about AI Agent architecture"
```

### As a Web App

```bash
git clone https://github.com/anxiong2025/keynote-design.git
cd keynote-design
npm install
node server.js
```

Open [http://localhost:3456](http://localhost:3456)

**Prerequisites for Web App:**
- Node.js 18+
- Claude Code CLI configured (provides AI backend via `@anthropic-ai/claude-agent-sdk`)

## Usage (Claude Code Skill)

### Generate from a Topic

```
/keynote-design "Scaling AI Skills Across an Enterprise"
```

### Generate from Reference Material

```
/keynote-design from notes.md
```

The skill will:
1. Analyze your content and plan a narrative arc
2. Ask which visual preset matches your audience
3. Generate a complete HTML presentation
4. Open it in your browser

### Workflow

| Phase | What Happens |
|-------|-------------|
| **Plan** | Analyze topic/material, design narrative arc (problem → insight → proof → action) |
| **Theme** | Choose from 8 presets or let the skill recommend based on content |
| **Generate** | Output a single self-contained HTML file with all CSS/JS inline |
| **Present** | Arrow keys to navigate, Space to advance builds, F for fullscreen |

## Usage (Web App)

### Generate
- Enter a topic or paste reference material
- Select a theme and skill preset
- Click **Generate**

### Edit
- **Click text** to edit inline
- **Drag elements** to reposition
- **Press T** to add text annotation boxes
- **Add/delete slides** from the sidebar

### Present
- Click **Present** or press `F` for fullscreen
- `Space` / `→` to advance, `←` to go back
- `Esc` to exit

### Export
- Click **Export** for print-to-PDF

## Visual Presets

| Preset | Vibe | Best For |
|--------|------|----------|
| Midnight | Dramatic, Apple-style, pure black | Keynotes, vision talks |
| Neon Signal | Bold, futuristic, high-energy | Startup pitches, demos |
| Deep Indigo | Thoughtful, technical, intellectual | Tech shares, deep dives |
| Dark Botanical | Elegant, warm, premium | Design reviews, brand talks |
| Clean White | Professional, clear, trustworthy | Business reports, formal |
| Paper Minimal | Refined, editorial, quiet | Academic, design critique |
| Electric Gradient | Energetic, creative, vivid | Product launches, creative |
| Ocean Wave | Technical but warm, modern | Engineering talks, dev conf |

## Content Presets (Web App)

The web app includes JSON-based content presets in `/presets/` that control AI generation tone, structure, and quality:

| Preset | Style |
|--------|-------|
| `apple-keynote` | Dramatic, minimal, Apple-style |
| `tech-share` | Technical deep-dive with data |
| `product-launch` | Product announcement |
| `product-demo` | Live demo walkthrough |
| `product-review` | Design review |
| `business` | Business report |

## Architecture

This skill uses **progressive disclosure** — the main `SKILL.md` is a concise map, with supporting files loaded on-demand:

| File | Purpose | Loaded When |
|------|---------|-------------|
| `SKILL.md` | Core workflow, slide types, HTML template | Always |
| `style-presets.md` | 8 curated visual presets with fonts/colors/signatures | Choosing theme |
| `viewport-base.css` | Mandatory responsive CSS (clamp, dvh, breakpoints) | Generating HTML |
| `animation-patterns.md` | Entrance/transition/background animation reference | Generating HTML |

### Web App Files

| File | Purpose |
|------|---------|
| `index.html` | Frontend: editor, themes, rendering, animations |
| `server.js` | Express backend: prompt builder, Claude API |
| `presets/*.json` | Content presets for AI generation |

## Content Quality Philosophy

Great presentations are not summaries — they are arguments. Every slide must:

1. **State an opinion** — Titles say what you believe, not what you'll discuss
2. **Show evidence** — Data, examples, comparisons. Never vague claims.
3. **Answer "So What?"** — Every point explains why the audience should care
4. **Follow a narrative** — Problem → Context → Solution → Proof → Action

## Requirements

- [Claude Code](https://claude.ai/claude-code) CLI (for both skill and web app)
- Node.js 18+ (for web app only)

## License

MIT
