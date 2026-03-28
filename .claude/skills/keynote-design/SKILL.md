---
name: keynote-design
description: Generate and manage AI-powered presentations through the Keynote Design web app. Use when the user wants to create presentations, add/modify skills, customize themes, or enhance the editor. Covers the full stack — Express backend, prompt engineering, slide rendering, and visual editor.
---

# Keynote Design Web App

A web-based AI presentation generator with visual editor. Express backend calls Claude API to generate slide JSON, rendered by a zero-dependency frontend with drag-and-drop editing, 6 themes, animations, and presentation mode.

## Architecture Overview

```
index.html          — Frontend: editor, themes, rendering, animations (~3500 lines)
server.js           — Express backend: prompt builder, Claude API integration
skills/*.json       — Skill presets: tone, structure, density, content rules
```

### Data Flow

```
User input (topic + ref material + skill)
    → server.js buildPrompt()      — assembles prompt from skill config + quality rules
    → Claude API                   — returns JSON array of slides
    → index.html renderSlideHTML() — converts each slide object to themed HTML
    → Visual editor                — drag, edit, annotate, present, export
```

## Core Principles

1. **Zero Frontend Dependencies** — Single HTML file, all CSS/JS inline. No React, no build tools.
2. **Content Quality Over Quantity** — Every slide must deliver one clear insight with data or evidence. No filler.
3. **Viewport Fitting** — All content must fit within the slide area. Content overflows? Split into multiple slides.
4. **Skill-Driven Generation** — Skills are the quality control layer. They define not just style but content standards.

---

## Slide Types

| Type | Fields | Use For |
|------|--------|---------|
| `title` | eyebrow, title, subtitle | Opening slide |
| `content` | eyebrow, title, body?, points[]? | Body slides with bullet points |
| `quote` | quote, author? | Impact quotes |
| `two-col` | leftLabel, leftTitle, leftPoints[], rightLabel, rightTitle, rightPoints[] | Comparisons, before/after |
| `section` | eyebrow, title | Section dividers |
| `stats` | eyebrow, title, stats:[{number, label}] | Key metrics with counter animation |
| `hero-image` | eyebrow, title, subtitle?, imageUrl | Full-bleed background image |
| `code` | eyebrow, title, language, code | Code showcase with syntax highlighting |
| `diagram` | eyebrow, title, diagramStyle, ...data | Architecture, flows, timelines |
| `closing` | eyebrow, title, subtitle? | Final slide |

### Diagram Sub-Types

- `diagramStyle:"layered"` + `layers:[{label, desc?, color, items[], arrow?}]`
- `diagramStyle:"flow"` + `nodes:[{label, desc?, arrow?}]`
- `diagramStyle:"timeline"` + `steps:[{label, desc?}]`
- `diagramStyle:"comparison"` + `left:{title, items[]}, right:{title, items[]}`
- `diagramStyle:"radial"` + `center:"Hub", nodes:["A","B","C"]`

---

## Themes

6 built-in themes, selected via top bar pills:

| ID | Name | Background | Best For |
|----|------|-----------|----------|
| `black` | Pure Black | #000000 | Keynotes, dramatic |
| `gradient` | Gradient | Pink/orange/purple gradient | Creative, bold |
| `white` | Pure White | #ffffff | Business, formal |
| `wave` | Wave | Deep indigo gradient | Technical, modern |
| `minimal` | Minimal | #f5f5f7 light gray | Editorial, clean |
| `indigo` | Indigo | Dark blue | Deep-dive, intellectual |

Each theme defines: background, text colors, accent colors, deco elements, font overrides, code block syntax colors.

---

## Skill System

Skills are JSON files in `/skills/` that control AI generation quality. They are loaded at server startup and injected into prompts via `buildPrompt()`.

### Skill JSON Schema

```json
{
  "id": "unique-id",
  "name": "Display Name",
  "description": "One-line description shown in UI",
  "icon": "emoji",
  "theme": "black|gradient|white|wave|minimal|indigo",

  "animation": {
    "level": "dramatic|moderate|subtle",
    "titleGradient": true,
    "shimmer": true,
    "particles": true,
    "glowPulse": true,
    "buildMode": "step-by-step|all-at-once"
  },

  "structure": {
    "required": [
      { "type": "title", "note": "context for AI" },
      { "type": "closing", "note": "context for AI" }
    ],
    "preferred": ["content", "stats", "diagram"],
    "avoid": ["two-col"],
    "flow": "problem → solution → proof → action"
  },

  "tone": {
    "voice": "confident, data-driven, conversational",
    "banned": ["synergy", "leverage", "comprehensive"],
    "maxWordsPerPoint": 18,
    "maxPointsPerSlide": 5,
    "titleStyle": "short-punchy"
  },

  "density": "minimal|medium|high",

  "contentRules": [
    "Every claim must have a supporting data point or example",
    "Titles must state the insight, not the category",
    "Stats slides need comparison baselines (vs industry avg, vs last quarter)"
  ],

  "examples": {
    "goodTitle": "Skills Cut Review Time by 73%",
    "badTitle": "About Code Review Optimization",
    "goodPoint": "Uber grew from 2 to 500+ skills in 6 months",
    "badPoint": "Skills can help teams improve efficiency"
  }
}
```

