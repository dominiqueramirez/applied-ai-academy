import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, CalendarDays, Clock, ExternalLink, Lightbulb, ListOrdered, Lock, MessageCircleQuestion, MessageSquareText, PlayCircle, Sparkles, Wrench, MonitorPlay } from 'lucide-react'
import { CopyButton, LessonCard, PageHeader } from '../components/ui.jsx'
import JoinTeamCard from '../components/JoinTeamCard.jsx'
import { Rich, Inline } from '../lib/rich.jsx'
import index from '../data/sessions-index.json'
import { lessonsForSession } from '../data/lessons.js'
import { sessionTypes, topics } from '../data/topics.js'
import { fmtDate, fmtDuration } from '../lib/format.js'
import usePageTitle from '../hooks/usePageTitle.js'
import NotFound from './NotFound.jsx'

const loaders = import.meta.glob('../data/sessions/*.json', { import: 'default' })

function Block({ icon: Ico, title, children, id }) {
  return (
    <section id={id} className="scroll-mt-28 pt-10">
      <h2 className="flex items-center gap-2 text-2xl"><Ico className="h-6 w-6 text-primary" aria-hidden="true" /> {title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

export default function Session() {
  const { slug } = useParams()
  const meta = index.find((s) => s.slug === slug)
  const [data, setData] = useState(null)
  usePageTitle(meta?.title)

  useEffect(() => {
    setData(null)
    const load = loaders[`../data/sessions/${slug}.json`]
    if (load) load().then(setData)
  }, [slug])

  if (!meta) return <NotFound />
  const sorted = [...index].sort((a, b) => a.date.localeCompare(b.date))
  const i = sorted.findIndex((s) => s.slug === slug)
  const prev = sorted[i - 1]
  const next = sorted[i + 1]
  const t = sessionTypes[meta.type] || { label: meta.type }
  const related = lessonsForSession(slug)

  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', to: '/' }, { label: 'Sessions', to: '/sessions' }, { label: fmtDate(meta.date, { month: 'short', day: 'numeric', year: 'numeric' }) }]} eyebrow={t.label} title={meta.title} intro={meta.oneLiner}>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/90">
          <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" aria-hidden="true" /> {fmtDate(meta.date)}</span>
          {meta.durationMin > 0 && <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" /> {fmtDuration(meta.durationMin)} recording</span>}
          <span className="flex flex-wrap gap-1.5">
            {meta.topics.map((tp) => <Link key={tp} to={`/sessions?topic=${tp}`} className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-white no-underline hover:bg-white/20">{topics[tp]?.label}</Link>)}
          </span>
        </div>
      </PageHeader>

      <div className="container-va grid gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <article className="min-w-0 max-w-3xl">
          {!data ? (
            <div className="space-y-3" aria-busy="true">{[...Array(6)].map((_, n) => <div key={n} className="h-4 animate-pulse rounded bg-base-lightest" />)}</div>
          ) : (
            <>
              <section>
                <h2 className="sr-only">Summary</h2>
                <Rich text={data.summary} className="prose-va text-lg" />
              </section>

              {data.keyTakeaways?.length > 0 && (
                <div className="mt-8 rounded-xl border border-success bg-success-lighter p-6">
                  <p className="flex items-center gap-2 text-lg font-bold text-success-darker"><Sparkles className="h-5 w-5" aria-hidden="true" /> Key takeaways</p>
                  <ul className="mt-3 space-y-2.5">
                    {data.keyTakeaways.map((k, n) => <li key={n} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-success-dark" aria-hidden="true" /><span><Inline text={k} /></span></li>)}
                  </ul>
                </div>
              )}

              {data.chapters?.length > 0 && (
                <Block icon={ListOrdered} title="What happened, chapter by chapter" id="chapters">
                  <ol className="relative space-y-6 border-l-2 border-primary-lighter pl-6">
                    {data.chapters.map((c, n) => (
                      <li key={n} className="relative">
                        <span className="absolute top-1 -left-[1.95rem] grid h-5 w-5 place-items-center rounded-full border-2 border-primary bg-white" aria-hidden="true"><span className="h-2 w-2 rounded-full bg-primary" /></span>
                        <p className="flex flex-wrap items-baseline gap-x-3"><span className="font-mono text-sm font-bold text-primary">{c.time}</span><span className="text-lg font-bold text-primary-darker">{c.title}</span></p>
                        <Rich text={c.explanation} className="prose-va text-[1rem] [&>p:first-child]:mt-1" />
                      </li>
                    ))}
                  </ol>
                </Block>
              )}

              {data.demos?.length > 0 && (
                <Block icon={MonitorPlay} title="Demos" id="demos">
                  <div className="space-y-4">
                    {data.demos.map((d, n) => (
                      <div key={n} className="card p-5">
                        <p className="font-bold text-primary-darker"><Inline text={d.what} /></p>
                        {d.steps?.length > 0 && <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[0.98rem]">{d.steps.map((s, k) => <li key={k}><Inline text={s} /></li>)}</ol>}
                        {d.outcome && <p className="mt-3 rounded bg-base-lightest p-3 text-sm"><strong>Result:</strong> <Inline text={d.outcome} /></p>}
                      </div>
                    ))}
                  </div>
                </Block>
              )}

              {data.tips?.length > 0 && (
                <Block icon={Lightbulb} title="Practical tips" id="tips">
                  <ul className="space-y-2.5">{data.tips.map((tip, n) => <li key={n} className="flex gap-3 rounded-lg bg-primary-alt-lightest/70 p-3"><Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-primary-alt-darkest" aria-hidden="true" /><span><Inline text={tip} /></span></li>)}</ul>
                </Block>
              )}

              {data.examplePrompts?.length > 0 && (
                <Block icon={MessageSquareText} title="Prompts used" id="prompts">
                  <div className="space-y-3">
                    {data.examplePrompts.map((p, n) => (
                      <div key={n} className="rounded-lg border border-base-lighter bg-base-lightest/60 p-4">
                        <p className="font-mono text-[0.9rem] leading-relaxed whitespace-pre-wrap text-ink">{p}</p>
                        <CopyButton text={p} className="mt-3" label="Copy prompt" />
                      </div>
                    ))}
                  </div>
                </Block>
              )}

              {data.cautions?.length > 0 && (
                <Block icon={AlertTriangle} title="Cautions & things to watch for" id="cautions">
                  <ul className="space-y-2.5 rounded-xl border-l-4 border-secondary bg-secondary-lightest/50 p-5">
                    {data.cautions.map((c, n) => <li key={n} className="flex gap-3"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-secondary-dark" aria-hidden="true" /><span><Inline text={c} /></span></li>)}
                  </ul>
                </Block>
              )}

              {data.qa?.length > 0 && (
                <Block icon={MessageCircleQuestion} title="Questions people asked" id="qa">
                  <div className="space-y-3">
                    {data.qa.map((x, n) => (
                      <details key={n} className="group rounded-lg border border-base-lighter bg-white open:shadow-sm">
                        <summary className="flex cursor-pointer list-none items-start gap-3 p-4 font-semibold text-primary-darker">
                          <MessageCircleQuestion className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                          <span className="flex-1"><Inline text={x.question} auto={false} /></span>
                          <span className="text-sm text-primary group-open:hidden">Show</span><span className="hidden text-sm text-primary group-open:inline">Hide</span>
                        </summary>
                        <Rich text={x.answer} className="prose-va border-t border-base-lighter px-4 pb-3 pl-12 text-[1rem]" />
                      </details>
                    ))}
                  </div>
                </Block>
              )}

              {data.toolsMentioned?.length > 0 && (
                <Block icon={Wrench} title="Tools mentioned" id="tools">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {data.toolsMentioned.map((tool, n) => (
                      <div key={n} className="rounded-lg border border-base-lighter p-4">
                        <p className="font-bold text-primary-darker">{tool.name}</p>
                        <p className="mt-1 text-sm text-base-darker"><Inline text={tool.whatItIs} /></p>
                        {tool.howItWasUsed && <p className="mt-2 text-sm text-base-dark"><em>In this session:</em> <Inline text={tool.howItWasUsed} auto={false} /></p>}
                      </div>
                    ))}
                  </div>
                </Block>
              )}

              {data.publicLinks?.length > 0 && (
                <Block icon={ExternalLink} title="Links mentioned" id="links">
                  <ul className="space-y-2">{data.publicLinks.map((u) => <li key={u}><a href={u} target="_blank" rel="noreferrer" className="break-all">{u}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
                </Block>
              )}
            </>
          )}

          <nav aria-label="Session navigation" className="mt-14 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link to={`/sessions/${prev.slug}`} className="card card-link group p-5">
                <span className="flex items-center gap-1 text-sm text-base-dark"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Earlier session · {fmtDate(prev.date, { month: 'short', day: 'numeric' })}</span>
                <span className="mt-1 block font-bold text-primary-darker group-hover:text-primary">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link to={`/sessions/${next.slug}`} className="card card-link group p-5 text-right">
                <span className="flex items-center justify-end gap-1 text-sm text-base-dark">Later session · {fmtDate(next.date, { month: 'short', day: 'numeric' })} <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                <span className="mt-1 block font-bold text-primary-darker group-hover:text-primary">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:-mx-1 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto lg:px-1 lg:pb-4">
          <div className="rounded-xl border border-primary-lighter bg-primary-lighter/40 p-5">
            <p className="flex items-center gap-2 font-bold text-primary-darker"><PlayCircle className="h-5 w-5 text-primary" aria-hidden="true" /> Watch the recording</p>
            <p className="mt-2 text-sm text-base-darker">
              The full recording lives on the Applied AI team's SharePoint site. <strong>It only opens for VA staff</strong> signed in to their VA account.
              {data?.recording?.inFolder && ' The link opens the Recordings folder; look for the file dated '}
              {data?.recording?.inFolder && <strong>{fmtDate(meta.date, { month: 'long', day: 'numeric', year: 'numeric' })}</strong>}
              {data?.recording?.inFolder && '.'}
            </p>
            {data?.recording?.url && (
              <a href={data.recording.url} target="_blank" rel="noreferrer" className="btn btn-primary mt-4 w-full text-sm">
                <Lock className="h-4 w-4" aria-hidden="true" /> Open in SharePoint (VA only)<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
          <JoinTeamCard />
          {data && (
            <nav aria-label="Jump to" className="hidden rounded-xl border border-base-lighter p-5 text-sm lg:block">
              <p className="eyebrow mb-2 text-base-dark">Jump to</p>
              <ul className="space-y-1.5">
                {[['chapters', 'Chapters', data.chapters], ['demos', 'Demos', data.demos], ['tips', 'Tips', data.tips], ['prompts', 'Prompts', data.examplePrompts], ['cautions', 'Cautions', data.cautions], ['qa', 'Q&A', data.qa], ['tools', 'Tools', data.toolsMentioned]]
                  .filter(([, , arr]) => arr?.length)
                  .map(([id, label]) => <li key={id}><a href={`#${id}`} className="no-underline hover:underline">{label}</a></li>)}
              </ul>
            </nav>
          )}
          {related.length > 0 && (
            <div>
              <p className="flex items-center gap-2 font-bold text-primary-darker"><BookOpen className="h-5 w-5 text-primary" aria-hidden="true" /> Related lessons</p>
              <div className="mt-3 space-y-3">{related.map((l) => <LessonCard key={l.slug} lesson={l} compact />)}</div>
            </div>
          )}
        </aside>
      </div>
    </>
  )
}
