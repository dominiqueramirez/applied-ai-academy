import { useMemo, useState } from 'react'
import { Search, Puzzle, Link2 } from 'lucide-react'
import { PageHeader } from '../components/ui.jsx'
import { glossary, categories } from '../data/glossary.js'
import { Rich } from '../lib/rich.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Glossary() {
  usePageTitle('Glossary')
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return glossary
      .filter((g) => (!cat || g.category === cat) && (!s || `${g.term} ${g.full || ''} ${g.short} ${(g.match || []).join(' ')}`.toLowerCase().includes(s)))
      .sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }))
  }, [q, cat])
  const letters = [...new Set(list.map((g) => g.term[0].toUpperCase().replace(/[^A-Z]/, '#')))]

  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', to: '/' }, { label: 'Glossary' }]} eyebrow="Plain-English glossary" title="AI words, explained simply" intro={`${glossary.length} terms you'll hear in AI conversations, explained without jargon. These same definitions pop up when you hover over a dotted word anywhere on this site.`} />
      <div className="container-va py-10">
        <div className="card sticky top-[4.75rem] z-20 p-4">
          <label className="relative block">
            <span className="sr-only">Search the glossary</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-base-medium" aria-hidden="true" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search terms (e.g. token, Git, MCP)…" className="h-12 w-full rounded-md border-2 border-base-light pr-3 pl-10 focus:border-primary focus:outline-none" />
          </label>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <button type="button" aria-pressed={!cat} onClick={() => setCat('')} className={`rounded-full border px-3 py-1 text-sm font-semibold ${!cat ? 'border-primary bg-primary text-white' : 'border-base-lighter hover:border-primary'}`}>All</button>
            {categories.map((c) => (
              <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(cat === c.id ? '' : c.id)} className={`rounded-full border px-3 py-1 text-sm font-semibold ${cat === c.id ? 'border-primary bg-primary text-white' : 'border-base-lighter hover:border-primary'}`}>{c.label}</button>
            ))}
          </div>
          {!q && <p className="mt-3 flex flex-wrap gap-1 text-sm">{letters.map((l) => <a key={l} href={`#letter-${l}`} className="grid h-7 min-w-7 place-items-center rounded px-1 font-bold no-underline hover:bg-primary-lighter">{l}</a>)}</p>}
        </div>
        <p className="mt-6 text-sm text-base-dark" aria-live="polite">{list.length} terms</p>
        <dl className="mt-4 grid gap-4 md:grid-cols-2">
          {list.map((g, i) => {
            const letter = g.term[0].toUpperCase().replace(/[^A-Z]/, '#')
            const first = i === 0 || list[i - 1].term[0].toUpperCase().replace(/[^A-Z]/, '#') !== letter
            return (
              <div key={g.id} id={g.id} className="card scroll-mt-48 p-5 target:border-primary target:ring-4 target:ring-gold/60">
                <dt className="flex flex-wrap items-baseline gap-x-2">
                  {first && !q && <span id={`letter-${letter}`} className="sr-only scroll-mt-48">{letter}</span>}
                  <span className="text-xl font-bold text-primary-darker">{g.term}</span>
                  {g.full && <span className="text-sm text-base-dark">{g.full}</span>}
                  <a href={`#${g.id}`} className="ml-auto text-base-light hover:text-primary" aria-label={`Link to ${g.term}`}><Link2 className="h-4 w-4" aria-hidden="true" /></a>
                </dt>
                <dd className="mt-2">
                  <p className="text-[1.02rem] text-ink">{g.short}</p>
                  {g.long && <Rich text={g.long} auto={false} className="prose-va mt-2 text-[0.97rem] text-base-darker [&>p]:my-2" />}
                  {g.analogy && <p className="mt-3 flex gap-2 rounded-md bg-gold-lightest p-3 text-[0.95rem]"><Puzzle className="mt-0.5 h-4 w-4 shrink-0 text-[#8a6100]" aria-hidden="true" /><span><strong>Think of it like:</strong> {g.analogy}</span></p>}
                  <p className="mt-3 text-xs font-semibold tracking-wide text-base-dark uppercase">{categories.find((c) => c.id === g.category)?.label}</p>
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </>
  )
}
