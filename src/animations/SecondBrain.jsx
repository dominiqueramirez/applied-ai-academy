import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useInView } from 'framer-motion'
import { Mail, MessagesSquare, MessageSquare, FileText, Brain, Search, CircleCheck, Play, Pause, RotateCcw } from 'lucide-react'

const SOURCES = [
  { label: 'Email', icon: Mail },
  { label: 'Meeting transcript', icon: MessagesSquare },
  { label: 'Chat', icon: MessageSquare },
  { label: 'Document', icon: FileText },
]
const NOTES = [
  { type: 'Project', text: 'Clinic map', x: 50, y: 14, from: 0, color: 'border-primary' },
  { type: 'Decision', text: 'Use CSV', x: 24, y: 45, from: 1, color: 'border-gold' },
  { type: 'Person', text: '(team member)', x: 76, y: 45, from: 1, color: 'border-primary-alt' },
  { type: 'Topic', text: 'Skills', x: 76, y: 82, from: 2, color: 'border-secondary' },
  { type: 'Accomplishment', text: 'Dashboard saved 1.5 hrs', x: 28, y: 82, from: 3, color: 'border-success' },
]
const LINKS = [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4]]
const QA = [
  { q: 'What did I accomplish in March?', a: 'You built a dashboard that saves about 1.5 hours, and you chose CSV files for the data.', cite: [4, 1] },
  { q: 'Who helped with the clinic map?', a: 'A team member worked with you on the clinic map project.', cite: [0, 2] },
]

export default function SecondBrain() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const graph = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [s, setS] = useState(reduce ? 4 : 0)
  const [qa, setQa] = useState(0)
  const [playing, setPlaying] = useState(!reduce)
  const [size, setSize] = useState({ w: 400, h: 288 })
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 640px)').matches)
  const done = s >= SOURCES.length

  useEffect(() => {
    const m = window.matchMedia('(min-width: 640px)')
    const f = () => setWide(m.matches)
    m.addEventListener('change', f)
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    if (graph.current) ro.observe(graph.current)
    return () => { m.removeEventListener('change', f); ro.disconnect() }
  }, [])

  useEffect(() => {
    if (!playing || !inView) return
    const t = setTimeout(() => (done ? setQa((qa + 1) % QA.length) : setS(s + 1)), done ? 6000 : s === 0 ? 900 : 2200)
    return () => clearTimeout(t)
  }, [playing, inView, s, qa, done])

  const visible = (i) => NOTES[i].from < s
  const cited = done ? QA[qa].cite : []
  const pt = (i) => [(NOTES[i].x / 100) * size.w, (NOTES[i].y / 100) * size.h]
  const replay = () => { setS(0); setQa(0); setPlaying(true) }
  const fly = wide ? { x: [0, 48, 0] } : { y: [0, 24, 0] }

  return (
    <div ref={ref} className="space-y-4">
      <p className="sr-only">Raw sources (an email, a meeting transcript, a chat, and a document) move one by one into the AI. It turns them into linked notes: a project, a decision, a person, a topic, and an accomplishment. Then you can ask questions, and the answer cites the notes it used.</p>
      <div className="grid items-center gap-3 sm:grid-cols-[150px_56px_1fr]">
        <div>
          <p className="mb-1.5 text-sm font-bold text-primary-darker">Inbox</p>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-1">
            {SOURCES.map((src, i) => {
              const Icon = src.icon
              const filed = i < s
              return (
                <motion.li key={src.label} animate={filed && !reduce ? { ...fly, opacity: [1, 0, 0.75] } : { opacity: filed ? 0.75 : 1 }} transition={{ duration: 0.9 }}
                  className={`flex items-center gap-2 rounded-lg border px-2 py-1.5 text-sm ${i === s && playing ? 'border-primary bg-primary-lighter' : 'border-base-lighter bg-white'}`}>
                  <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="leading-tight">{src.label}</span>
                  {filed && <CircleCheck className="ml-auto h-4 w-4 shrink-0 text-success" aria-label="filed" />}
                </motion.li>
              )
            })}
          </ul>
        </div>
        <div className="flex justify-center">
          <motion.div key={s} animate={reduce ? {} : { scale: [1, 1.18, 1] }} transition={{ duration: 0.6 }} className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-darker text-gold" role="img" aria-label="AI">
            <Brain className="h-7 w-7" aria-hidden="true" />
          </motion.div>
        </div>
        <div ref={graph} className="relative h-72 rounded-xl border border-base-lighter bg-white" role="group" aria-label="Notes graph">
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox={`0 0 ${size.w} ${size.h}`}>
            {LINKS.filter(([a, b]) => visible(a) && visible(b)).map(([a, b]) => {
              const [x1, y1] = pt(a), [x2, y2] = pt(b)
              return <motion.path key={`${a}-${b}`} d={`M ${x1} ${y1} L ${x2} ${y2}`} stroke="currentColor" strokeWidth="2" className="text-primary-light" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.3 }} />
            })}
          </svg>
          {!s && <p className="absolute inset-0 flex items-center justify-center p-4 text-center text-sm text-base-dark">Notes will appear here.</p>}
          {NOTES.map((n, i) => visible(i) && (
            <motion.div key={n.type} style={{ left: `${n.x}%`, top: `${n.y}%` }} className="absolute w-[44%] max-w-[180px] -translate-x-1/2 -translate-y-1/2"
              initial={reduce ? false : { scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', bounce: 0.4 }}>
              <motion.div animate={reduce || !playing ? { y: 0 } : { y: [0, -5, 0] }} transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                className={`rounded-lg border-2 bg-white px-2 py-1 text-center text-sm leading-tight shadow-sm ${n.color} ${cited.includes(i) ? 'ring-4 ring-gold' : ''}`}>
                <span className="block font-bold text-primary-darker">{n.type}</span><span className="block text-ink">{n.text}</span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-base-lighter bg-primary-alt-lightest p-3">
        <p className="mb-2 flex items-center gap-1.5 text-sm font-bold text-primary-darker"><Search className="h-4 w-4" aria-hidden="true" />Ask your second brain</p>
        <div aria-live="polite" className="min-h-[96px]">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key={qa} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2 text-sm">
                <p className="rounded-lg bg-white px-3 py-2 text-ink ring-1 ring-base-lighter"><strong>You:</strong> {QA[qa].q}</p>
                <motion.p initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="rounded-lg bg-primary-darker px-3 py-2 text-white">
                  {QA[qa].a}{' '}
                  {QA[qa].cite.map((c) => <span key={c} className="mr-1 inline-block rounded bg-gold px-1.5 font-bold text-ink">{NOTES[c].type}: {NOTES[c].text}</span>)}
                </motion.p>
              </motion.div>
            ) : <p key="wait" className="text-sm text-base-dark">Notes are still coming in ({s} of {SOURCES.length} sources filed)…</p>}
          </AnimatePresence>
        </div>
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={() => setPlaying(!playing)} className="btn btn-primary px-3 py-1.5 text-sm">
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{playing ? 'Pause' : 'Play'}
        </button>
        <button type="button" onClick={replay} className="btn btn-secondary px-3 py-1.5 text-sm"><RotateCcw className="h-4 w-4" aria-hidden="true" />Replay</button>
      </div>
    </div>
  )
}
