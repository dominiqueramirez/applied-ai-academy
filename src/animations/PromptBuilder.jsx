import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Check, Plus, Lightbulb, Sparkles, ArrowRight } from 'lucide-react'

const PARTS = [
  { key: 'role', label: 'Role', text: 'You are a VA social media writer.', color: 'bg-primary-lighter border-primary' },
  { key: 'context', label: 'Context', text: 'Audience: Veterans and families on Facebook; goal: get them to check eligibility.', color: 'bg-gold-lightest border-gold-dark' },
  { key: 'format', label: 'Format', text: '3 short paragraphs + 1 call to action + 3 hashtags.', color: 'bg-primary-alt-lightest border-primary-alt-dark' },
  { key: 'constraints', label: 'Constraints', text: 'Under 120 words, plain language, no jargon, link to VA.gov/PACT.', color: 'bg-success-lighter border-success' },
]
const BASE = 'Write a post about the PACT Act.'
const LEVELS = ['Vague', 'A little better', 'Getting there', 'Good', 'Excellent']

function result(on) {
  const hook = on.role ? 'Served near burn pits, Agent Orange, or other toxic exposures? The PACT Act was made for you.' : 'The PACT Act is a law that relates to Veterans and toxic exposures.'
  const who = on.context ? 'you and your family' : 'Veterans'
  const p2 = on.constraints ? `It expands VA health care and benefits for ${who}.` : `It expands eligibility for health care and benefits for ${who} under various provisions and presumptive frameworks.`
  const p3 = on.constraints ? 'Many health problems now count as connected to service, so it can be easier to qualify.' : 'Numerous conditions are now considered presumptive, which affects the adjudication of claims. There are many important things to consider about this significant legislation.'
  const cta = `${on.context ? 'Check if you are eligible today' : 'Learn more'}${on.constraints ? ' at VA.gov/PACT.' : ' online.'}`
  return on.format ? { paras: [hook, p2, p3], cta, tags: '#PACTAct #Veterans #VABenefits' } : { paras: [[hook, p2, p3, cta].join(' ')] }
}

export default function PromptBuilder() {
  const reduce = useReducedMotion()
  const [on, setOn] = useState({ role: false, context: false, format: false, constraints: false })
  const count = Object.values(on).filter(Boolean).length
  const quality = 20 + count * 20
  const res = result(on)
  const words = [...res.paras, res.cta || '', res.tags || ''].join(' ').split(/\s+/).filter(Boolean).length
  const segs = [PARTS[0], { key: 'base', label: 'Task', text: BASE, color: 'bg-base-lightest border-base-light' }, ...PARTS.slice(1)].filter((p) => p.key === 'base' || on[p.key])

  return (
    <div className="space-y-4">
      <p className="sr-only">Start with a vague prompt and switch on four ingredients: role, context, format, and constraints. The assembled prompt grows, the result quality meter rises from 20 to 100 percent, and the sample result becomes clear and specific.</p>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Prompt ingredients">
        {PARTS.map((p) => (
          <button key={p.key} type="button" aria-pressed={on[p.key]} onClick={() => setOn((o) => ({ ...o, [p.key]: !o[p.key] }))} className={`inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-sm font-bold transition-colors ${on[p.key] ? `${p.color} text-ink` : 'border-base-lighter bg-white text-base-darker hover:border-primary'}`}>
            {on[p.key] ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}{p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-1 text-sm font-bold text-primary-darker">Your prompt</p>
          <div className="space-y-1.5 rounded-lg border border-base-lighter bg-white p-3">
            <AnimatePresence initial={false}>
              {segs.map((s) => (
                <motion.p key={s.key} layout={!reduce} initial={reduce ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }} className={`overflow-hidden rounded-md border-l-4 px-2 py-1 text-sm text-ink ${s.color}`}>
                  <span className="mr-1 font-bold text-base-darker">{s.label}:</span>{s.text}
                </motion.p>
              ))}
            </AnimatePresence>
          </div>

          <div className="mt-3">
            <p className="flex justify-between text-sm font-bold text-primary-darker"><span>Result quality</span><span aria-live="polite">{quality}% · {LEVELS[count]}</span></p>
            <div className="mt-1 h-4 overflow-hidden rounded-full bg-base-lighter" role="meter" aria-label="Result quality" aria-valuemin={0} aria-valuemax={100} aria-valuenow={quality}>
              <motion.div className={`h-full rounded-full ${count >= 3 ? 'bg-success' : count >= 1 ? 'bg-gold' : 'bg-secondary'}`} animate={{ width: `${quality}%` }} transition={{ duration: reduce ? 0 : 0.5 }} />
            </div>
          </div>
        </div>

        <div>
          <p className="mb-1 flex items-center gap-1.5 text-sm font-bold text-primary-darker"><Sparkles className="h-4 w-4" aria-hidden="true" />Sample AI result <span className="font-normal text-base-dark">(≈ {words} words)</span></p>
          <AnimatePresence mode="wait">
            <motion.div key={JSON.stringify(on)} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }} transition={{ duration: 0.2 }} className={`space-y-2 rounded-lg border p-3 text-sm ${count === 4 ? 'border-success bg-success-lighter' : 'border-base-lighter bg-base-lightest'}`} aria-live="polite">
              {res.paras.map((p) => <p key={p}>{p}</p>)}
              {res.cta && <p className="flex items-center gap-1 font-bold text-primary-dark"><ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />{res.cta}</p>}
              {res.tags && <p className="font-semibold text-primary">{res.tags}</p>}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p className="flex gap-2 rounded-lg border border-gold bg-gold-lightest p-3 text-sm text-ink">
        <Lightbulb className="h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
        <span><strong>Pro tip:</strong> Add: Ask me clarifying questions before you start.</span>
      </p>
    </div>
  )
}
