import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Wand2 } from 'lucide-react'
import { CopyButton, PageHeader, Callout } from '../components/ui.jsx'
import prompts from '../data/prompts.json'
import usePageTitle from '../hooks/usePageTitle.js'

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 60)

export default function Prompts() {
  usePageTitle('Prompt library')
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const cats = [...new Set(prompts.map((p) => p.category))]
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return prompts.filter((p) => (!cat || p.category === cat) && (!s || `${p.title} ${p.prompt} ${p.whenToUse}`.toLowerCase().includes(s)))
  }, [q, cat])

  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', to: '/' }, { label: 'Prompts' }]} eyebrow="Prompt library" title="Prompts you can copy and use" intro="Real prompts the community used in office hours and build sessions, cleaned up so anyone can reuse them. Replace anything in [brackets] with your own details." />
      <div className="container-va py-10">
        <Callout type="warning" title="Before you paste" body="Only use these with tools your organization has approved for the kind of information involved. Never paste PII, PHI, passwords, or API keys into a tool that isn't approved for it. And always read what comes back before you use it." />
        <div className="card p-4">
          <label className="relative block">
            <span className="sr-only">Search prompts</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-base-medium" aria-hidden="true" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search prompts…" className="h-12 w-full rounded-md border-2 border-base-light pr-3 pl-10 focus:border-primary focus:outline-none" />
          </label>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <button type="button" aria-pressed={!cat} onClick={() => setCat('')} className={`rounded-full border px-3 py-1 text-sm font-semibold ${!cat ? 'border-primary bg-primary text-white' : 'border-base-lighter hover:border-primary'}`}>All</button>
            {cats.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(cat === c ? '' : c)} className={`rounded-full border px-3 py-1 text-sm font-semibold ${cat === c ? 'border-primary bg-primary text-white' : 'border-base-lighter hover:border-primary'}`}>{c}</button>)}
          </div>
        </div>
        <p className="mt-6 text-sm text-base-dark" aria-live="polite">{list.length} prompts</p>
        <div className="mt-4 grid gap-5 lg:grid-cols-2">
          {list.map((p) => (
            <article key={p.title} id={slugify(p.title)} className="card flex scroll-mt-28 flex-col p-5 target:ring-4 target:ring-gold/60">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary-lighter text-primary"><Wand2 className="h-5 w-5" aria-hidden="true" /></span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg leading-snug">{p.title}</h2>
                  <p className="text-xs font-semibold text-base-dark">{p.category} · {p.tool}</p>
                </div>
              </div>
              <p className="mt-3 text-[0.97rem] text-base-darker">{p.whenToUse}</p>
              <pre tabIndex={0} aria-label={`Prompt text: ${p.title}`} className="mt-3 max-h-80 flex-1 overflow-auto rounded-lg border border-base-lighter bg-base-lightest/70 p-4 font-mono text-[0.85rem] leading-relaxed whitespace-pre-wrap text-ink">{p.prompt}</pre>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <CopyButton text={p.prompt} label="Copy prompt" />
                {p.session && <Link to={`/sessions/${p.session}`} className="text-sm">From this session →</Link>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}
