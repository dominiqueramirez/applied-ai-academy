import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ChevronDown } from 'lucide-react'
import { PageHeader } from '../components/ui.jsx'
import { Rich } from '../lib/rich.jsx'
import faq from '../data/faq.json'
import index from '../data/sessions-index.json'
import usePageTitle from '../hooks/usePageTitle.js'

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 60)
const order = ['Getting started', 'Getting set up at VA', 'Using AI day to day', 'Building things', 'Skills, agents & automation', 'Safety & rules', 'Cost, tokens & limits']

export default function Faq() {
  usePageTitle('Frequently asked questions')
  const [q, setQ] = useState('')
  const groups = useMemo(() => {
    const s = q.trim().toLowerCase()
    const items = faq.filter((f) => !s || `${f.q} ${f.a}`.toLowerCase().includes(s))
    const cats = [...new Set([...order, ...items.map((f) => f.category)])]
    return cats.map((c) => [c, items.filter((f) => f.category === c)]).filter(([, l]) => l.length)
  }, [q])
  const hash = typeof window !== 'undefined' ? decodeURIComponent(window.location.hash.slice(1)) : ''

  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} eyebrow="Frequently asked questions" title="Questions people actually asked" intro="Collected from a year of office hours chats and channel posts, with the answers the community landed on." />
      <div className="container-va grid gap-10 py-10 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <label className="relative block">
            <span className="sr-only">Search questions</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-base-medium" aria-hidden="true" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions…" className="h-11 w-full rounded-md border-2 border-base-light pr-3 pl-10 focus:border-primary focus:outline-none" />
          </label>
          <nav aria-label="FAQ categories" className="mt-5 hidden lg:block">
            <ul className="space-y-1.5 text-sm">{groups.map(([c, l]) => <li key={c}><a href={`#cat-${slugify(c)}`} className="no-underline hover:underline">{c} <span className="text-base-medium">({l.length})</span></a></li>)}</ul>
          </nav>
        </aside>
        <div className="space-y-12">
          {groups.length === 0 && <p className="text-base-dark">No questions match “{q}”.</p>}
          {groups.map(([c, list]) => (
            <section key={c} id={`cat-${slugify(c)}`} className="scroll-mt-28">
              <h2 className="text-2xl">{c}</h2>
              <div className="mt-4 space-y-3">
                {list.map((f) => {
                  const id = slugify(f.q)
                  return (
                    <details key={f.q} id={id} open={hash === id} className="group scroll-mt-28 rounded-lg border border-base-lighter bg-white open:shadow-sm">
                      <summary className="flex cursor-pointer list-none items-start gap-3 p-4 text-[1.05rem] font-semibold text-primary-darker">
                        <span className="flex-1">{f.q}</span>
                        <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-primary transition group-open:rotate-180" aria-hidden="true" />
                      </summary>
                      <div className="border-t border-base-lighter px-4 pb-4">
                        <Rich text={f.a} className="prose-va text-[1rem]" />
                        {f.sessions?.length > 0 && (
                          <p className="text-sm text-base-dark">Discussed in: {f.sessions.map((s, n) => { const m = index.find((x) => x.slug === s); return m ? <span key={s}>{n > 0 && ' · '}<Link to={`/sessions/${s}`}>{m.title}</Link></span> : null })}</p>
                        )}
                      </div>
                    </details>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
