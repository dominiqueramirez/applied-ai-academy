import { useState } from 'react'
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from 'framer-motion'
import { Check, Clock, Footprints, ArrowRight, RotateCcw, Flag } from 'lucide-react'

const STOPS = [
  { title: "Join VA's GitHub", short: '~1 hour', wait: 'About an hour', steps: ['Open Microsoft My Apps and request the “GitHub Enterprise Managed User (OIDC)” app.', 'Paste in the justification text from the guide.', 'Wait about an hour for access to come through.'] },
  { title: 'Request Copilot', short: 'Minutes', wait: 'A few minutes', steps: ["Sign in to VA's GitHub Enterprise.", 'Request GitHub Copilot access.', 'This usually takes just minutes.'] },
  { title: 'Check approved versions', short: 'Minutes', wait: 'A few minutes', steps: ["Look up each program on the VA TRM (VA's list of approved technology).", 'Use the approved version, not the newest one.'] },
  { title: 'Ask IT to install', short: 'Days', wait: 'A few days', steps: ['Submit a software request and choose “additional approved software.”', 'Ask for VS Code, Git, Node.js, Python, and GitHub CLI.', 'This step takes days, so start it early.'] },
  { title: 'Sign in to Copilot', short: 'Minutes', wait: 'A few minutes', steps: ['Open VS Code and click the GitHub icon at the bottom right.', 'Choose “Continue with GHE.com” and authorize.', 'Check that it says Copilot Enterprise.'] },
]
const LAST = STOPS.length - 1

export default function SetupMap() {
  const reduce = useReducedMotion()
  const [at, setAt] = useState(0)
  const [sel, setSel] = useState(0)
  const pos = Math.min(at, LAST)
  const fill = `${(pos / LAST) * 100}%`
  const finished = at > LAST
  const s = STOPS[sel]
  const state = sel < at ? 'Done' : sel === at ? 'You are here' : 'Coming up'

  const advance = () => {
    if (finished) { setAt(0); setSel(0); return }
    setAt(at + 1); setSel(Math.min(at + 1, LAST))
  }

  return (
    <div className="space-y-4">
      <p className="sr-only">A road with five stops to get AI tools on a VA computer: join VA&apos;s GitHub, request Copilot, check approved versions, ask IT to install, and sign in to Copilot. Select a stop to read its details and expected wait. The Next stop button moves the traveler along.</p>

      <LayoutGroup id="setup-map">
        <div className="relative">
          <div className="absolute top-8 bottom-10 left-5 w-2 overflow-hidden rounded-full bg-base-lighter sm:hidden" aria-hidden="true">
            <motion.div className="w-full bg-primary" initial={false} animate={{ height: fill }} transition={{ duration: reduce ? 0 : 0.6 }} />
          </div>
          <div className="absolute top-7 right-[10%] left-[10%] hidden h-2 overflow-hidden rounded-full bg-base-lighter sm:block" aria-hidden="true">
            <motion.div className="h-full bg-primary" initial={false} animate={{ width: fill }} transition={{ duration: reduce ? 0 : 0.6 }} />
          </div>
          <ol className="relative flex flex-col sm:flex-row">
          {STOPS.map((stop, i) => {
            const done = i < at
            return (
              <li key={stop.title} className="relative flex-1">
                <button type="button" onClick={() => setSel(i)} aria-pressed={sel === i} aria-label={`Stop ${i + 1}: ${stop.title}. Wait: ${stop.wait}. ${done ? 'Done.' : i === at ? 'You are here.' : ''}`}
                  className="group flex w-full items-center gap-3 rounded-lg py-2 text-left sm:flex-col sm:items-center sm:gap-2 sm:px-1 sm:text-center">
                  <span className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-full border-4 text-lg font-bold transition-colors ${done ? 'border-success bg-success text-white' : i === at ? 'border-primary bg-white text-primary' : 'border-base-light bg-white text-base-dark'} ${sel === i ? 'ring-4 ring-gold-light' : 'group-hover:ring-4 group-hover:ring-primary-lighter'}`}>
                    {done ? <Check className="h-6 w-6" aria-hidden="true" /> : i + 1}
                    {i === pos && (
                      <motion.span layoutId="traveler" transition={{ duration: reduce ? 0 : 0.6 }} className="absolute -top-2 -right-2 grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-gold text-primary-darker shadow" aria-hidden="true">
                        {finished ? <Flag className="h-4 w-4" /> : <Footprints className="h-4 w-4" />}
                      </motion.span>
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className={`block font-bold leading-tight ${sel === i ? 'text-primary' : 'text-primary-darker'}`}>{stop.title}</span>
                    <span className="mt-1 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-base-lightest px-2 py-0.5 text-sm text-base-darker"><Clock className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only">Wait: </span>{stop.short}</span>
                  </span>
                </button>
              </li>
            )
          })}
          </ol>
        </div>
      </LayoutGroup>

      <div aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={`${sel}-${state}`} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="rounded-xl border border-primary-lighter bg-white p-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-bold text-primary-darker">Stop {sel + 1}: {s.title}</p>
              <span className={`rounded-full px-2 py-0.5 text-sm font-bold ${state === 'Done' ? 'bg-success-lighter text-success-darker' : state === 'You are here' ? 'bg-gold-lightest text-ink' : 'bg-base-lightest text-base-darker'}`}>{state}</span>
              <span className="inline-flex items-center gap-1 text-sm text-base-darker"><Clock className="h-4 w-4" aria-hidden="true" />Wait: {s.wait}</span>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink">
              {s.steps.map((t) => <li key={t}>{t}</li>)}
            </ul>
            {finished && <p className="mt-3 rounded-md bg-success-lighter p-2 text-sm font-bold text-success-darker">All 5 stops done. You&apos;re ready to build with AI!</p>}
          </motion.div>
        </AnimatePresence>
      </div>

      <button type="button" className={`btn ${finished ? 'btn-secondary' : 'btn-primary'} px-3 py-1.5 text-sm`} onClick={advance}>
        {finished ? <RotateCcw className="h-4 w-4" aria-hidden="true" /> : <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        {finished ? 'Start over' : at === LAST ? 'Finish the last stop' : 'Next stop'}
      </button>

      <p className="text-sm text-base-dark">Steps current as of late 2026. Follow the latest guide.</p>
    </div>
  )
}
