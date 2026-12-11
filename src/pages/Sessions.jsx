import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Fuse from 'fuse.js'
import { Search, X } from 'lucide-react'
import { PageHeader, SessionCard } from '../components/ui.jsx'
import sessions from '../data/sessions-index.json'
import { sessionTypes, topics } from '../data/topics.js'
import { fmtMonth } from '../lib/format.js'
import usePageTitle from '../hooks/usePageTitle.js'
import JoinTeamCard from '../components/JoinTeamCard.jsx'

const fuse = new Fuse(sessions, { keys: ['title', 'oneLiner'], threshold: 0.35, ignoreLocation: true })
const usedTopics = Object.keys(topics).filter((t) => sessions.some((s) => s.topics.includes(t)))

export default function Sessions() {
  usePageTitle('Session library')
  const [params, setParams] = useSearchParams()
  const topic = params.get('topic') || ''
  const type = params.get('type') || ''
  const [q, setQ] = useState('')
  const [order, setOrder] = useState('newest')

  const set = (k, v) => { const p = new URLSearchParams(params); v ? p.set(k, v) : p.delete(k); setParams(p, { replace: true }) }

  const list = useMemo(() => {
    let l = q.trim() ? fuse.search(q.trim()).map((r) => r.item) : [...sessions]
    if (topic) l = l.filter((s) => s.topics.includes(topic))
    if (type) l = l.filter((s) => s.type === type)
    if (!q.trim()) l.sort((a, b) => (order === 'newest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)))
    return l
  }, [q, topic, type, order])

  const grouped = useMemo(() => {
    if (q.trim()) return [['Best matches', list]]
    const m = new Map()
    list.forEach((s) => { const k = fmtMonth(s.date); m.set(k, [...(m.get(k) || []), s]) })
    return [...m.entries()]
  }, [list, q])

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Sessions' }]}
        eyebrow="Session library"
        title="Every recorded session, summarized"
        intro={`${sessions.length} recordings from weekly office hours, live build sessions, tutorials, and demo videos, each with plain-English chapters, takeaways, tips, and Q&A. VA staff can also watch the original recordings.`}
      />
      <div className="container-va py-10">
        <div className="card p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Search sessions</span>
              <Search className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-base-medium" aria-hidden="true" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search sessions (e.g. dashboard, skills, Hootsuite)…" className="h-12 w-full rounded-md border-2 border-base-light pr-3 pl-10 focus:border-primary focus:outline-none" />
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-base-darker">
              Type
              <select value={type} onChange={(e) => set('type', e.target.value)} className="h-12 rounded-md border-2 border-base-light bg-white px-3 font-normal focus:border-primary focus:outline-none">
                <option value="">All types</option>
                {Object.entries(sessionTypes).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-base-darker">
              Order
              <select value={order} onChange={(e) => setOrder(e.target.value)} className="h-12 rounded-md border-2 border-base-light bg-white px-3 font-normal focus:border-primary focus:outline-none">
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </label>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
            <button type="button" onClick={() => set('topic', '')} aria-pressed={!topic} className={`rounded-full border px-3 py-1 text-sm font-semibold ${!topic ? 'border-primary bg-primary text-white' : 'border-base-lighter text-base-darker hover:border-primary'}`}>All topics</button>
            {usedTopics.map((t) => (
              <button key={t} type="button" onClick={() => set('topic', topic === t ? '' : t)} aria-pressed={topic === t} className={`rounded-full border px-3 py-1 text-sm font-semibold ${topic === t ? 'border-primary bg-primary text-white' : 'border-base-lighter text-base-darker hover:border-primary'}`}>
                {topics[t].label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-sm text-base-dark" aria-live="polite">
          Showing {list.length} of {sessions.length} sessions
          {(topic || type || q) && <button type="button" className="ml-3 inline-flex items-center gap-1 font-semibold text-primary underline" onClick={() => { setQ(''); setParams({}, { replace: true }) }}><X className="h-3.5 w-3.5" aria-hidden="true" /> Clear filters</button>}
        </p>

        <div className="mt-4 space-y-10">
          {grouped.map(([label, items]) => (
            <section key={label}>
              <h2 className="sticky top-[4.75rem] z-10 -mx-2 bg-white/95 px-2 py-2 text-xl backdrop-blur">{label}</h2>
              <div className="mt-3 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map((s) => <SessionCard key={s.slug} s={s} />)}</div>
            </section>
          ))}
        </div>
        <JoinTeamCard wide className="mt-16" />
      </div>
    </>
  )
}
