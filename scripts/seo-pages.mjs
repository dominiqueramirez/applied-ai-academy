// Single source of truth for per-page SEO: title, description, OG image key, eyebrow text.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'))

export const SITE = 'https://dominiqueramirez.github.io/applied-ai-academy/'

// Trim to <= max chars, preferring a sentence or clause boundary, then a word boundary.
export function trimDesc(text, max = 158) {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max)
  const sentence = cut.lastIndexOf('. ')
  if (sentence > max * 0.55) return cut.slice(0, sentence + 1)
  const clause = Math.max(cut.lastIndexOf(', '), cut.lastIndexOf('; '), cut.lastIndexOf(': '), cut.lastIndexOf(' — '))
  if (clause > max * 0.6) return cut.slice(0, clause) + '.'
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '…'
}

const sentences = (t) => (t.replace(/\s+/g, ' ').trim().match(/[^.!?]+[.!?]+(?=\s|$)/g) || [t]).map((x) => x.trim())

// Pick the longest natural (untruncated) description that fits; fall back to trimming.
export function bestDesc(candidatesText, fallback, max = 158, min = 80) {
  const cands = new Set()
  for (const t of candidatesText.filter(Boolean)) {
    const clean = t.replace(/\s+/g, ' ').trim()
    cands.add(clean)
    const ss = sentences(clean)
    for (let i = 1; i <= ss.length; i++) cands.add(ss.slice(0, i).join(' '))
  }
  const fits = [...cands].filter((c) => c.length <= max && c.length >= min).sort((a, b) => b.length - a.length)
  return fits[0] || trimDesc(fallback, max)
}

const typeLabel = { 'office-hours': 'Weekly office hours', 'build-session': 'Live build session', tutorial: 'Step-by-step tutorial', 'demo-video': 'Recorded demo' }
const fmt = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export function getPages() {
  const lessons = read('src/data/lessons-index.json')
  const sessions = read('src/data/sessions-index.json')
  const n = (k) => read(`src/data/${k}.json`).length
  const overrides = read('src/data/seo-descriptions.json')
  const pages = [
    { route: '', key: 'home', title: 'AI, explained from the very beginning', eyebrow: 'From the VA Applied AI community', desc: 'A plain-English guide to AI for VA employees who are brand new to it, built from a year of Applied AI community office hours and build sessions. Unofficial.', fullTitle: 'Applied AI Academy: AI explained from the very beginning' },
    { route: 'start', key: 'start', title: 'Start here', eyebrow: 'Brand new to AI? Welcome', desc: 'New to AI? Get the five-minute version, the three safety rules for using AI at VA, and a learning path that fits what you want to do. No tech background needed.' },
    { route: 'learn', key: 'learn', title: `${lessons.length} lessons, zero jargon`, eyebrow: 'The learning path', desc: `${lessons.length} short, friendly lessons with interactive demos: what AI is, writing prompts, getting set up at VA, building tools, skills, agents, and automation.` },
    { route: 'sessions', key: 'sessions', title: 'Every recorded session, summarized', eyebrow: 'Session library', desc: `Plain-English summaries of ${sessions.length} Applied AI office hours, build sessions, and tutorials, with chapters, takeaways, tips, prompts, and Q&A.` },
    { route: 'glossary', key: 'glossary', title: 'AI words, explained simply', eyebrow: 'Plain-English glossary', desc: 'More than 130 AI and tech terms explained without jargon, with everyday analogies: tokens, LLMs, MCP, agents, skills, Git, the terminal, and more.' },
    { route: 'prompts', key: 'prompts', title: 'Prompts you can copy and use', eyebrow: 'Prompt library', desc: `${n('prompts')} real, reusable prompts from Applied AI sessions: better writing, data reports, app building, skills, monthly accomplishments, and image prompts.` },
    { route: 'showcase', key: 'showcase', title: 'Real things people built with AI', eyebrow: "What's possible", desc: 'Tools, dashboards, guides, games, and videos built with AI by people who are not professional developers, including Legacy Trail, a 3D walk of remembrance.' },
    { route: 'faq', key: 'faq', title: 'Questions people actually asked', eyebrow: 'Frequently asked questions', desc: `Answers to ${n('faq')} beginner questions about AI at VA: getting set up, approved tools and data, tokens and limits, building things, skills, and agents.` },
    { route: 'timeline', key: 'timeline', title: 'The story so far', eyebrow: 'Dec 2025 – Dec 2026', desc: 'How a small team called VibeCoding grew into the 270+ member Applied AI community in one year, and how this plain-English learning site came to be.' },
    { route: 'about', key: 'about', title: 'About Applied AI Academy', eyebrow: 'About', desc: 'Why this unofficial learning site exists, where its content came from, how it was built with AI, and how it protects privacy. Not an official VA website.' },
    ...lessons.map((l) => {
      const sub = l.subtitle.replace(/\.?$/, '.')
      return { route: `learn/${l.slug}`, key: `lesson-${l.slug}`, title: l.title, eyebrow: `Lesson ${l.order} · ${l.module}`, type: 'article',
        desc: overrides[`lesson:${l.slug}`] || bestDesc([l.summary, `${sub} ${l.summary}`, `${sub} ${sentences(l.summary)[0]}`], `${sub} ${l.summary}`) }
    }),
    ...sessions.map((s) => {
      const summary = read(`src/data/sessions/${s.slug}.json`).summary
      return { route: `sessions/${s.slug}`, key: `session-${s.slug}`, title: s.title, eyebrow: `${typeLabel[s.type] || 'Session'} · ${fmt(s.date)}`, type: 'article',
        desc: overrides[s.slug] || (s.oneLiner.length <= 158 ? s.oneLiner : bestDesc([s.oneLiner, summary], s.oneLiner)) }
    }),
  ]
  return pages.map((p) => ({ type: 'website', fullTitle: `${p.title} | Applied AI Academy`, ...p, url: SITE + (p.route ? `${p.route}/` : ''), image: `${SITE}media/og/${p.key}.jpg`, imageAlt: `${p.eyebrow}: ${p.title}. Applied AI Academy.` }))
}
