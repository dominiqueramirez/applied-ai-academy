import { Fragment, useId } from 'react'
import { Link } from 'react-router-dom'
import Term from '../components/Term.jsx'
import { glossary } from '../data/glossary.js'
import { useTermClaim } from './termScope.js'

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const patternIndex = new Map()
for (const g of glossary) {
  if (g.noAuto) continue
  for (const m of g.match || [g.term]) {
    patternIndex.set(m.toLowerCase(), { id: g.id, pattern: m, caseSensitive: /[A-Z]{2,}/.test(m) || g.caseSensitive })
  }
}
const allPatterns = [...patternIndex.values()].map((p) => p.pattern).sort((a, b) => b.length - a.length)
const termRegex = allPatterns.length
  ? new RegExp(`(?<![\\w./-])(${allPatterns.map(escapeRe).join('|')})(?![\\w-]|\\.\\w)`, 'gi')
  : null

function linkTerms(text, seen, keyBase, claim) {
  if (!termRegex || !text) return [text]
  const out = []
  let last = 0
  termRegex.lastIndex = 0
  let m
  while ((m = termRegex.exec(text))) {
    const hit = patternIndex.get(m[1].toLowerCase())
    if (!hit || (hit.caseSensitive && m[1] !== hit.pattern) || seen.has(hit.id)) continue
    seen.add(hit.id)
    if (claim && !claim(hit.id)) continue
    if (m.index > last) out.push(text.slice(last, m.index))
    out.push(<Term key={`${keyBase}-${m.index}`} id={hit.id}>{m[1]}</Term>)
    last = m.index + m[1].length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

const inlineRe = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\{\{[a-z0-9-]+\|[^}]+\}\}|\*[^*\s][^*]*\*)/g

export function renderInline(text, seen = new Set(), keyBase = 'i', auto = true, claim = null) {
  if (text == null) return null
  const parts = String(text).split(inlineRe)
  return parts.map((part, i) => {
    const k = `${keyBase}-${i}`
    if (!part) return null
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={k}>{renderInline(part.slice(2, -2), seen, k, auto, claim)}</strong>
    }
    if (part.startsWith('`') && part.endsWith('`')) return <code key={k}>{part.slice(1, -1)}</code>
    if (part.startsWith('{{')) {
      const [id, label] = part.slice(2, -2).split('|')
      seen.add(id)
      return <Term key={k} id={id}>{label}</Term>
    }
    if (part.startsWith('[')) {
      const mm = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (mm) {
        const [, label, href] = mm
        if (href.startsWith('/') && !/^\/(downloads|media)\//.test(href)) {
          return <Link key={k} to={href}>{label}</Link>
        }
        const external = /^https?:/.test(href)
        return (
          <a
            key={k}
            href={href.startsWith('/') ? `/applied-ai-academy${href}` : href}
            {...(external ? { target: '_blank', rel: 'noreferrer' } : href.startsWith('/downloads/') ? { download: '' } : {})}
          >
            {label}
            {external && <span className="sr-only"> (opens in a new tab)</span>}
          </a>
        )
      }
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={k}>{renderInline(part.slice(1, -1), seen, k, auto, claim)}</em>
    }
    return <Fragment key={k}>{auto ? linkTerms(part, seen, k, claim) : part}</Fragment>
  })
}

export function Rich({ text, className = 'prose-va', auto = true, as: Tag = 'div' }) {
  const claim = useTermClaim(useId())
  if (!text) return null
  const seen = new Set()
  const blocks = String(text).trim().split(/\n\s*\n/)
  return (
    <Tag className={className}>
      {blocks.map((block, bi) => {
        const lines = block.split('\n')
        const key = `b${bi}`
        if (lines.every((l) => /^\s*[-•]\s+/.test(l))) {
          return <ul key={key}>{lines.map((l, li) => <li key={li}>{renderInline(l.replace(/^\s*[-•]\s+/, ''), seen, `${key}-${li}`, auto, claim)}</li>)}</ul>
        }
        if (lines.every((l) => /^\s*\d+[.)]\s+/.test(l))) {
          return <ol key={key}>{lines.map((l, li) => <li key={li}>{renderInline(l.replace(/^\s*\d+[.)]\s+/, ''), seen, `${key}-${li}`, auto, claim)}</li>)}</ol>
        }
        if (block.startsWith('### ')) return <h3 key={key} className="mt-8 mb-2 text-xl">{renderInline(block.slice(4), seen, key, auto, claim)}</h3>
        if (block.startsWith('> ')) {
          return (
            <blockquote key={key} className="my-5 border-l-4 border-gold bg-gold-lightest/60 px-5 py-3 text-base-darker italic">
              {renderInline(block.replace(/^>\s?/gm, ''), seen, key, auto, claim)}
            </blockquote>
          )
        }
        return <p key={key}>{lines.map((l, li) => <Fragment key={li}>{li > 0 && <br />}{renderInline(l, seen, `${key}-${li}`, auto, claim)}</Fragment>)}</p>
      })}
    </Tag>
  )
}

export function Inline({ text, auto = true }) {
  const claim = useTermClaim(useId())
  return <>{renderInline(text, new Set(), 'x', auto, claim)}</>
}
