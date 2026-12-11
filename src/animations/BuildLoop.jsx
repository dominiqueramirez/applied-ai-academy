import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useInView } from 'framer-motion'
import { MessageSquareText, CodeXml, FlaskConical, Camera, FileCode, Bug, CircleCheck, RefreshCw, Play, Pause, RotateCcw } from 'lucide-react'

const STAGES = [
  { label: '1. Describe it', icon: MessageSquareText, caption: 'You describe what you want in plain words.', pos: 'left-1/2 top-[15%]' },
  { label: '2. AI builds it', icon: CodeXml, caption: 'The AI writes the code files for you.', pos: 'left-[85%] top-1/2' },
  { label: '3. You test it', icon: FlaskConical, caption: 'You try the app and look for anything that is wrong.', pos: 'left-1/2 top-[85%]' },
  { label: '4. Give feedback', icon: Camera, caption: 'You show the AI what is wrong: a screenshot plus a short note.', pos: 'left-[15%] top-1/2' },
]
const PROMPTS = ['A dashboard for my weekly numbers, VA colors', 'Update it: the dates must match my spreadsheet', 'Update it: use VA blue for the bars']
const BUGS = ['Dates are off by one day', 'Bars are not VA colors']
const FEEDBACK = ['Fix the dates; check against the spreadsheet', 'Use VA blue for the bars, like VA.gov']
const BARS = [40, 65, 50, 80]
const END = 10

