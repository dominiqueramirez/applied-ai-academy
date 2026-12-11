import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useInView } from 'framer-motion'
import { User, Bot, Database, PenLine, Palette, ClipboardCheck, CircleCheck, Circle, FileText, Play, Pause, RotateCcw, ArrowDown } from 'lucide-react'

const JOB = 'Prepare the monthly social media report'
const AGENTS = [
  { name: 'Data agent', task: 'pull the numbers', icon: Database, mid: 55 },
  { name: 'Writer agent', task: 'draft the summary', icon: PenLine, mid: 40 },
  { name: 'Design agent', task: 'build the charts', icon: Palette, mid: 70 },
]
const CHECKS = ['Numbers verified', 'Tone OK', 'Approved']
const OLD = [
  ['you', JOB], ['ai', 'Sure! Please paste your numbers.'], ['you', '(pastes a big table of numbers)'], ['ai', 'Here is a summary draft…'],
  ['you', 'Now make the charts too.'], ['ai', 'I can describe charts, but you will need to build them.'], ['you', 'OK… copying it all into a document by hand.'],
]
const END = { new: 9, old: OLD.length - 1 }
const NEW_CAPTIONS = ['You give the job.', 'The manager agent splits the job into tasks.', 'Tasks go out to three specialist agents.', 'The specialists work at the same time.', 'Almost done…', 'Results go back to the manager.', 'The manager puts the report together.', 'Your turn: review the report.', 'Checking the tone…', 'Approved. A person stayed in the loop the whole time.']

