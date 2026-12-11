import { Link } from 'react-router-dom'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { LessonCard, PageHeader, Reveal } from '../components/ui.jsx'
import { lessons } from '../data/lessons.js'
import { modules } from '../data/modules.js'
import usePageTitle from '../hooks/usePageTitle.js'
import JoinTeamCard from '../components/JoinTeamCard.jsx'
import useProgress from '../hooks/useProgress.js'

export default function Lessons() {
  usePageTitle('All lessons')
  const { isDone, completed, toggle } = useProgress()
  const pct = lessons.length ? Math.round((completed.filter((s) => lessons.some((l) => l.slug === s)).length / lessons.length) * 100) : 0
  const next = lessons.find((l) => !isDone(l.slug))

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Lessons' }]}
        eyebrow="The learning path"
        title="Lessons"
        intro="Short, friendly lessons that build on each other, from “what is AI?” to letting AI do real work for you. Your progress is saved on this device."
      >
        <div className="mt-8 max-w-xl rounded-xl border border-white/15 bg-white/5 p-5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-bold text-white">Your progress</span>
            <span className="text-white/80">{pct}% complete</span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Lessons completed">
            <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {next ? (
              <Link to={`/learn/${next.slug}`} className="btn btn-gold px-4 py-2 text-sm">{completed.length ? 'Continue' : 'Start'}: {next.title} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            ) : (
              <span className="font-bold text-gold">🎉 You finished every lesson!</span>
            )}
            {completed.length > 0 && (
              <button type="button" onClick={() => { if (confirm('Reset your lesson progress on this device?')) completed.forEach(toggle) }} className="inline-flex items-center gap-1.5 text-sm text-white/80 underline hover:text-white">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset progress
              </button>
            )}
          </div>
        </div>
      </PageHeader>

      <div className="container-va space-y-16 py-14">
        {modules.map((m) => {
          const ls = lessons.filter((l) => l.module === m.id)
          if (!ls.length) return null
          return (
            <section key={m.id} aria-labelledby={`mod-${m.number}`}>
              <Reveal>
                <div className="flex flex-wrap items-end gap-x-4 gap-y-1 border-b-2 border-primary-lighter pb-3">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-primary-darker text-xl font-bold text-gold">{m.number}</span>
                  <div>
                    <h2 id={`mod-${m.number}`} className="text-2xl sm:text-3xl">{m.title}</h2>
                    <p className="text-base-darker">{m.description}</p>
                  </div>
                </div>
              </Reveal>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {ls.map((l) => <LessonCard key={l.slug} lesson={l} done={isDone(l.slug)} />)}
              </div>
            </section>
          )
        })}
        <JoinTeamCard wide className="mt-16" />
      </div>
    </>
  )
}