function Typed({ text, instant }) {
  const [n, setN] = useState(instant ? text.length : 0)
  useEffect(() => {
    if (n >= text.length) return
    const t = setTimeout(() => setN(n + 1), 35)
    return () => clearTimeout(t)
  }, [n, text])
  return (<span>{text.slice(0, n)}<span aria-hidden="true" className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 animate-pulse bg-primary" /></span>)
}

function MiniPreview({ version, circle, reduce }) {
  const dates = version === 1 ? ['Mar 1', 'Mar 8', 'Mar 15', 'Mar 22'] : ['Mar 2', 'Mar 9', 'Mar 16', 'Mar 23']
  const ring = 'pointer-events-none absolute rounded-[50%] border-[3px] border-secondary'
  const pop = reduce ? {} : { initial: { opacity: 0, scale: 1.4 }, animate: { opacity: 1, scale: 1 }, transition: { delay: 0.5 } }
  return (
    <div role="img" aria-label={`Preview of the app, version ${version}`} className="relative overflow-hidden rounded-lg border border-base-lighter bg-white">
      <div className="flex items-center justify-between bg-primary-darker px-3 py-1 text-sm font-bold text-white"><span>Weekly numbers</span><span className="font-normal">v{version}</span></div>
      <div className="flex h-16 items-end gap-2 px-3 pt-2">
        {BARS.map((h, i) => (
          <motion.div key={i} className={`flex-1 rounded-t ${version === 3 ? 'bg-primary' : 'bg-gold'}`} initial={reduce ? false : { height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: i * 0.1 }} />
        ))}
      </div>
      <div className="flex gap-2 px-3 pb-2 pt-1 text-sm text-base-darker">{dates.map((d) => <span key={d} className="flex-1 text-center">{d}</span>)}</div>
      {circle === 'dates' && <motion.div {...pop} className={`${ring} inset-x-1 bottom-0 h-9`} />}
      {circle === 'bars' && <motion.div {...pop} className={`${ring} inset-x-1 top-7 h-[4.5rem]`} />}
    </div>
  )
}

function StageDetail({ stage, lap, reduce }) {
  const v = lap + 1
  if (stage === 0) return (
    <div className="space-y-2">
      <p className="text-sm text-base-dark">You type:</p>
      <div className="rounded-lg border border-base-lighter bg-base-lightest p-3 text-sm text-ink"><Typed text={PROMPTS[lap]} instant={reduce} /></div>
    </div>
  )
  if (stage === 1) return (
    <ul className="space-y-2" aria-label="Files the AI wrote">
      {['index.html', 'styles.css', 'app.js'].map((f, i) => (
        <motion.li key={f} initial={reduce ? false : { opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.45 }} className="flex items-center gap-2 rounded-lg border border-base-lighter bg-white px-3 py-2 text-sm">
          <FileCode className="h-4 w-4 text-primary" aria-hidden="true" /><span className="font-mono">{f}</span>
          <span className="ml-auto text-success-darker">{lap ? 'updated' : 'created'}</span>
        </motion.li>
      ))}
    </ul>
  )
  if (stage === 2) return (
    <div className="space-y-2">
      <MiniPreview version={v} reduce={reduce} />
      {v < 3
        ? <p className="inline-flex items-center gap-1.5 rounded-full bg-secondary-lightest px-3 py-1 text-sm font-bold text-secondary-dark"><Bug className="h-4 w-4" aria-hidden="true" />Bug: {BUGS[lap]}</p>
        : <p className="inline-flex items-center gap-1.5 rounded-full bg-success-lighter px-3 py-1 text-sm font-bold text-success-darker"><CircleCheck className="h-4 w-4" aria-hidden="true" />Looks right!</p>}
    </div>
  )
  return (
    <div className="space-y-2">
      <p className="text-sm text-base-dark">You paste a screenshot and circle the problem:</p>
      <MiniPreview version={v} circle={lap === 0 ? 'dates' : 'bars'} reduce={reduce} />
      <p className="rounded-lg bg-primary-lighter px-3 py-2 text-sm text-primary-darker"><strong>You:</strong> {FEEDBACK[lap] ?? ''}</p>
    </div>
  )
}

export default function BuildLoop() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [step, setStep] = useState(reduce ? END : 0)
  const [playing, setPlaying] = useState(!reduce)
  const stage = step % 4
  const lap = Math.floor(step / 4)
  const done = step >= END

  useEffect(() => {
    if (!playing || !inView || done) return
    const t = setTimeout(() => {
      if (step + 1 >= END) setPlaying(false)
      setStep(step + 1)
    }, 3400)
    return () => clearTimeout(t)
  }, [playing, inView, step, done])

  const replay = () => { setStep(0); setPlaying(true) }
  const toggle = () => (done ? replay() : setPlaying((p) => !p))
  const jump = (i) => { setPlaying(false); setStep(Math.min(lap * 4 + i, END)) }

  return (
    <div ref={ref} className="space-y-4">
      <p className="sr-only">A loop of four steps: describe it, the AI builds it, you test it, and you give feedback. A marker travels around the loop. Each lap the app gets better, from version 1 with a date bug to version 3, which looks right.</p>
      <div className="grid items-center gap-5 sm:grid-cols-2">
        <div className="relative mx-auto aspect-square w-full max-w-[320px]">
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" className="text-primary-light" />
            {[45, 135, 225, 315].map((a) => (
              <path key={a} d="M -2 -3 L 2 0 L -2 3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-primary"
                transform={`translate(${50 + 35 * Math.sin((a * Math.PI) / 180)} ${50 - 35 * Math.cos((a * Math.PI) / 180)}) rotate(${a})`} />
            ))}
          </svg>
          <div className="absolute left-1/2 top-1/2 flex aspect-square w-[28%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-primary-darker text-center text-white">
            <RefreshCw className={`h-4 w-4 text-gold ${playing && !reduce ? 'animate-spin [animation-duration:3s]' : ''}`} aria-hidden="true" />
            <span className="text-sm font-bold leading-tight">Version {Math.min(lap + 1, 3)}</span>
          </div>
          {STAGES.map((s, i) => {
            const Icon = s.icon
            const active = i === stage
            return (
              <button key={s.label} type="button" onClick={() => jump(i)} aria-pressed={active} aria-label={`Show step ${s.label}`}
                className={`absolute flex aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-0.5 rounded-full border-2 p-1 text-center text-sm font-bold leading-tight transition-colors ${s.pos} ${active ? 'border-primary bg-primary text-white' : 'border-primary-lighter bg-white text-primary-darker hover:border-primary'}`}>
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />{s.label}
              </button>
            )
          })}
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" animate={{ rotate: step * 90 }} transition={{ duration: reduce ? 0 : 0.8, ease: 'easeInOut' }}>
            <div className="absolute left-1/2 top-[15%] aspect-square w-[36%] -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-gold" />
          </motion.div>
        </div>
        <div className="min-h-[220px] rounded-xl border border-base-lighter bg-white p-4">
          <p className="eyebrow mb-3 text-primary">{STAGES[stage].label} · version {Math.min(lap + 1, 3)}</p>
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              <StageDetail stage={stage} lap={lap} reduce={reduce} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm font-bold text-primary-darker">{done ? 'Version 3 looks right! Each lap around the loop made it better.' : STAGES[stage].caption}</p>
        <div className="flex gap-2">
          <button type="button" onClick={toggle} className="btn btn-primary px-3 py-1.5 text-sm">
            {playing && !done ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{playing && !done ? 'Pause' : 'Play'}
          </button>
          <button type="button" onClick={replay} className="btn btn-secondary px-3 py-1.5 text-sm"><RotateCcw className="h-4 w-4" aria-hidden="true" />Replay</button>
        </div>
      </div>
    </div>
  )
}
