import { useId } from 'react'
import { ExternalLink, Users, CalendarClock } from 'lucide-react'
import { LINKS } from '../data/links.js'

const COPY = 'I’m Dominique Ramirez, a fellow VA employee. I personally help VA staff get GitHub Copilot access, and I teach SI tools in my Microsoft Team.'

function JoinButton({ className = '' }) {
  return (
    <a
      href={LINKS.appliedAiTeam}
      target="_blank"
      rel="noreferrer"
      className={`flex items-center justify-center gap-2 rounded bg-white px-4 py-2 font-bold text-primary-darker no-underline visited:text-primary-darker hover:bg-primary-lighter hover:text-primary-darker ${className}`}
    >
      Join in Teams
      <ExternalLink className="h-5 w-5" aria-hidden="true" />
      <span className="sr-only">(opens Microsoft Teams in a new tab)</span>
    </a>
  )
}

// Same card as the "Join Applied AI" promo on the VA Copilot guide. `wide` is a horizontal banner layout.
export default function JoinTeamCard({ wide = false, className = '' }) {
  const headingId = useId()

  if (wide) {
    return (
      <aside aria-labelledby={headingId} className={`overflow-hidden rounded-xl border-t-4 border-success bg-primary-darker text-white shadow-md ${className}`}>
        <div className="grid items-center gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr_auto]">
          <span className="hidden h-16 w-16 place-items-center rounded-full border-2 border-success bg-primary-dark md:grid">
            <Users className="h-8 w-8 text-white" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold tracking-wide text-primary-light uppercase">Free help from a VA colleague</p>
            <h2 id={headingId} className="mt-1 text-2xl leading-tight text-white sm:text-3xl">Join Applied AI</h2>
            <p className="mt-2 max-w-2xl leading-snug text-white/90">{COPY}</p>
            <p className="mt-3 flex items-center gap-2 text-sm text-primary-lighter">
              <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" /> Beginner-friendly office hours every Thursday at 1 PM ET. Everyone is welcome.
            </p>
          </div>
          <div className="md:w-56">
            <JoinButton />
            <p className="mt-2 text-center text-xs text-primary-lighter">Opens Microsoft Teams. VA account required.</p>
          </div>
        </div>
      </aside>
    )
  }

  return (
    <aside aria-labelledby={headingId} className={`rounded border-t-4 border-success bg-primary-darker px-4 py-4 text-white ${className}`}>
      <p className="text-xs font-bold tracking-wide text-primary-light uppercase">Free help from a VA colleague</p>
      <h2 id={headingId} className="mt-1 text-xl leading-tight text-white">Join Applied AI</h2>
      <p className="mt-2 text-[0.9375rem] leading-snug">{COPY}</p>
      <JoinButton className="mt-3" />
      <p className="mt-2 text-center text-xs text-primary-lighter">Opens Microsoft Teams. VA account required.</p>
    </aside>
  )
}
