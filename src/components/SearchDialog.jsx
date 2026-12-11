import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Fuse from 'fuse.js'
import { Search, X, BookOpen, Video, BookA, HelpCircle, MessageSquareText, CornerDownLeft } from 'lucide-react'
import { lessons } from '../data/lessons.js'
import sessions from '../data/sessions-index.json'
import { glossary } from '../data/glossary.js'
import faq from '../data/faq.json'
import prompts from '../data/prompts.json'

const kinds = {
  lesson: { label: 'Lesson', icon: BookOpen },
  session: { label: 'Session', icon: Video },
  term: { label: 'Glossary', icon: BookA },
  faq: { label: 'FAQ', icon: HelpCircle },
  prompt: { label: 'Prompt', icon: MessageSquareText },
}

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 60)

function buildIndex() {
  const items = [
    ...lessons.map((l) => ({ kind: 'lesson', title: l.title, text: `${l.subtitle} ${l.summary} ${l.headings.join(' ').replace(/[*`]/g, '')}`, to: `/learn/${l.slug}` })),
    ...sessions.map((s) => ({ kind: 'session', title: s.title, text: s.oneLiner, to: `/sessions/${s.slug}` })),
    ...glossary.map((g) => ({ kind: 'term', title: g.full ? `${g.term} (${g.full})` : g.term, text: g.short, to: `/glossary#${g.id}` })),
    ...faq.map((f) => ({ kind: 'faq', title: f.q, text: f.a.replace(/[*`[\]]/g, '').slice(0, 220), to: `/faq#${slugify(f.q)}` })),
    ...prompts.map((p) => ({ kind: 'prompt', title: p.title, text: p.whenToUse, to: `/prompts#${slugify(p.title)}` })),
  ]
  return new Fuse(items, { keys: [{ name: 'title', weight: 3 }, { name: 'text', weight: 1 }], threshold: 0.38, ignoreLocation: true, minMatchCharLength: 2 })
}

const suggestions = ['token', 'MCP', 'skill', 'GitHub Copilot', 'dashboard', 'PII', 'terminal', 'second brain']

export default function SearchDialog({ onClose }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const fuse = useMemo(buildIndex, [])
  const results = useMemo(() => (q.trim().length < 2 ? [] : fuse.search(q.trim(), { limit: 14 }).map((r) => r.item)), [q, fuse])

  useEffect(() => {
    inputRef.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])
  useEffect(() => setActive(0), [q])

  const go = (item) => { onClose(); navigate(item.to) }
  const onKeyDown = (e) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
    if (e.key === 'Enter' && results[active]) go(results[active])
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-ink/60 p-3 pt-[8vh] backdrop-blur-sm" onMouseDown={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Search the site" className="w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-2xl" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-base-lighter px-4">
          <Search className="h-5 w-5 text-base-dark" aria-hidden="true" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search lessons, sessions, terms, FAQs, prompts…"
            className="h-14 w-full bg-transparent text-lg outline-none placeholder:text-base-medium"
            aria-label="Search"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
          />
          <button type="button" onClick={onClose} className="rounded p-1.5 text-base-dark hover:bg-base-lightest" aria-label="Close search">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2" id="search-results" role="listbox" aria-label="Search results">
          {q.trim().length < 2 ? (
            <div className="p-4">
              <p className="text-sm text-base-dark">Try searching for:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button key={s} type="button" onClick={() => setQ(s)} className="rounded-full border border-base-lighter px-3 py-1 text-sm text-primary hover:border-primary hover:bg-primary-lighter">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <p className="p-6 text-center text-base-dark">No results for “{q}”. Try a simpler word.</p>
          ) : (
            results.map((r, i) => {
              const K = kinds[r.kind]
              const Ico = K.icon
              return (
                <button
                  key={`${r.kind}-${r.to}`}
                  id={`sr-${i}`}
                  role="option"
                  aria-selected={i === active}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(r)}
                  className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left ${i === active ? 'bg-primary-lighter' : 'hover:bg-base-lightest'}`}
                >
                  <Ico className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate font-semibold text-primary-darker">{r.title}</span>
                      <span className="shrink-0 rounded bg-base-lightest px-1.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide text-base-dark">{K.label}</span>
                    </span>
                    <span className="mt-0.5 line-clamp-2 text-sm text-base-dark">{r.text}</span>
                  </span>
                  {i === active && <CornerDownLeft className="mt-1 h-4 w-4 shrink-0 text-base-medium" aria-hidden="true" />}
                </button>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
