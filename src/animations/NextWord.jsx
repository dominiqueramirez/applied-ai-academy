import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useInView } from 'framer-motion'
import { Play, Pause, RotateCcw, StepForward, Check, User, Sparkles } from 'lucide-react'

const START = ['Thank', 'you', 'for', 'your']
const STEPS = [
  { pick: 'service', options: [['service', 71], ['help', 12], ['dedication', 9], ['time', 4]] },
  { pick: 'and', options: [['and', 58], ['to', 22], ['.', 11], ['!', 6]] },
  { pick: 'sacrifice', options: [['sacrifice', 64], ['dedication', 18], ['commitment', 10], ['courage', 5]] },
  { pick: 'for', options: [['for', 47], ['to', 31], ['.', 14], ['on', 4]] },
  { pick: 'our', options: [['our', 66], ['this', 19], ['the', 9], ['America', 3]] },
  { pick: 'country', options: [['country', 62], ['nation', 21], ['Veterans', 9], ['freedom', 5]] },
  { pick: '.', options: [['.', 81], ['!', 9], [',', 7], ['and', 2]] },
]

const join = (words) => words.reduce((s, w) => (/^[.,!?]$/.test(w) || !s ? s + w : `${s} ${w}`), '')

export default function NextWord() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [step, setStep] = useState(reduce ? STEPS.length : 0)
  const [phase, setPhase] = useState('show')
  const [playing, setPlaying] = useState(!reduce)
  const done = step >= STEPS.length
  const isPlaying = playing && !done

  const advance = () => {
    if (done) return
    if (phase === 'show') setPhase('pick')
    else { setStep((s) => s + 1); setPhase('show') }
  }

  useEffect(() => {
    if (!isPlaying || !inView) return
    const t = setTimeout(advance, phase === 'show' ? 1500 : 1000)
    return () => clearTimeout(t)
  })

  const replay = () => { setStep(0); setPhase('show'); setPlaying(true) }
  const written = [...START, ...STEPS.slice(0, step).map((s) => s.pick)]
  const current = STEPS[step]
  const status = done
    ? 'Finished: the AI predicted a period, so the sentence is complete.'
    : phase === 'pick'
      ? `Step ${step + 1} of ${STEPS.length}: picked "${current.pick}" (${current.options[0][1]}% likely).`
      : `Step ${step + 1} of ${STEPS.length}: scoring possible next words…`

  return (
    <div ref={ref} className="space-y-4">
      <p className="sr-only">
        Animation: an AI writes the reply &quot;{join([...START, ...STEPS.map((s) => s.pick)])}&quot; one word at a time. At each step it scores a few possible next words by probability and picks the most likely one.
      </p>

      <div className="flex items-start gap-2">
        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-white" aria-hidden="true"><User className="h-4 w-4" /></span>
        <p className="rounded-lg rounded-tl-none bg-primary-lighter px-3 py-2 text-sm text-primary-darker"><span className="font-bold">You:</span> Write a thank-you note to a Veteran.</p>
      </div>

      <div className="flex items-start gap-2">
        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold text-ink" aria-hidden="true"><Sparkles className="h-4 w-4" /></span>
        <p className="min-h-[3rem] flex-1 rounded-lg rounded-tl-none border border-base-lighter bg-white px-3 py-2 text-lg font-semibold text-ink">
          {join(written)}
          {!done && <span className="caret ml-0.5 inline-block h-5 w-0.5 translate-y-0.5 bg-primary" aria-hidden="true" />}
        </p>
      </div>

      <div className="rounded-lg border border-base-lighter bg-base-lightest p-3 sm:p-4">
        <p className="mb-2 text-sm font-bold text-primary-darker">{done ? 'Reply complete' : 'Most likely next words'}</p>
        <AnimatePresence mode="wait">
          {done ? (
            <motion.p key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-base-darker">
              Every word was chosen the same way: score the options, pick a likely one, add it, repeat.
            </motion.p>
          ) : (
            <motion.ul key={step} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-1.5">
              {current.options.map(([word, pct]) => {
                const chosen = phase === 'pick' && word === current.pick
                return (
                  <li key={word} className={`flex items-center gap-2 rounded-md px-2 py-1 text-sm transition-colors ${chosen ? 'bg-primary text-white' : 'text-ink'}`}>
                    <span className="w-24 shrink-0 font-mono font-semibold sm:w-28">{word === '.' ? '. (period)' : word}</span>
                    <span className="h-3 flex-1 overflow-hidden rounded-full bg-white" aria-hidden="true">
                      <motion.span className={`block h-full rounded-full ${chosen ? 'bg-gold' : 'bg-primary-light'}`} initial={reduce ? false : { width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8 }} />
                    </span>
                    <span className="w-10 text-right font-bold tabular-nums">{pct}%</span>
                    <Check className={`h-4 w-4 ${chosen ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true" />
                  </li>
                )
              })}
            </motion.ul>
          )}
        </AnimatePresence>
        <p className="mt-2 text-sm text-base-dark" aria-live="polite">{status}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {!done && (
          <button type="button" className="btn btn-primary px-3 py-1.5 text-sm" onClick={() => setPlaying((p) => !p)} aria-label={isPlaying ? 'Pause the animation' : 'Play the animation'}>
            {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{isPlaying ? 'Pause' : 'Play'}
          </button>
        )}
        {!done && (
          <button type="button" className="btn btn-secondary px-3 py-1.5 text-sm" onClick={() => { setPlaying(false); advance() }} aria-label="Show the next step">
            <StepForward className="h-4 w-4" aria-hidden="true" />Next step
          </button>
        )}
        <button type="button" className="btn btn-secondary px-3 py-1.5 text-sm" onClick={replay} aria-label="Replay from the beginning">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />Replay
        </button>
      </div>

      <p className="rounded-lg bg-primary-darker px-4 py-3 text-sm font-semibold text-white">
        An LLM doesn&apos;t look up answers. It predicts the most likely next word, over and over.
      </p>
    </div>
  )
}
