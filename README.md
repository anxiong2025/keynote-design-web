# Keynote Design Web

AI-powered presentation generator with visual editor. Create professional keynote-quality slides from a topic or reference material.

> Looking for the Claude Code skill? See [keynote-design](https://github.com/anxiong2025/keynote-design) (standalone skill, no web server needed).

## Features

- **AI Slide Generation** — Describe a topic or paste reference material, get a full presentation
- **6 Themes** — Black, Gradient, White, Wave, Minimal, Indigo
- **11 Slide Types** — Title, Content, Quote, Two-Column, Diagram (5 styles), Stats, Hero Image, Code, Section, Closing
- **Visual Editor** — Drag elements, edit text inline, add annotation boxes
- **Presentation Mode** — Fullscreen with build animations and transitions
- **PDF Export** — Print-based export with all slides rendered
- **Content Presets** — JSON-based presets that control AI generation tone, structure, and quality

## Quick Start

```bash
git clone git@github.com:anxiong2025/keynote-design.git keynote-design-web
cd keynote-design-web
npm install
node server.js
```

Open [http://localhost:3456](http://localhost:3456)

### Prerequisites

- Node.js 18+
- Claude Code CLI configured (provides AI backend via `@anthropic-ai/claude-agent-sdk`)

## Usage

### 1. Generate a Presentation

- Enter a topic (e.g., "AI Agent Architecture") or paste reference text
- Select a theme and content preset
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

## Content Presets

Presets are JSON files in `/presets/` that control how AI generates content:

| Preset | Style |
|--------|-------|
| `apple-keynote` | Dramatic, minimal, Apple-style |
| `tech-share` | Technical deep-dive with data |
| `product-launch` | Product announcement |
| `product-demo` | Live demo walkthrough |
| `product-review` | Design review |
| `business` | Business report |

### Creating a Custom Preset

Create a JSON file in `/presets/`:

```json
{
  "id": "my-preset",
  "name": "My Preset",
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
keynote-design-web/
  index.html         # Frontend (editor, themes, rendering, animations)
  server.js          # Express backend (AI generation, prompt builder)
  presets/            # Content preset JSON files
  package.json
```

## Tech Stack

- **Frontend**: Vanilla HTML/CSS/JS (zero framework dependencies)
- **Backend**: Express.js
- **AI**: Claude via `@anthropic-ai/claude-agent-sdk`
- **Diagrams**: Built-in HTML renderer + Mermaid.js fallback

## License

MIT
