import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, MousePointerClick, ShieldCheck, Video, MessagesSquare, Users, Clock, Sparkles, PlayCircle } from 'lucide-react'
import HeroChat from '../components/HeroChat.jsx'
import JoinTeamCard from '../components/JoinTeamCard.jsx'
import AnimationFrame from '../components/AnimationFrame.jsx'
import Term from '../components/Term.jsx'
import { LessonCard, SessionCard, SectionTitle, Reveal } from '../components/ui.jsx'
import { lessons } from '../data/lessons.js'
import { modules } from '../data/modules.js'
import sessions from '../data/sessions-index.json'
import { projectGroups } from '../data/showcase.js'
import usePageTitle from '../hooks/usePageTitle.js'
import useProgress from '../hooks/useProgress.js'
import { asset } from '../lib/format.js'

const hours = Math.round(sessions.reduce((a, s) => a + (s.durationMin || 0), 0) / 60)
const stats = [
  { icon: Video, value: sessions.length, label: 'recorded sessions turned into lessons' },
  { icon: Clock, value: `${hours}+`, label: 'hours of office hours & build sessions' },
  { icon: MessagesSquare, value: '3,500+', label: 'channel messages, posts, and replies' },
  { icon: Users, value: '270+', label: 'community members across VA' },
]

export default function Home() {
  usePageTitle(null)
  const { isDone, completed } = useProgress()
  const recent = [...sessions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)
  const legacy = projectGroups.flatMap((g) => g.items).find((p) => p.featured)
  const nextLesson = lessons.find((l) => !isDone(l.slug)) || lessons[0]

  return (
    <>
      <section className="relative overflow-hidden bg-primary-darker text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[0.1]" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/50 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 -bottom-40 h-96 w-96 rounded-full bg-primary-alt/25 blur-3xl" aria-hidden="true" />
        <div className="container-va relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="eyebrow inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-gold">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> From the VA Applied AI community
            </p>
            <h1 className="mt-5 text-4xl text-white sm:text-6xl">
              AI, explained from the <span className="text-gold">very beginning.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/90 sm:text-xl">
              A year of weekly office hours, live build sessions, and community tips, rewritten in plain English for people who are brand
              new to AI. No tech background needed. Seriously.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/start" className="btn btn-gold text-lg">Start here <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
              <Link to="/learn" className="btn btn-white-outline text-lg">Browse the lessons</Link>
            </div>
            {completed.length > 0 && (
              <p className="mt-5 text-sm text-white/80">
                Welcome back! You've finished {completed.length} of {lessons.length} lessons.{' '}
                <Link to={`/learn/${nextLesson.slug}`} className="font-bold text-gold hover:text-gold-light">Continue with “{nextLesson.title}” →</Link>
              </p>
            )}
          </div>
          <HeroChat />
        </div>
      </section>

      <section className="border-b border-base-lighter bg-gold-lightest/60">
        <div className="container-va grid gap-6 py-8 md:grid-cols-3">
          {[
            { icon: BookOpen, title: 'Written for real beginners', text: <>Never opened a <Term id="terminal">terminal</Term>? Not sure what an <Term id="llm">LLM</Term> is? Perfect. You're exactly who this is for.</> },
            { icon: MousePointerClick, title: 'Hover the dotted words', text: <>Words with a <span className="glossary-term">dotted underline</span> show a plain-English definition. Try <Term id="mcp">MCP</Term> or <Term id="token">token</Term>.</> },
            { icon: ShieldCheck, title: 'Safety first, always', text: <>Only use approved tools for VA work, and never put <Term id="pii">PII</Term> or <Term id="phi">PHI</Term> into a tool that isn't approved for it.</> },
          ].map((c) => (
            <div key={c.title} className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary-darker text-gold"><c.icon className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <p className="font-bold text-primary-darker">{c.title}</p>
                <p className="mt-1 text-[0.97rem] text-base-darker">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-va pt-12">
        <JoinTeamCard wide />
      </section>

      <section className="container-va py-16 sm:py-20">
        <SectionTitle eyebrow="The learning path" title={`${lessons.length} lessons, four steps, zero jargon`} intro="Go in order or jump to what you need. Each lesson takes about 10 minutes and links to the recorded sessions where the topic came up." />
        <div className="mt-10 space-y-12">
          {modules.map((m) => {
            const ls = lessons.filter((l) => l.module === m.id)
            if (!ls.length) return null
            return (
              <Reveal key={m.id}>
                <div className="grid gap-6 lg:grid-cols-[17rem_1fr]">
                  <div className={`rounded-xl bg-gradient-to-br ${m.color} p-6 text-white shadow-md`}>
                    <p className="eyebrow text-gold">Step {m.number}</p>
                    <h3 className="mt-1 text-2xl text-white">{m.title}</h3>
                    <p className="mt-2 text-sm text-white/85">{m.tagline}</p>
                    <p className="mt-4 text-xs text-white/70">{ls.filter((l) => isDone(l.slug)).length} of {ls.length} complete</p>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/20">
                      <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${(ls.filter((l) => isDone(l.slug)).length / ls.length) * 100}%` }} />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {ls.map((l) => <LessonCard key={l.slug} lesson={l} done={isDone(l.slug)} />)}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="bg-primary-darker py-12 text-white">
        <div className="container-va grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-4">
              <s.icon className="h-9 w-9 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <p className="text-3xl font-bold text-white">{s.value}</p>
                <p className="text-sm text-white/80">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-va py-16 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-28">
            <SectionTitle eyebrow="Learn by playing" title="Interactive demos, not walls of text" intro="Every lesson has hands-on demos like this one. Press play to watch how an AI actually writes: it predicts one word at a time." />
            <Link to="/learn/what-is-ai" className="btn btn-primary mt-6">Start lesson 1: What is AI, really? <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <AnimationFrame id="next-word" className="my-0" />
        </div>
      </section>

      <section className="bg-base-lightest/70 py-16 sm:py-20">
        <div className="container-va">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow="Session library" title="Every recorded session, summarized" intro={`All ${sessions.length} recordings, from the first build session to this week's office hours, with chapters, takeaways, tips, and the questions people asked.`} />
            <Link to="/sessions" className="btn btn-secondary">See all sessions <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {recent.map((s) => <SessionCard key={s.slug} s={s} />)}
          </div>
        </div>
      </section>

      {legacy && (
        <section className="container-va py-16 sm:py-20">
          <div className="grid items-center gap-10 overflow-hidden rounded-2xl bg-ink text-white shadow-xl lg:grid-cols-2">
            <img src={asset(legacy.image)} alt="Screenshot of Legacy Trail, a 3D walk of remembrance" className="h-full w-full object-cover" loading="lazy" />
            <div className="p-8 lg:pr-12">
              <p className="eyebrow text-gold">What's possible</p>
              <h2 className="mt-2 text-3xl text-white">AI can help build things that matter</h2>
              <p className="mt-4 text-white/85">
                <strong className="text-white">Legacy Trail</strong> is a quiet 3D walk of remembrance honoring ten Veterans whose stories appear in VA News and the
                Veterans Legacy Memorial, built by Dominique with AI. It's one of dozens of public tools, guides, games, and videos in the showcase.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={legacy.live} target="_blank" rel="noreferrer" className="btn btn-gold"><PlayCircle className="h-5 w-5" aria-hidden="true" /> Take the walk<span className="sr-only"> (opens in a new tab)</span></a>
                <Link to="/showcase" className="btn btn-white-outline">Explore the showcase</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="container-va pb-4">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { to: '/glossary', title: 'Glossary', text: '130+ AI and tech terms explained like you\'re a smart 12-year-old, with everyday analogies.' },
            { to: '/prompts', title: 'Prompt library', text: 'Copy-and-paste prompts the community actually used, from better emails to monthly accomplishment reports.' },
            { to: '/timeline', title: 'The story so far', text: 'How a small "VibeCoding" team grew into a 270+ member community in one year, and how this site came to be.' },
          ].map((c) => (
            <Link key={c.to} to={c.to} className="card card-link group p-6">
              <h3 className="flex items-center justify-between text-xl group-hover:text-primary">{c.title} <ArrowRight className="h-5 w-5 text-primary transition group-hover:translate-x-1" aria-hidden="true" /></h3>
              <p className="mt-2 text-base-darker">{c.text}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
