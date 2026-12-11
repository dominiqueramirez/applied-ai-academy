import { Link } from 'react-router-dom'
import { Flag } from 'lucide-react'
import { PageHeader, Reveal, Figure } from '../components/ui.jsx'
import { timeline } from '../data/timeline.js'
import { fmtDate } from '../lib/format.js'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Timeline() {
  usePageTitle('The story so far')
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', to: '/' }, { label: 'The story so far' }]} eyebrow="December 2025 to December 2026" title="The story so far" intro="How a small team called “VibeCoding” became the Applied AI community: one year, 270+ members, dozens of recordings, and a lot of “wait, AI can do that?”" />
      <div className="container-va grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <ol className="relative border-l-4 border-primary-lighter pl-8">
          {timeline.map((e) => (
            <Reveal key={e.date + e.title}>
              <li className="relative pb-10">
                <span className={`absolute top-0.5 -left-[2.85rem] grid h-8 w-8 place-items-center rounded-full border-4 border-white shadow ${e.tag === 'milestone' ? 'bg-gold' : 'bg-primary'}`} aria-hidden="true">
                  {e.tag === 'milestone' && <Flag className="h-3.5 w-3.5 text-primary-darker" />}
                </span>
                <p className="text-sm font-bold text-primary">{fmtDate(e.date)}</p>
                <h2 className="mt-1 text-xl">{e.title}</h2>
                <p className="mt-2 text-base-darker">{e.text}</p>
                {e.session && <Link to={`/sessions/${e.session}`} className="mt-2 inline-block text-sm font-semibold">Read the session summary →</Link>}
                {e.lesson && <Link to={`/learn/${e.lesson}`} className="mt-2 inline-block text-sm font-semibold">Go to the lesson →</Link>}
              </li>
            </Reveal>
          ))}
        </ol>
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <Figure src="/media/images/vibe-coding.jpg" alt="AI-generated illustration of a cozy coding desk with a neon 'Vibe Coding' sign" caption="The AI-generated welcome image posted when the team started as “VibeCoding.”" className="my-0" />
          <Figure src="/media/images/office-hours.jpg" alt="Weekly Office Hours graphic: beginner-friendly and open to all, Thursdays at 1 PM ET" caption="The announcement for weekly office hours, which started in April 2026." className="my-0" />
        </aside>
      </div>
    </>
  )
}
