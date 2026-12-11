import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useInView } from 'framer-motion'
import { Brain, BookX, BookOpen, FileText, AlertTriangle, ShieldCheck, RotateCcw } from 'lucide-react'

const DOCS = ['Fact sheet', 'FAQ', 'Guide']
const Dots = () => (
  <span className="ml-1 inline-flex gap-1" aria-hidden="true">
    {[0, 1, 2].map((i) => <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-primary" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 0.9, repeat: 1, delay: i * 0.15 }} />)}
  </span>
)

export default function Hallucination() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [mode, setMode] = useState('closed')
  const [phase, setPhase] = useState(reduce ? 'answer' : 'thinking')
  const open = mode === 'open'

  useEffect(() => {
    if (phase !== 'thinking' || !inView) return
    const t = setTimeout(() => setPhase('answer'), 1800)
    return () => clearTimeout(t)
  }, [phase, inView, mode])

  const choose = (m) => { setMode(m); setPhase(reduce ? 'answer' : 'thinking') }
  const thinking = phase === 'thinking'

  return (
    <div ref={ref} className="space-y-4">
      <p className="sr-only">Compare two ways an AI answers &quot;When is the deadline to apply?&quot; for a made-up example program. Closed book: the AI guesses from memory and gives a confident answer that may be wrong. Open book: the AI reads the documents you give it and answers with citations to those sources.</p>

      <div className="inline-flex rounded-lg border-2 border-primary p-0.5" role="group" aria-label="Choose closed book or open book">
        {[['closed', 'Closed book', BookX], ['open', 'Open book', BookOpen]].map(([key, label, Icon]) => (
          <button key={key} type="button" aria-pressed={mode === key} onClick={() => choose(key)} className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-bold ${mode === key ? 'bg-primary text-white' : 'text-primary hover:bg-primary-lighter'}`}>
            <Icon className="h-4 w-4" aria-hidden="true" />{label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-base-lighter bg-white p-3">
        <p className="text-sm text-base-dark">Example program (made up for this demo): the Hometown Heroes Grant</p>
        <p className="text-lg font-bold text-primary-darker">“When is the deadline to apply?”</p>
      </div>

      <div className="grid items-center gap-4 sm:grid-cols-[auto_1fr]">
        <div className="flex flex-col items-center gap-2">
          {open && (
            <div className="flex gap-1.5" aria-hidden="true">
              {DOCS.map((d, i) => (
                <motion.span key={d} className="inline-flex items-center gap-1 rounded-md border border-primary-light bg-primary-lighter px-1.5 py-1 text-sm text-primary-darker" initial={reduce ? false : { opacity: 0, y: -16 }} animate={thinking ? { opacity: [0, 1, 1, 0.4], y: [-16, 0, 0, 24] } : { opacity: 1, y: 0 }} transition={thinking ? { duration: 1.4, delay: i * 0.2 } : { duration: 0.3 }}>
                  <FileText className="h-4 w-4" />{d}
                </motion.span>
              ))}
            </div>
          )}
          <motion.div className={`grid h-20 w-20 place-items-center rounded-full border-4 ${open ? 'border-success bg-success-lighter text-success-darker' : 'border-primary-light bg-primary-lighter text-primary-darker'}`} animate={thinking && !reduce ? { scale: [1, 1.08, 1] } : { scale: 1 }} transition={{ duration: 0.8, repeat: thinking ? 1 : 0 }}>
            <Brain className="h-10 w-10" aria-hidden="true" />
          </motion.div>
          <span className="text-sm font-bold text-base-darker">AI</span>
        </div>

        <div aria-live="polite">
          <AnimatePresence mode="wait">
            {thinking ? (
              <motion.p key={`think-${mode}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative rounded-2xl border border-base-lighter bg-base-lightest px-4 py-3 text-sm italic text-base-darker">
                {open ? 'Reading your documents' : 'Hmm… deadlines are often at the end of the year'}<Dots />
              </motion.p>
            ) : open ? (
              <motion.div key="open" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-2 rounded-lg border-2 border-success bg-white p-3">
                <p className="font-bold text-ink">“Applications for the example program close on March 15, 2027.”</p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-primary-lighter px-2 py-0.5 text-sm font-semibold text-primary-darker">[Source: Fact sheet, p.2]</span>
                  <span className="rounded-full bg-primary-lighter px-2 py-0.5 text-sm font-semibold text-primary-darker">[Source: FAQ, Q4]</span>
                </div>
                <p className="rounded-md bg-base-lightest p-2 text-sm text-base-darker">From the fact sheet, page 2: “Applications close March 15, 2027.”</p>
                <span className="inline-flex items-center gap-1 rounded-full border border-success bg-success-lighter px-2 py-0.5 text-sm font-bold text-success-darker"><ShieldCheck className="h-4 w-4" aria-hidden="true" />Grounded in your documents</span>
              </motion.div>
            ) : (
              <motion.div key="closed" initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-2 rounded-lg border-2 border-secondary bg-white p-3">
                <p className="font-bold text-ink">“The deadline to apply is December 31.”</p>
                <span className="inline-flex items-center gap-1 rounded-full border border-secondary bg-secondary-lightest px-2 py-0.5 text-sm font-bold text-secondary-dark"><AlertTriangle className="h-4 w-4" aria-hidden="true" />Unverified — made up?</span>
                <p className="text-sm text-base-darker"><strong>It predicts what sounds right.</strong> With nothing to check, it fills the gap with a confident guess.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <button type="button" className="btn btn-secondary px-3 py-1.5 text-sm" onClick={() => choose(mode)} aria-label="Replay this answer"><RotateCcw className="h-4 w-4" aria-hidden="true" />Replay</button>

      <p className="rounded-lg bg-primary-darker px-4 py-3 text-sm text-white">This is the idea behind RAG and tools like NotebookLM. Still check important facts yourself.</p>
    </div>
  )
}
