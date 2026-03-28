const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname)));

// ── Load skills ────────────────────────
const skillsDir = path.join(__dirname, 'presets');
const skills = {};

fs.readdirSync(skillsDir)
  .filter(f => f.endsWith('.json'))
  .forEach(f => {
    const skill = JSON.parse(fs.readFileSync(path.join(skillsDir, f), 'utf-8'));
    skills[skill.id] = skill;
    console.log(`  Loaded skill: ${skill.id} — ${skill.name}`);
  });

app.get('/api/skills', (req, res) => {
  res.json(Object.values(skills).map(s => ({
    id: s.id, name: s.name, description: s.description,
    icon: s.icon, theme: s.theme, animation: s.animation
  })));
});

// ── Prompt builder: skill → concise prompt ──
function buildPrompt(topic, count, lang, skill, refContent) {
  const langLine = lang === 'zh' ? '用中文回答。' : 'Respond in English.';

  // Slide type definitions (always needed)
  const typeDefs = `Slide types:
- "title": { type, eyebrow, title, subtitle }
- "content": { type, eyebrow, title, body, points[] }
- "quote": { type, quote, author }
- "two-col": { type, leftLabel, leftTitle, leftPoints[], rightLabel, rightTitle, rightPoints[] }
- "diagram": { type, eyebrow, title, diagramStyle, ...data } — HIGH QUALITY HTML diagram. Choose ONE style:
  * diagramStyle:"layered" + layers:[{label,desc?,color("purple"|"yellow"|"orange"|"blue"|"red"|"green"|"teal"),items:[],arrow?}] — for architecture, stack layers
  * diagramStyle:"flow" + nodes:[{label,desc?,arrow?}] — for processes, pipelines
  * diagramStyle:"timeline" + steps:[{label,desc?}] — for roadmaps, phases
  * diagramStyle:"comparison" + left:{title,items[]}, right:{title,items[]} — for vs/comparison
  * diagramStyle:"radial" + center:"Hub", nodes:["A","B","C"] — for hub-spoke relationships
  Pick the style that best matches the content. Use 3-6 items per diagram. Keep labels short (2-4 words).
- "stats": { type, eyebrow, title, stats:[{number, label}] } — key metrics with counter animation. number can include suffix like "10M+", "99.9%"
- "hero-image": { type, eyebrow, title, subtitle?, imageUrl } — full-bleed background image slide
- "code": { type, eyebrow, title, language, code } — code showcase. language: javascript|python|go|rust|html|css|sql|shell
- "section": { type, eyebrow, title }
- "closing": { type, eyebrow, title, subtitle }`;

  // Reference material block
  const refBlock = refContent
    ? `\n\nReference material (deeply analyze this — extract core insights, data points, specific examples, and surprising findings. Synthesize, don't summarize):\n"""\n${refContent.slice(0, 15000)}\n"""\n`
    : '';

  const topicLine = topic
    ? `Topic: "${topic}".`
    : 'Derive the topic from the reference material.';

  // Content quality guidelines (always included)
  const qualityRules = `
Content quality rules:
- You are a senior consultant preparing a keynote for a top-tier tech conference.
- Every slide must deliver ONE clear insight. No filler slides, no generic platitudes.
- Titles should be opinionated and specific — state the insight, not the category.
  GOOD: "Skills Cut Code Review Time by 73%"  BAD: "About Code Review"
  GOOD: "三层架构让错误率降低 60%"  BAD: "系统架构介绍"
- Points must be concrete with data, examples, or specifics — not vague descriptions.
  GOOD: "Uber 从 2 个 Skill 扩展到 500+，覆盖全部 CI/CD 流程"  BAD: "Skills 可以帮助团队提升效率"
- Use the "So what?" test: if a point doesn't answer why the audience should care, rewrite it.
- body text should add context or framing that points alone can't convey — a bridge between the title's claim and the supporting evidence.
- stats slides: use real-world-scale numbers. Include comparison context in labels (e.g., "vs 业界平均 12%").
- quote slides: use quotes that are specific and attributable, not generic motivational phrases.
- diagram slides: choose the diagram style that genuinely clarifies structure — don't use diagrams for content that works better as bullet points.
- Narrative arc: open with a tension or problem → build understanding → reveal solution → prove with data → close with actionable takeaway.
- Vary slide types naturally: content → diagram → stats → quote creates rhythm. Never use 3 content slides in a row.
- ${lang === 'zh' ? '中文内容要自然流畅，避免翻译腔。专业术语可保留英文。' : 'Write naturally, not like a template.'}`;

  // No skill → generic
  if (!skill) {
    return `${langLine}
Generate ${count} slides. ${topicLine} Return ONLY a JSON array.
${refBlock}
${qualityRules}

${typeDefs}
Slide 1 = title, last = closing.`;
  }

  // Build constraints from skill
  const parts = [langLine, ''];

  // Voice & style in one line
  parts.push(`You write ${skill.tone.voice} presentations. ${topicLine} ${count} slides.`);
  if (refBlock) parts.push(refBlock);
  parts.push('');

  // Structure flow
  parts.push(`Flow: ${skill.structure.flow}`);

  // Required slots
  if (skill.structure.required.length) {
    parts.push(`Required: ${skill.structure.required.map(r => `${r.type}(${r.note})`).join(', ')}`);
  }

  // Preferences
  if (skill.structure.preferred.length) {
    parts.push(`Prefer: ${skill.structure.preferred.join(', ')}`);
  }
  if (skill.structure.avoid.length) {
    parts.push(`Avoid: ${skill.structure.avoid.join(', ')}`);
  }
  parts.push('');

  // Density & style rules
  const density = { minimal: 'max 3 points, max 12 words each', medium: 'max 5 points, max 18 words each', high: 'max 5 points, max 20 words each' };
  parts.push(`Density: ${density[skill.density] || density.medium}`);

  if (skill.tone.titleStyle === 'short-punchy') {
    parts.push('Titles: short & punchy, never longer than 8 words.');
  }

  // Banned phrases
  if (skill.tone.banned?.length) {
    parts.push(`Never use: ${skill.tone.banned.join('、')}`);
  }

  // Content quality rules from skill
  if (skill.contentRules?.length) {
    parts.push('');
    parts.push('Content rules (MUST follow):');
    skill.contentRules.forEach(r => parts.push(`- ${r}`));
  }

  // Good/bad examples (most effective prompt technique)
  if (skill.examples) {
    const ex = skill.examples;
    parts.push('');
    if (ex.goodTitle && ex.badTitle) {
      parts.push(`Title example: "${ex.goodTitle}" (good) vs "${ex.badTitle}" (bad)`);
    }
    if (ex.goodPoint && ex.badPoint) {
      parts.push(`Point example: "${ex.goodPoint}" (good) vs "${ex.badPoint}" (bad)`);
    }
  }

  parts.push('');
  parts.push(qualityRules);
  parts.push('');
  parts.push(typeDefs);
  parts.push('');
  parts.push('Return ONLY a JSON array. No markdown, no explanation.');

  return parts.join('\n');
}

