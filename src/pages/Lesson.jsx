import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, ExternalLink, Hand, HelpCircle, ListChecks, Target, BookA, Video } from 'lucide-react'
import AnimationFrame from '../components/AnimationFrame.jsx'
import JoinTeamCard from '../components/JoinTeamCard.jsx'
import Term from '../components/Term.jsx'
import { Callout, Compare, Figure, LevelBadge, PageHeader, SessionCard, Steps, Video as VideoPlayer } from '../components/ui.jsx'
import { Rich, Inline } from '../lib/rich.jsx'
import { lessons, lessonBySlug, loadLesson } from '../data/lessons.js'
import { glossaryById } from '../data/glossary.js'
import sessionIndex from '../data/sessions-index.json'
import usePageTitle from '../hooks/usePageTitle.js'
import useProgress from '../hooks/useProgress.js'
import { Icon } from '../lib/icons.jsx'
import NotFound from './NotFound.jsx'

function QuizItem({ q, a, n }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-lg border border-base-lighter bg-white">
      <button type="button" className="flex w-full items-start gap-3 p-4 text-left" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-lighter text-sm font-bold text-primary-darker">{n}</span>
        <span className="flex-1 font-semibold text-primary-darker"><Inline text={q} auto={false} /></span>
        <span className="shrink-0 text-sm font-bold text-primary">{open ? 'Hide' : 'Show answer'}</span>
      </button>
      {open && <Rich text={a} className="prose-va border-t border-base-lighter px-4 pb-3 pl-14 text-[1rem]" />}
    </div>
  )
}

function Toc({ sections, active }) {
  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="eyebrow mb-3 text-base-dark">On this page</p>
      <ol className="space-y-1 border-l-2 border-base-lighter">
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className={`-ml-0.5 block border-l-2 py-1 pl-3 no-underline transition ${active === s.id ? 'border-primary font-bold text-primary' : 'border-transparent text-base-darker hover:border-base-light hover:text-primary'}`}>
              <Inline text={s.heading} auto={false} />
            </a>
          </li>
        ))}
        <li><a href="#try-it" className={`-ml-0.5 block border-l-2 py-1 pl-3 no-underline ${active === 'try-it' ? 'border-primary font-bold text-primary' : 'border-transparent text-base-darker hover:text-primary'}`}>Try it yourself</a></li>
        <li><a href="#quiz" className={`-ml-0.5 block border-l-2 py-1 pl-3 no-underline ${active === 'quiz' ? 'border-primary font-bold text-primary' : 'border-transparent text-base-darker hover:text-primary'}`}>Check your understanding</a></li>
      </ol>
    </nav>
  )
}

