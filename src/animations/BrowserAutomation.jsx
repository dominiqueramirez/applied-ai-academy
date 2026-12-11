import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useInView } from 'framer-motion'
import { Lock, MousePointer2, CircleCheck, Hand, Play, Pause, RotateCcw, ListChecks } from 'lucide-react'

const FIELDS = [
  { label: 'Name', value: 'Alex Rivera' },
  { label: 'Office', value: 'Digital Media Office' },
  { label: 'Software name', value: 'VS Code update' },
  { label: 'Reason', value: 'The new version has security fixes.' },
]
const REVIEW = FIELDS.length + 1

export default function BrowserAutomation() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const form = useRef(null)
  const targets = useRef([])
  const inView = useInView(ref, { amount: 0.4 })
  const [phase, setPhase] = useState(reduce ? REVIEW : 0)
  const [chars, setChars] = useState(0)
  const [playing, setPlaying] = useState(!reduce)
  const [submitted, setSubmitted] = useState(false)
  const [editing, setEditing] = useState(false)
  const [edits, setEdits] = useState(FIELDS.map((f) => f.value))
  const [cursor, setCursor] = useState({ x: 16, y: 8 })
  const typing = phase >= 1 && phase <= FIELDS.length

  useEffect(() => {
    if (!playing || !inView || phase >= REVIEW) return
    const value = typing ? FIELDS[phase - 1].value : ''
    const t = typing && chars < value.length
      ? setTimeout(() => setChars(chars + 1), 45)
      : setTimeout(() => { setPhase(phase + 1); setChars(0) }, phase === 0 ? 900 : 650)
    return () => clearTimeout(t)
  }, [playing, inView, phase, chars, typing])

  useLayoutEffect(() => {
    const place = () => {
      const el = targets.current[Math.min(phase, REVIEW) - 1]
      if (!el) return setCursor({ x: 16, y: 8 })
      setCursor({ x: el.offsetLeft + Math.min(el.offsetWidth * 0.6, 160), y: el.offsetTop + el.offsetHeight / 2 })
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [phase])

  useEffect(() => { if (editing) targets.current[0]?.focus() }, [editing])

  const valueAt = (i) => (editing ? edits[i] : i < phase - 1 ? FIELDS[i].value : i === phase - 1 ? FIELDS[i].value.slice(0, chars) : '')
  const replay = () => { setPhase(0); setChars(0); setSubmitted(false); setEditing(false); setEdits(FIELDS.map((f) => f.value)); setPlaying(true) }
  const toggle = () => (phase >= REVIEW ? replay() : setPlaying((p) => !p))
  const edit = () => setEditing(true)
  const log = ['Opened the form', ...FIELDS.map((f, i) => `Filled ${f.label}: ${FIELDS[i].value}`), 'Stopped before Submit. Waiting for you.']
  const shown = submitted ? [...log, 'You submitted the form'] : phase >= REVIEW ? log : log.slice(0, Math.max(1, phase))
  const caption = submitted ? 'Submitted, because you approved it.' : phase >= REVIEW ? 'The AI stopped. Now it is your turn to review.' : typing ? `The AI is typing in the ${FIELDS[phase - 1].label} box.` : 'The AI opened the form.'

  return (
    <div ref={ref} className="space-y-4">
      <p className="sr-only">A mock web browser shows a software request form. An AI cursor moves to each box and types sample answers, while a log lists each step. The AI stops before the Submit button and waits for you to review. Nothing is submitted until you click Submit.</p>
      <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
        <div className="overflow-hidden rounded-xl border border-base-light bg-white shadow-sm">
          <div className="flex items-center gap-2 border-b border-base-lighter bg-base-lightest px-3 py-2">
            <span className="flex gap-1" aria-hidden="true"><span className="h-2.5 w-2.5 rounded-full bg-secondary" /><span className="h-2.5 w-2.5 rounded-full bg-gold" /><span className="h-2.5 w-2.5 rounded-full bg-success" /></span>
            <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white px-3 py-0.5 text-sm text-base-darker ring-1 ring-base-lighter">
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /><span className="truncate">forms.example.gov/request</span>
            </span>
          </div>
          <form ref={form} onSubmit={(e) => e.preventDefault()} className="relative space-y-2.5 p-4" aria-label="Sample software request form">
            <p className="font-bold text-primary-darker">Software request</p>
            {FIELDS.map((f, i) => {
              const Tag = i === 3 ? 'textarea' : 'input'
              return (
                <label key={f.label} className="block text-sm font-bold text-ink">{f.label}
                  <Tag ref={(el) => { targets.current[i] = el }} value={valueAt(i)} readOnly={!editing || submitted} rows={i === 3 ? 2 : undefined} tabIndex={editing ? 0 : -1}
                    onChange={(e) => setEdits(edits.map((v, j) => (j === i ? e.target.value : v)))}
                    className={`mt-1 block w-full resize-none rounded border px-2 py-1.5 font-normal ${typing && phase - 1 === i ? 'border-primary ring-2 ring-primary-light' : 'border-base-light'}`} />
                </label>
              )
            })}
            <button ref={(el) => { targets.current[FIELDS.length] = el }} type="button" disabled={phase < REVIEW || submitted} onClick={() => setSubmitted(true)} className="btn btn-primary px-4 py-1.5 text-sm disabled:opacity-60">Submit</button>
            {!submitted && (
              <motion.div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 flex items-start" animate={{ x: cursor.x, y: cursor.y }} transition={{ duration: reduce ? 0 : 0.6, ease: 'easeInOut' }}>
                <MousePointer2 className="h-6 w-6 fill-primary-darker text-white drop-shadow" />
                <span className="-ml-1 mt-4 rounded bg-gold px-1 text-sm font-bold text-ink">AI</span>
              </motion.div>
            )}
          </form>
        </div>
        <div className="rounded-xl border border-base-lighter bg-white p-3">
          <p className="mb-2 flex items-center gap-1.5 text-sm font-bold text-primary-darker"><ListChecks className="h-4 w-4" aria-hidden="true" />What the AI did</p>
          <ol className="space-y-1.5 text-sm text-ink">
            {shown.map((l) => (
              <motion.li key={l} initial={reduce ? false : { opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="flex items-start gap-1.5">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />{l}
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
      <AnimatePresence mode="wait">
        {phase >= REVIEW && !submitted && (
          <motion.div key="review" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-wrap items-center gap-3 rounded-xl border-2 border-gold bg-gold-lightest p-3">
            <Hand className="h-5 w-5 shrink-0 text-primary-darker" aria-hidden="true" />
            <p className="min-w-[12rem] flex-1 text-sm font-bold text-ink">Ready for your review. The AI never submits without you.</p>
            <button type="button" onClick={() => setSubmitted(true)} className="btn btn-primary px-3 py-1.5 text-sm">Looks good: Submit</button>
            <button type="button" onClick={edit} className="btn btn-secondary px-3 py-1.5 text-sm">Edit</button>
          </motion.div>
        )}
        {submitted && (
          <motion.p key="ok" initial={reduce ? false : { opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2 rounded-xl bg-success-lighter p-3 text-sm font-bold text-success-darker ring-1 ring-success">
            <CircleCheck className="h-5 w-5" aria-hidden="true" />Request submitted (sample only). You approved it.
          </motion.p>
        )}
      </AnimatePresence>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm text-base-darker">{editing && !submitted ? 'You are in control: change anything, then press Submit.' : caption}</p>
        <div className="flex gap-2">
          <button type="button" onClick={toggle} className="btn btn-primary px-3 py-1.5 text-sm">
            {playing && phase < REVIEW ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{playing && phase < REVIEW ? 'Pause' : 'Play'}
          </button>
          <button type="button" onClick={replay} className="btn btn-secondary px-3 py-1.5 text-sm"><RotateCcw className="h-4 w-4" aria-hidden="true" />Replay</button>
        </div>
      </div>
    </div>
  )
}