export default function AiTeams() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.25 })
  const [mode, setMode] = useState('new')
  const [tick, setTick] = useState(reduce ? END.new : 0)
  const [playing, setPlaying] = useState(!reduce)
  const end = END[mode]
  const done = tick >= end

  useEffect(() => {
    if (!playing || !inView || done) return
    const t = setTimeout(() => {
      if (tick + 1 >= end) setPlaying(false)
      setTick(tick + 1)
    }, mode === 'new' && (tick === 3 || tick === 4) ? 1800 : 1300)
    return () => clearTimeout(t)
  }, [playing, inView, tick, done, end, mode])

  const replay = () => { setTick(0); setPlaying(true) }
  const toggle = () => (done ? replay() : setPlaying((p) => !p))
  const pick = (m) => { setMode(m); setTick(reduce ? END[m] : 0); setPlaying(!reduce) }
  const fade = reduce ? { initial: false } : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 } }
  const dot = (down, col) => !reduce && (
    <motion.span aria-hidden="true" className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold ring-2 ring-white"
      initial={{ left: down ? '50%' : col, top: down ? '0%' : '100%' }} animate={{ left: down ? col : '50%', top: down ? '100%' : '0%' }}
      transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.2 }} />
  )

  return (
    <div ref={ref} className="space-y-4">
      <p className="sr-only">Compare two ways to get work done. The old way is one long chat where you copy and paste between steps. The new way: you give a job to a manager agent, which hands tasks to a data agent, a writer agent, and a design agent. They return results, the manager assembles a report, and you review and approve it.</p>
      <div role="radiogroup" aria-label="Compare" className="grid grid-cols-2 gap-1 rounded-xl bg-base-lightest p-1">
        {[['old', 'Old way: one chat'], ['new', 'New way: a team']].map(([m, label]) => (
          <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => pick(m)}
            className={`rounded-lg px-2 py-2 text-sm font-bold ${mode === m ? 'bg-primary text-white' : 'text-primary-darker hover:bg-white'}`}>{label}</button>
        ))}
      </div>
      {mode === 'old' ? (
        <div className="min-h-[340px] space-y-2 rounded-xl border border-base-lighter bg-white p-4">
          {OLD.slice(0, tick + 1).map(([who, text], i) => (
            <motion.div key={i} {...fade} className={`flex items-start gap-2 ${who === 'you' ? 'flex-row-reverse' : ''}`}>
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${who === 'you' ? 'bg-primary-lighter text-primary-darker' : 'bg-primary-darker text-white'}`}>
                {who === 'you' ? <User className="h-4 w-4" aria-hidden="true" /> : <Bot className="h-4 w-4" aria-hidden="true" />}
              </span>
              <p className={`max-w-[80%] rounded-xl px-3 py-1.5 text-sm ${who === 'you' ? 'bg-primary text-white' : 'bg-base-lightest text-ink'}`}><span className="sr-only">{who === 'you' ? 'You: ' : 'AI: '}</span>{text}</p>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-lighter text-primary-darker"><User className="h-4 w-4" aria-hidden="true" /></span>
            <p className="rounded-xl bg-primary px-3 py-1.5 text-sm font-bold text-white"><span className="sr-only">You: </span>{JOB}</p>
          </div>
          <ArrowDown className="mx-auto h-5 w-5 text-primary-light" aria-hidden="true" />
          <div className={`mx-auto flex max-w-sm items-center gap-3 rounded-xl border-2 p-3 transition-colors ${tick >= 1 ? 'border-primary bg-primary-lighter' : 'border-base-lighter bg-white'}`}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-darker text-gold"><Bot className="h-5 w-5" aria-hidden="true" /></span>
            <div className="text-sm"><p className="font-bold text-primary-darker">Manager agent</p>
              <p className="text-ink">{tick < 1 ? 'Waiting for a job' : tick < 5 ? 'Splits the job and hands out tasks' : tick < 6 ? 'Collecting results' : 'Assembled the report'}</p></div>
          </div>
          <div className="relative h-10">
            <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 300 40" preserveAspectRatio="none">
              <path d="M150 0 V40" className="stroke-primary-light sm:hidden" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <path d="M150 0 V20 M50 20 H250 M50 20 V40 M150 20 V40 M250 20 V40" className="hidden stroke-primary-light sm:block" fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            {(tick === 2 || tick === 5) && <><span className="sm:hidden">{dot(tick === 2, '50%')}</span><span className="hidden sm:block">{['16.7%', '50%', '83.3%'].map((c) => <span key={c}>{dot(tick === 2, c)}</span>)}</span></>}
          </div>
          <ul className="grid gap-2 sm:grid-cols-3">
            {AGENTS.map((a) => {
              const Icon = a.icon
              const pct = tick < 3 ? 0 : tick === 3 ? a.mid : 100
              const status = tick < 2 ? 'Waiting' : tick === 2 ? 'Got the task' : tick < 5 ? 'Working…' : 'Done'
              return (
                <li key={a.name} className={`rounded-xl border-2 bg-white p-3 text-sm ${tick >= 2 ? 'border-primary-light' : 'border-base-lighter'}`}>
                  <p className="flex items-center gap-1.5 font-bold text-primary-darker"><Icon className="h-4 w-4 text-primary" aria-hidden="true" />{a.name}</p>
                  <p className="text-ink">{a.task}</p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-base-lighter" role="progressbar" aria-label={`${a.name} progress`} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                    <motion.div className="h-full rounded-full bg-primary" animate={{ width: `${pct}%` }} transition={{ duration: reduce ? 0 : 1.6 }} />
                  </div>
                  <p className={`mt-1 ${status === 'Done' ? 'font-bold text-success-darker' : 'text-base-dark'}`}>{status}</p>
                </li>
              )
            })}
          </ul>
          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            <div className={`rounded-xl border-2 p-3 text-sm ${tick >= 6 ? 'border-primary bg-white' : 'border-dashed border-base-lighter bg-base-lightest'}`}>
              <p className="flex items-center gap-1.5 font-bold text-primary-darker"><FileText className="h-4 w-4" aria-hidden="true" />Report card</p>
              {tick >= 6 ? (
                <motion.ul {...fade} className="mt-1 space-y-0.5 text-ink">
                  {['Numbers: 26,300 views (sample)', 'Summary: 3 short paragraphs', 'Charts: 2 bar charts'].map((r) => <li key={r}>• {r}</li>)}
                </motion.ul>
              ) : <p className="mt-1 text-base-dark">The manager builds this from the results.</p>}
            </div>
            <div className={`rounded-xl border-2 p-3 text-sm ${tick >= 7 ? 'border-gold bg-gold-lightest' : 'border-dashed border-base-lighter bg-base-lightest'}`}>
              <p className="flex items-center gap-1.5 font-bold text-primary-darker"><ClipboardCheck className="h-4 w-4" aria-hidden="true" />You review</p>
              <ul className="mt-1 space-y-1">
                {CHECKS.map((c, i) => {
                  const ok = tick >= 7 + i
                  return (
                    <li key={c} className="flex items-center gap-1.5 text-ink">
                      {ok ? <motion.span initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }}><CircleCheck className="h-4 w-4 text-success-dark" aria-hidden="true" /></motion.span> : <Circle className="h-4 w-4 text-base-light" aria-hidden="true" />}
                      <span className="sr-only">{ok ? 'Checked: ' : 'Not yet: '}</span>{c}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      )}
      <AnimatePresence>{done && <motion.p {...fade} className="rounded-xl bg-primary-darker px-4 py-2 text-center text-sm font-bold text-white">{mode === 'new' ? 'A team of agents does the work. You stay in charge and approve the result.' : 'One chat, one step at a time. You carry the work between steps.'}</motion.p>}</AnimatePresence>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm text-base-darker">{mode === 'new' ? NEW_CAPTIONS[Math.min(tick, NEW_CAPTIONS.length - 1)] : done ? 'Lots of back-and-forth, and you do the assembling.' : 'The old way: one long chat.'}</p>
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
