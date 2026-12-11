import { useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ShieldCheck, Zap, Rocket, Terminal, Check, Lightbulb, MessageSquare } from 'lucide-react'

const LEVELS = [
  {
    name: 'Default approvals', icon: ShieldCheck, risk: 1, riskLabel: 'Low', bar: 'bg-success', text: 'text-success-darker',
    what: 'Asks before running commands or editing files outside your project. You click Allow.',
    good: 'Learning, and any job that touches important files.', watch: 'Lots of clicking on big jobs.',
  },
  {
    name: 'Bypass approvals', icon: Zap, risk: 2, riskLabel: 'Medium', bar: 'bg-gold', text: 'text-ink',
    what: 'Runs tools and commands without asking you first.',
    good: 'Routine jobs in a folder you have backed up.', watch: 'A mistake can happen before you can stop it.',
    lines: ['Move-Item report.pdf Documents\\', 'Move-Item photo.png Images\\', 'New-Item "Review & delete"'],
  },
  {
    name: 'Autopilot', icon: Rocket, risk: 3, riskLabel: 'High', bar: 'bg-secondary', text: 'text-secondary-dark',
    what: 'Does not ask, and even answers its own clarifying questions.',
    good: 'Long jobs you trust.', watch: 'It may decide things for you.',
    lines: ['Move-Item report.pdf Documents\\', 'Move-Item setup.exe Installers\\'],
    question: { q: 'Keep old installers?', a: 'Agent decided on its own: move them to "Review & delete".' },
  },
]

function DefaultDemo() {
  const [choice, setChoice] = useState(null)
  return (
    <div className="rounded-lg border-2 border-primary bg-white p-3">
      <p className="text-sm font-bold text-primary-darker">The agent wants to run a command:</p>
      <p className="my-2 overflow-x-auto rounded bg-base-lightest px-2 py-1 font-mono text-sm text-ink">Move-Item report.pdf Documents\</p>
      {choice ? (
        <p aria-live="polite" className="text-sm font-bold text-success-darker">{choice === 'allow' ? 'You allowed it. report.pdf moved to Documents.' : 'Skipped. Nothing changed.'}
          <button type="button" onClick={() => setChoice(null)} className="ml-2 font-normal text-primary underline">Ask again</button></p>
      ) : (
        <div className="flex gap-2">
          <button type="button" onClick={() => setChoice('allow')} className="btn btn-primary px-3 py-1.5 text-sm">Allow</button>
          <button type="button" onClick={() => setChoice('skip')} className="btn btn-secondary px-3 py-1.5 text-sm">Skip</button>
        </div>
      )}
    </div>
  )
}

function AutoDemo({ level, reduce }) {
  const step = (i) => (reduce ? { initial: false } : { initial: { opacity: 0, x: -8 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.3 + i * 0.6 } })
  return (
    <div className="space-y-1.5 rounded-lg bg-primary-darker p-3 font-mono text-sm text-white">
      {level.lines.map((l, i) => (
        <motion.p key={l} {...step(i)} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" /><span className="break-words">Ran: {l}</span></motion.p>
      ))}
      {level.question && (
        <motion.div {...step(level.lines.length)} className="mt-2 rounded border border-gold p-2 font-sans">
          <p className="flex items-center gap-1.5"><MessageSquare className="h-4 w-4 text-gold" aria-hidden="true" />Question: {level.question.q}</p>
          <p className="text-gold-light">{level.question.a}</p>
        </motion.div>
      )}
      <p className="font-sans text-primary-alt-light">No one was asked.</p>
    </div>
  )
}

export default function ApprovalLevels() {
  const reduce = useReducedMotion()
  const [sel, setSel] = useState(0)
  const btns = useRef([])
  const level = LEVELS[sel]
  const onKey = (e) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (sel + d + LEVELS.length) % LEVELS.length
    setSel(n); btns.current[n]?.focus()
  }

  return (
    <div className="space-y-4">
      <p className="sr-only">Three approval levels for an AI agent. Default approvals asks before running commands; risk is low. Bypass approvals runs tools without asking; risk is medium. Autopilot does not ask and even answers its own questions; risk is high.</p>
      <div role="radiogroup" aria-label="Approval level" onKeyDown={onKey} className="relative grid grid-cols-3 gap-1 rounded-xl bg-base-lightest p-1">
        {LEVELS.map((l, i) => {
          const Icon = l.icon
          const on = i === sel
          return (
            <button key={l.name} ref={(el) => { btns.current[i] = el }} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => setSel(i)}
              className={`relative flex flex-col items-center gap-1 rounded-lg px-1 py-2 text-center text-sm font-bold leading-tight sm:flex-row sm:justify-center ${on ? 'text-white' : 'text-primary-darker hover:bg-white'}`}>
              {on && <motion.span layoutId="approval-thumb" className="absolute inset-0 rounded-lg bg-primary" transition={{ duration: reduce ? 0 : 0.3 }} />}
              <Icon className="relative h-5 w-5 shrink-0" aria-hidden="true" /><span className="relative">{l.name}</span>
            </button>
          )
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={sel} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-3">
            <p aria-live="polite" className="text-sm font-bold text-primary-darker"><span className="sr-only">{level.name}: </span>{level.what}</p>
            {sel === 0 ? <DefaultDemo /> : <AutoDemo level={level} reduce={reduce} />}
          </div>
          <div className="space-y-3 rounded-xl border border-base-lighter bg-white p-4">
            <div>
              <p className="mb-1 flex items-center justify-between text-sm font-bold text-ink"><span>Risk</span><span className={level.text}>{level.riskLabel}</span></p>
              <div className="grid grid-cols-3 gap-1" role="meter" aria-valuemin={1} aria-valuemax={3} aria-valuenow={level.risk} aria-valuetext={`${level.riskLabel} risk`} aria-label="Risk level">
                {[1, 2, 3].map((n) => (
                  <motion.span key={n} className={`h-3 rounded-full ${n <= level.risk ? level.bar : 'bg-base-lighter'}`} initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: n * 0.1 }} style={{ originX: 0 }} />
                ))}
              </div>
            </div>
            <p className="text-sm text-ink"><strong className="text-success-darker">Good for:</strong> {level.good}</p>
            <p className="text-sm text-ink"><strong className="text-secondary-dark">Watch out:</strong> {level.watch}</p>
            <p className="flex items-center gap-1.5 text-sm text-base-dark"><Terminal className="h-4 w-4" aria-hidden="true" />{sel === 0 ? 'You approve each command.' : 'Commands run on their own.'}</p>
          </div>
        </motion.div>
      </AnimatePresence>
      <p className="flex items-start gap-2 rounded-lg bg-gold-lightest p-3 text-sm text-ink ring-1 ring-gold">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary-darker" aria-hidden="true" />
        <span><strong>Tip:</strong> Tell the agent to move files, not delete them, so everything can be undone.</span>
      </p>
    </div>
  )
}