// ── Generate endpoint ──────────────────
app.post('/api/generate', async (req, res) => {
  try {
    const { query } = await import('@anthropic-ai/claude-agent-sdk');
    const { topic, count, lang, skillId, refContent } = req.body;

    // Support legacy {prompt} format
    const finalPrompt = (topic || refContent)
      ? buildPrompt(topic, count || 7, lang || 'zh', skills[skillId], refContent)
      : req.body.prompt;

    console.log('--- PROMPT ---');
    console.log(finalPrompt);
    console.log('--- END PROMPT ---');

    let result = '';

    for await (const message of query({
      prompt: finalPrompt,
      options: {
        allowedTools: [],
        permissionMode: 'acceptEdits',
        maxTokens: 8192,
      }
    })) {
      if (message?.result && typeof message.result === 'string') {
        result = message.result;
      }
      if (message?.type === 'assistant' && message?.message?.content) {
        const parts = [];
        for (const block of message.message.content) {
          if (block.type === 'text' && typeof block.text === 'string') {
            parts.push(block.text);
          }
        }
        if (parts.length > 0) result = parts.join('');
      }
    }

    console.log('--- RESULT (', result.length, 'chars) ---');
    res.json({ text: result });
  } catch (err) {
    console.error('API error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3456;
app.listen(PORT, () => {
  console.log(`\nKeynote Design running at http://localhost:${PORT}`);
  console.log(`Skills loaded: ${Object.keys(skills).join(', ')}\n`);
});