export default function Lesson() {
  const { slug } = useParams()
  const meta = lessonBySlug[slug]
  const [lesson, setLesson] = useState(null)
  const { isDone, toggle } = useProgress()
  const [active, setActive] = useState(null)
  usePageTitle(meta?.title)

  useEffect(() => {
    let alive = true
    setLesson(null)
    loadLesson(slug).then((l) => alive && setLesson(l))
    return () => { alive = false }
  }, [slug])

  useEffect(() => {
    if (!lesson) return
    const ids = [...lesson.sections.map((s) => s.id), 'try-it', 'quiz']
    const obs = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (vis[0]) setActive(vis[0].target.id)
    }, { rootMargin: '-20% 0px -70% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [lesson])

  if (!meta) return <NotFound />
  if (!lesson) {
    return (
      <div className="container-va py-24" aria-busy="true">
        <div className="h-10 w-2/3 animate-pulse rounded bg-base-lightest" />
        <div className="mt-6 h-4 w-full animate-pulse rounded bg-base-lightest" />
        <div className="mt-3 h-4 w-5/6 animate-pulse rounded bg-base-lightest" />
      </div>
    )
  }
  const idx = lessons.findIndex((l) => l.slug === slug)
  const prev = lessons[idx - 1]
  const next = lessons[idx + 1]
  const done = isDone(slug)
  const related = (lesson.relatedSessions || []).map((s) => sessionIndex.find((x) => x.slug === s)).filter(Boolean)

  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', to: '/' }, { label: 'Lessons', to: '/learn' }, { label: `Lesson ${lesson.order}` }]} eyebrow={`${lesson.module} · Lesson ${lesson.order} of ${lessons.length}`} title={lesson.title} intro={lesson.subtitle}>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-white/90">
          <LevelBadge level={lesson.level} />
          <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden="true" /> About {lesson.minutes} minutes</span>
          {done && <span className="inline-flex items-center gap-1 font-bold text-gold"><CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Completed</span>}
        </div>
      </PageHeader>

      <div className="container-va grid gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <article className="min-w-0 max-w-3xl">
          <div className="rounded-xl border border-primary-lighter bg-primary-lighter/30 p-6">
            <p className="flex items-center gap-2 font-bold text-primary-darker"><Target className="h-5 w-5 text-primary" aria-hidden="true" /> In this lesson you'll learn</p>
            <ul className="mt-3 space-y-2">
              {lesson.youWillLearn.map((y, i) => (
                <li key={i} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-success-dark" aria-hidden="true" /><span><Inline text={y} /></span></li>
              ))}
            </ul>
          </div>

          {lesson.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 pt-10">
              <h2 className="text-2xl sm:text-3xl"><Inline text={s.heading} auto={false} /></h2>
              <Rich text={s.body} className="prose-va mt-2" />
              {s.steps && <Steps steps={s.steps} />}
              {s.compare && <Compare compare={s.compare} />}
              {s.animation && <AnimationFrame id={s.animation} />}
              {s.image && <Figure {...s.image} />}
              {s.video && <VideoPlayer {...s.video} />}
              {s.callout && <Callout {...s.callout} />}
            </section>
          ))}

          <section id="try-it" className="scroll-mt-28 pt-12">
            <h2 className="flex items-center gap-2 text-2xl sm:text-3xl"><Hand className="h-7 w-7 text-gold-dark" aria-hidden="true" /> Try it yourself</h2>
            <p className="mt-2 text-base-darker">Reading is good. Doing is better. Pick one and give it a go (use non-sensitive, made-up, or public information).</p>
            <div className="mt-5 grid gap-4">
              {lesson.tryIt.map((t, i) => (
                <div key={i} className="rounded-xl border-2 border-dashed border-gold bg-gold-lightest/50 p-5">
                  <p className="font-bold text-primary-darker">Exercise {i + 1}: {t.title}</p>
                  <Rich text={t.body} className="prose-va text-[1rem] [&>p:first-child]:mt-1" />
                </div>
              ))}
            </div>
          </section>

          <section id="quiz" className="scroll-mt-28 pt-12">
            <h2 className="flex items-center gap-2 text-2xl sm:text-3xl"><HelpCircle className="h-7 w-7 text-primary" aria-hidden="true" /> Check your understanding</h2>
            <p className="mt-2 text-base-darker">Think of your answer first, then reveal it. No grades, just a quick self-check.</p>
            <div className="mt-5 space-y-3">
              {lesson.quiz.map((q, i) => <QuizItem key={i} n={i + 1} {...q} />)}
            </div>
          </section>

          {lesson.keyTerms?.length > 0 && (
            <section className="pt-12">
              <h2 className="flex items-center gap-2 text-xl"><BookA className="h-6 w-6 text-primary" aria-hidden="true" /> Key terms from this lesson</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {lesson.keyTerms.map((t) => glossaryById[t] && (
                  <span key={t} className="rounded-full border border-primary-lighter bg-white px-3 py-1.5 text-[0.95rem]"><Term id={t}>{glossaryById[t].term}</Term></span>
                ))}
              </div>
            </section>
          )}

          {lesson.links?.length > 0 && (
            <section className="pt-12">
              <h2 className="flex items-center gap-2 text-xl"><ExternalLink className="h-6 w-6 text-primary" aria-hidden="true" /> Helpful links</h2>
              <ul className="mt-4 space-y-3">
                {lesson.links.map((l, i) => {
                  const internal = l.url.startsWith('/') && !/^\/(downloads|media)\//.test(l.url)
                  return (
                    <li key={i} className="rounded-lg border border-base-lighter p-4">
                      {internal ? <Link to={l.url} className="font-bold">{l.label}</Link> : (
                        <a href={l.url.startsWith('/') ? `/applied-ai-academy${l.url}` : l.url} target={l.url.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="font-bold">
                          {l.label}{l.url.startsWith('http') && <span className="sr-only"> (opens in a new tab)</span>}
                        </a>
                      )}
                      {l.note && <p className="mt-1 text-sm text-base-darker">{l.note}</p>}
                    </li>
                  )
                })}
              </ul>
            </section>
          )}

          {related.length > 0 && (
            <section className="pt-12">
              <h2 className="flex items-center gap-2 text-xl"><Video className="h-6 w-6 text-primary" aria-hidden="true" /> Where this came up in sessions</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">{related.map((s) => <SessionCard key={s.slug} s={s} />)}</div>
            </section>
          )}

          <div className="mt-14 rounded-xl bg-primary-darker p-6 text-white sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <p className="text-lg font-bold">{done ? 'Nice work! This lesson is marked complete.' : 'Finished reading?'}</p>
              <p className="text-sm text-white/80">Progress is saved in this browser only. Nothing is sent anywhere.</p>
            </div>
            <button type="button" onClick={() => toggle(slug)} className={`btn mt-4 shrink-0 sm:mt-0 ${done ? 'btn-white-outline' : 'btn-gold'}`}>
              {done ? <><Circle className="h-5 w-5" aria-hidden="true" /> Mark as not done</> : <><CheckCircle2 className="h-5 w-5" aria-hidden="true" /> Mark lesson complete</>}
            </button>
          </div>

          <JoinTeamCard className="mt-8 lg:hidden" />

          <nav aria-label="Lesson navigation" className="mt-8 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link to={`/learn/${prev.slug}`} className="card card-link group p-5">
                <span className="flex items-center gap-1 text-sm text-base-dark"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous lesson</span>
                <span className="mt-1 flex items-center gap-2 font-bold text-primary-darker group-hover:text-primary"><Icon name={prev.icon} className="h-5 w-5 shrink-0" /> {prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link to={`/learn/${next.slug}`} className="card card-link group p-5 text-right">
                <span className="flex items-center justify-end gap-1 text-sm text-base-dark">Next lesson <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                <span className="mt-1 flex items-center justify-end gap-2 font-bold text-primary-darker group-hover:text-primary">{next.title} <Icon name={next.icon} className="h-5 w-5 shrink-0" /></span>
              </Link>
            )}
          </nav>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-28 -mx-1 max-h-[calc(100vh-8rem)] space-y-6 overflow-y-auto px-1 pb-4">
            <Toc sections={lesson.sections} active={active} />
            <div className="rounded-lg border border-base-lighter p-4 text-sm">
              <p className="flex items-center gap-2 font-bold text-primary-darker"><ListChecks className="h-4 w-4" aria-hidden="true" /> Lesson {lesson.order} of {lessons.length}</p>
              <button type="button" onClick={() => toggle(slug)} className="mt-2 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
                {done ? <CheckCircle2 className="h-4 w-4 text-success-dark" aria-hidden="true" /> : <Circle className="h-4 w-4" aria-hidden="true" />} {done ? 'Completed' : 'Mark complete'}
              </button>
            </div>
            <JoinTeamCard />
          </div>
        </aside>
      </div>
    </>
  )
}
