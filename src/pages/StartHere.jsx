import { Link } from 'react-router-dom'
import { ArrowRight, MessageSquareText, Hammer, Bot, ShieldAlert, MousePointerClick, PlayCircle, BookA, Lock, Coffee } from 'lucide-react'
import Term from '../components/Term.jsx'
import JoinTeamCard from '../components/JoinTeamCard.jsx'
import { PageHeader, SectionTitle, Callout, LessonCard, Reveal } from '../components/ui.jsx'
import { lessonBySlug } from '../data/lessons.js'
import usePageTitle from '../hooks/usePageTitle.js'

const paths = [
  { icon: MessageSquareText, title: 'I just want to use AI chat better', text: 'Write better prompts, avoid wrong answers, pick the right tool, and stay safe.', lessons: ['what-is-ai', 'talking-to-ai', 'tokens-and-memory', 'checking-ai-work', 'safety-first', 'which-ai-tool'] },
  { icon: Hammer, title: 'I want to build my own tools', text: 'Get set up at VA, then turn spreadsheets and ideas into apps and reports, without writing code.', lessons: ['computer-basics', 'getting-set-up', 'vibe-coding-first-app', 'data-to-dashboards', 'git-and-github'] },
  { icon: Bot, title: 'I want AI to do work for me', text: 'Teach AI repeatable skills, plug it into your tools, and let it handle clicking and paperwork while you supervise.', lessons: ['agents', 'skills', 'mcp-connectors', 'browser-automation', 'ai-teams'] },
]

const fiveMinutes = [
  { t: 'AI chat tools are very good autocomplete.', d: <>An <Term id="llm">LLM</Term> predicts the next word, again and again. That makes it great at writing and reasoning, and also means it can confidently make things up (a <Term id="hallucination">hallucination</Term>).</> },
  { t: 'You talk to it in plain English.', d: <>The message you type is a <Term id="prompt">prompt</Term>. The more context and detail you give, the better the answer. You can paste screenshots, files, and spreadsheets too.</> },
  { t: 'It has a limited memory.', d: <>AI reads in <Term id="token">tokens</Term> and can only hold so much at once (its <Term id="context-window">context window</Term>). Long chats get worse. When you change topics, start a new chat.</> },
  { t: 'Some AI can actually do things.', d: <>An <Term id="agent">agent</Term> doesn't just answer. It can create files, build apps, fill in forms, and use other software, asking your permission along the way.</> },
  { t: 'You are always responsible for the result.', d: <>Check the facts and the numbers. Use only <Term id="approved-tool">approved tools</Term> for VA work, and keep <Term id="pii">PII</Term> and <Term id="phi">PHI</Term> out of tools that aren't approved for it.</> },
]

export default function StartHere() {
  usePageTitle('Start here')
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', to: '/' }, { label: 'Start here' }]} eyebrow="Brand new? Welcome!" title="Start here" intro="You don't need to be “a computer person.” This page gives you the five-minute version of AI, the three safety rules, and a path that fits what you want to do." />

      <div className="container-va py-14">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section aria-labelledby="five">
            <SectionTitle id="five" eyebrow={<span className="inline-flex items-center gap-1.5"><Coffee className="h-4 w-4" aria-hidden="true" /> The five-minute version</span>} title="Everything you need to know to get started" />
            <ol className="mt-8 space-y-5">
              {fiveMinutes.map((f, i) => (
                <Reveal key={i} as="li" className="flex gap-4 rounded-xl border border-base-lighter bg-white p-5 shadow-sm">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold text-lg font-bold text-primary-darker">{i + 1}</span>
                    <div><p className="text-lg font-bold text-primary-darker">{f.t}</p><p className="mt-1 text-base-darker">{f.d}</p></div>
                </Reveal>
              ))}
            </ol>
          </section>
          <aside className="space-y-5">
            <div className="rounded-xl bg-primary-darker p-6 text-white">
              <p className="flex items-center gap-2 text-lg font-bold"><ShieldAlert className="h-6 w-6 text-gold" aria-hidden="true" /> The 3 safety rules</p>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-white/90">
                <li><strong className="text-white">Use approved tools for VA work.</strong> Personal AI accounts are for personal use.</li>
                <li><strong className="text-white">Match the data to the tool.</strong> Never put Veteran PII/PHI into a tool that isn't approved for it.</li>
                <li><strong className="text-white">You check the work.</strong> AI makes mistakes. A person reviews before anything is sent, submitted, or published.</li>
              </ol>
              <Link to="/learn/safety-first" className="mt-5 inline-block font-bold text-gold hover:text-gold-light">Read the safety lesson →</Link>
            </div>
            <div className="rounded-xl border border-base-lighter p-6">
              <p className="font-bold text-primary-darker">How to use this site</p>
              <ul className="mt-3 space-y-3 text-[0.95rem] text-base-darker">
                <li className="flex gap-2"><MousePointerClick className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><span><span className="glossary-term">Dotted words</span> show definitions on hover (or tap).</span></li>
                <li className="flex gap-2"><PlayCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><span>Lessons include interactive demos you can play with.</span></li>
                <li className="flex gap-2"><BookA className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><span>Lost? The <Link to="/glossary">glossary</Link> and <Link to="/faq">FAQ</Link> have your back. Press <kbd className="rounded border border-base-light px-1 font-mono text-xs">/</kbd> to search.</span></li>
                <li className="flex gap-2"><Lock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><span>Original recordings are linked on each session page (VA staff only).</span></li>
              </ul>
            </div>
            <JoinTeamCard />
          </aside>
        </div>

        <section className="mt-20" aria-labelledby="paths">
          <SectionTitle id="paths" eyebrow="Choose your path" title="What do you want to do with AI?" intro="Pick the path that fits. You can always come back for the others." />
          <div className="mt-10 space-y-10">
            {paths.map((p) => (
              <Reveal key={p.title}>
                <div className="rounded-2xl border border-base-lighter bg-base-lightest/50 p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary text-white"><p.icon className="h-6 w-6" aria-hidden="true" /></span>
                    <div><h3 className="text-2xl">{p.title}</h3><p className="mt-1 text-base-darker">{p.text}</p></div>
                  </div>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {p.lessons.map((s) => lessonBySlug[s] && <LessonCard key={s} lesson={lessonBySlug[s]} compact />)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Callout type="dominique" title="A note from the community">
          <p className="mt-1">The Applied AI community started with a simple idea: the fastest way past the fear of AI is to spend a little time using it, and to ask it how to use itself. Nobody here started as an expert. Pick one lesson, try one exercise, and you're on your way.</p>
        </Callout>
        <div className="mt-8 text-center">
          <Link to="/learn/what-is-ai" className="btn btn-primary text-lg">Begin with lesson 1 <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
        </div>
      </div>
    </>
  )
}
