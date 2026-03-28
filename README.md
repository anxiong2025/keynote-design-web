# Keynote Design

AI-powered presentation generator with a visual editor. Create professional keynote-quality slides from a topic or reference material.

![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![License](https://img.shields.io/badge/license-MIT-blue)

## Features

- **AI Slide Generation** — Describe a topic or paste reference material, get a full presentation
- **6 Themes** — Black, Gradient, White, Wave, Minimal, Indigo
- **10 Slide Types** — Title, Content, Quote, Two-Column, Diagram, Stats, Hero Image, Code, Section, Closing
- **5 Diagram Styles** — Layered, Flow, Timeline, Comparison, Radial
- **Visual Editor** — Drag elements, edit text inline, add annotations
- **Presentation Mode** — Fullscreen with build animations and transitions
- **PDF Export** — Print-based export with all slides rendered
- **Skill System** — Preset styles that control tone, structure, density, and content quality

## Quick Start

### Prerequisites

- Node.js 18+
- Claude Code CLI configured (provides the AI backend via `@anthropic-ai/claude-agent-sdk`)

### Install & Run

```bash
git clone git@github.com:anxiong2025/keynote-design.git
cd keynote-design
npm install
node server.js
```

Open [http://localhost:3456](http://localhost:3456) in your browser.

## Usage

### 1. Generate a Presentation

- Enter a topic (e.g., "AI Agent Architecture") or paste reference text
- Select a theme and skill preset
- Click **Generate**

### 2. Edit Slides

- **Click text** to edit inline
- **Drag elements** to reposition
- **Press T** or click the **Text** button to add annotation boxes
- **Add/delete slides** from the sidebar or top bar

### 3. Present

- Click **Present** or press `F` for fullscreen
- `Space` / `→` to advance, `←` to go back
- `Esc` to exit

### 4. Export PDF

- Click **Export** in the top bar
- Use browser's "Save as PDF" in the print dialog

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `→` / `Space` | Next slide / build step |
| `←` | Previous slide / build step |
| `F` | Enter presentation mode |
| `Esc` | Exit presentation mode |
| `T` | Add text annotation |
| `⌘+` / `⌘-` | Zoom in / out |

## Skills

Skills are JSON presets in the `/skills` directory that control how AI generates content:

| Skill | Style |
|-------|-------|
| `apple-keynote` | Dramatic, minimal, Apple-style |
| `tech-share` | Technical deep-dive |
| `product-launch` | Product announcement |
| `product-demo` | Live demo walkthrough |
| `product-review` | Design review |
| `business` | Business report |

### Creating a Custom Skill

Create a JSON file in `/skills`:

```json
{
  "id": "my-skill",
  "name": "My Skill",
  "description": "Custom presentation style",
  "theme": "black",
  "structure": {
    "required": [
      { "type": "title", "note": "opening slide" },
      { "type": "closing", "note": "call to action" }
    ],
    "preferred": ["content", "stats", "diagram"],
    "avoid": ["two-col"],
    "flow": "problem → solution → proof → action"
  },
  "tone": {
    "voice": "confident and data-driven",
    "banned": ["synergy", "leverage"],
    "titleStyle": "short-punchy"
  },
  "density": "medium",
  "contentRules": [
    "Every claim must have a supporting data point",
    "Use before/after comparisons to show impact"
  ],
  "examples": {
    "goodTitle": "Deploy 3x Faster with CI Skills",
    "badTitle": "Introduction to CI/CD Optimization"
  }
}
```

## Project Structure

```
keynote-design/
  index.html       # Frontend (editor, themes, rendering, animations)
  server.js        # Express backend (AI generation, prompt builder)
  skills/          # Skill preset JSON files
  package.json
```

## Tech Stack

- **Frontend**: Vanilla HTML/CSS/JS (zero framework dependencies)
- **Backend**: Express.js
- **AI**: Claude via `@anthropic-ai/claude-agent-sdk`
- **Diagrams**: Built-in HTML renderer + Mermaid.js fallback
