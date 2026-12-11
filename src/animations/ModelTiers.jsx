import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Crown, Gauge, Feather, AlertTriangle, CheckCircle2 } from 'lucide-react'

const MODELS = [
  { id: 'opus', name: 'Opus', size: 'Biggest', Icon: Crown, power: 5, speed: 2, cost: 5, best: 'Complex first builds, big plans, hard problems.' },
  { id: 'sonnet', name: 'Sonnet', size: 'Mid-size', Icon: Gauge, power: 4, speed: 4, cost: 3, best: 'Everyday work and edits.' },
  { id: 'haiku', name: 'Haiku', size: 'Smallest', Icon: Feather, power: 2, speed: 5, cost: 1, best: 'Quick, simple tasks.', warn: "Don't build apps with Haiku." },
]
const METERS = [['power', 'Power', 'bg-primary'], ['speed', 'Speed', 'bg-primary-alt-dark'], ['cost', 'Cost', 'bg-gold-dark']]
const TASKS = [
  { label: 'Build a brand-new app', pick: 'opus', why: 'A first build needs the most planning and reasoning. Paying more here saves many fix-up rounds later.' },
  { label: 'Fix a typo on my page', pick: 'sonnet', why: 'A small edit to a project that already exists is everyday work. Sonnet is fast, smart enough, and cheaper.' },
  { label: 'Summarize this email', pick: 'haiku', why: 'A quick, simple job. The smallest, fastest, cheapest model handles it well.' },
  { label: 'Create an animated video', pick: 'opus', why: 'Lots of moving parts and creative decisions. Use the most powerful model.' },
]

function Meter({ label, value, color }) {
  return (
    <div className="flex items-center gap-2" role="img" aria-label={`${label}: ${value} out of 5`}>
      <span className="w-14 text-sm text-base-darker">{label}</span>
      <span className="flex flex-1 gap-1" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => <span key={n} className={`h-2.5 flex-1 rounded-full ${n <= value ? color : 'bg-base-lighter'}`} />)}
      </span>
    </div>
  )
}

export default function ModelTiers() {
  const reduce = useReducedMotion()
  const [task, setTask] = useState(null)
  const t = task === null ? null : TASKS[task]

  return (
    <div className="space-y-4">
      <p className="sr-only">Three Claude model sizes compared. Opus: power 5, speed 2, cost 5, best for complex first builds. Sonnet: power 4, speed 4, cost 3, best for everyday work. Haiku: power 2, speed 5, cost 1, best for quick simple tasks. Pick a task to see which model is recommended.</p>

      <fieldset>
        <legend className="mb-2 text-sm font-bold text-primary-darker">Pick a task</legend>
        <div className="flex flex-wrap gap-2">
          {TASKS.map((x, i) => (
            <button key={x.label} type="button" aria-pressed={task === i} onClick={() => setTask(i)} className={`btn px-3 py-1.5 text-sm ${task === i ? 'btn-primary' : 'btn-secondary'}`}>{x.label}</button>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite">
        <AnimatePresence mode="wait">
          {t ? (
            <motion.p key={task} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-lg bg-primary-lighter p-3 text-sm text-primary-darker">
              <strong>{t.label} → {MODELS.find((m) => m.id === t.pick).name}.</strong> {t.why}
            </motion.p>
          ) : (
            <p className="rounded-lg bg-base-lightest p-3 text-sm text-base-darker">Pick a task above to see which model fits best.</p>
          )}
        </AnimatePresence>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {MODELS.map((m) => {
          const rec = t?.pick === m.id
          const dim = t && !rec
          return (
            <motion.div key={m.id} animate={{ scale: rec && !reduce ? 1.03 : 1 }} transition={{ duration: 0.3 }} className={`relative rounded-xl border-2 p-4 transition-colors ${rec ? 'border-primary bg-white shadow-md' : dim ? 'border-base-lighter bg-base-lightest' : 'border-base-lighter bg-white'}`}>
              {rec && <span className="absolute -top-3 right-3 inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-sm font-bold text-white"><CheckCircle2 className="h-4 w-4" aria-hidden="true" />Recommended</span>}
              <div className="mb-3 flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-lighter text-primary-darker" aria-hidden="true"><m.Icon className="h-5 w-5" /></span>
                <div>
                  <p className="font-bold leading-tight text-primary-darker">{m.name}</p>
                  <p className="text-sm text-base-dark">{m.size} model</p>
                </div>
              </div>
              <div className="space-y-1.5">
                {METERS.map(([key, label, color]) => <Meter key={key} label={label} value={m[key]} color={color} />)}
              </div>
              <p className="mt-3 text-sm text-ink"><strong>Best for:</strong> {m.best}</p>
              {m.warn && <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-secondary-dark"><AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />{m.warn}</p>}
            </motion.div>
          )
        })}
      </div>

      <p className="text-sm text-base-dark">Model names change fast. As of late 2026, a big model cost about 2–3× a mid-size one in GitHub Copilot.</p>
    </div>
  )
}