### How Skills Affect Prompts

```
buildPrompt(topic, count, lang, skill, refContent)
    ↓
1. Language directive (zh/en)
2. Voice + topic + count from skill
3. Reference material (if provided, up to 15K chars)
4. Structure: flow, required types, preferred/avoid
5. Density limits (points per slide, words per point)
6. Tone: title style, banned phrases
7. contentRules (MUST follow directives)
8. Good/bad examples (most effective for quality)
9. General quality rules (narrative arc, So What test, etc.)
10. Type definitions (JSON schema for each slide type)
```

### Creating a New Skill

1. Create `skills/my-skill.json` following the schema above
2. Restart server — skill auto-loads from the `/skills/` directory
3. It appears in the frontend skill picker automatically

---

## Frontend Architecture (index.html)

### Key Functions

| Function | Purpose |
|----------|---------|
| `renderSlideHTML(slide, index, total, editable, buildMode)` | Converts slide JSON → themed HTML |
| `showSlide(idx, fromPresentation, revealAll)` | Displays slide in editor + fullscreen, triggers animations |
| `applyBuildState(container, step, total)` | Controls step-by-step reveal in presentation mode |
| `getBuildSteps(slide)` | Returns number of build steps per slide type |
| `highlight(code, lang)` | Zero-dependency syntax highlighter (8 languages) |
| `animateCounter(el, target, duration)` | easeOutBack counter animation for stats |
| `renderHtmlDiagram(slide)` | Renders diagram sub-types to HTML |
| `buildSidebar()` | Generates slide thumbnail list |
| `setupDragSystem(slideEl)` | Enables drag-to-reposition for editor elements |
| `addAnnotation(slideEl, ann)` | Creates draggable text annotation boxes |
| `exportPDF()` | Renders all slides for browser print-to-PDF |

### CSS Structure

The CSS is organized in themed blocks:

```
:root variables → Base .slide → Theme variants (.slide.theme-black, etc.)
→ Components (col, points, quote, code-block, stats-grid, hero-bg)
→ Editor chrome (sidebar, topbar, bottombar, canvas-area)
→ Drag system → Transitions → Animations → Diagrams → Print styles
```

### Important CSS Rules

- `.slide` is `display: flex; flex-direction: column; width: 100%; height: 100%`
- Decorative elements (`.slide-deco-1`, `.particle`, `.edit-hint`, etc.) MUST be `position: absolute` to not affect flex layout
- Content elements get `position: relative; z-index: 1` via whitelist selector
- `html` has `overflow: hidden` to prevent `scrollIntoView` page drift

---

## Backend Architecture (server.js)

### Routes

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/skills` | GET | Returns list of available skills |
| `/api/generate` | POST | Generates slides via Claude API |
| `/*` | GET | Static file serving (index.html, etc.) |

### POST /api/generate

Request body:
```json
{
  "topic": "AI Agent Architecture",
  "count": 10,
  "lang": "zh",
  "skillId": "apple-keynote",
  "refContent": "optional reference text..."
}
```

Response:
```json
{
  "text": "[{\"type\":\"title\", ...}, ...]"
}
```

The frontend parses the JSON array from the response text, handling markdown code fences.

---

## Common Modification Tasks

### Adding a New Slide Type

1. **server.js** — Add type to `typeDefs` string in `buildPrompt()`
2. **index.html** — Add CSS styles for the new type
3. **index.html** — Add case to `getBuildSteps()`
4. **index.html** — Add case to `renderSlideHTML()`
5. **index.html** — Handle in `showSlide()` if special behavior needed (e.g., animations)

### Adding a New Theme

1. **index.html** — Add `.slide.theme-{name}` CSS block with all component overrides
2. **index.html** — Add theme pill in topbar HTML
3. **index.html** — Add thumbnail background in `getThumbBg()`

### Modifying Prompt Quality

1. **server.js** — Edit `qualityRules` string for global rules
2. **skills/*.json** — Edit `contentRules` array for per-skill rules
3. **skills/*.json** — Update `examples` with better good/bad pairs

### Adding Editor Features

All editor features live in `index.html`. The pattern is:
1. Add CSS for the UI element
2. Add HTML (button, panel, etc.)
3. Add JS with event listeners
4. Hook into `showSlide()` if it needs to render per-slide

---

## Content Quality Standards

These are enforced via prompt engineering. When modifying prompts, maintain these standards:

1. **Every slide = one insight.** No filler, no "overview" slides that say nothing.
2. **Titles are opinions, not labels.** "Skills Cut Deploy Time 60%" not "About Deployment".
3. **Points need evidence.** Data, examples, comparisons — never "improves efficiency".
4. **Narrative arc required.** Problem → understanding → solution → proof → action.
5. **Slide type variety.** Never 3 same-type slides in a row. Rhythm matters.
6. **So What test.** Every point must answer why the audience should care.
