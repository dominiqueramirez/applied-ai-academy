import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useInView } from 'framer-motion'
import { MessageSquare, Bot, User, LoaderCircle, CircleCheck, Circle, Play, Pause, RotateCcw } from 'lucide-react'

const CHAT = [
  'Sure! Here is how to do it:',
  '1. Open File Explorer and go to Downloads.',
  '2. Create folders: Documents, Images, Installers.',
  '3. Drag each file into the right folder.',
  '4. Delete anything you do not need.',
]
const TASKS = [
  'Looked at 412 files',
  'Made a plan (asked you 2 questions)',
  'Created folders: Documents, Images, Installers, Review & delete',
  'Moved files (nothing deleted)',
  'Wrote a summary',
]
const END = TASKS.length * 2 + 1

export default function ChatbotVsAgent() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [tick, setTick] = useState(reduce ? END : 0)
  const [playing, setPlaying] = useState(!reduce)
  const done = tick >= END

  useEffect(() => {
    if (!playing || !inView || done) return
    const t = setTimeout(() => {
      if (tick + 1 >= END) setPlaying(false)
      setTick(tick + 1)
    }, tick === 0 ? 600 : 1000)
    return () => clearTimeout(t)
  }, [playing, inView, tick, done])

  const replay = () => { setTick(0); setPlaying(true) }
  const toggle = () => (done ? replay() : setPlaying((p) => !p))
  const fade = (delay = 0) => (reduce ? { initial: false } : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { delay } })
  const doneCount = Math.max(0, Math.floor(tick / 2))

  return (
    <div ref={ref} className="space-y-4">
      <p className="sr-only">Both helpers get the same request: organize my Downloads folder. The chatbot replies with a list of instructions, so you do all the work. The agent works through a checklist itself: it looks at 412 files, makes a plan and asks you two questions, creates folders, moves files without deleting anything, and writes a summary.</p>
      <div className="flex items-start justify-end gap-2">
        <p className="rounded-xl rounded-tr-sm bg-primary px-4 py-2 text-sm font-bold text-white">Organize my Downloads folder</p>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-lighter text-primary-darker" role="img" aria-label="You"><User className="h-4 w-4" aria-hidden="true" /></span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <section aria-label="Chatbot" className="flex flex-col rounded-xl border border-base-lighter bg-white p-4">
          <h3 className="mb-3 flex items-center gap-2 text-base"><MessageSquare className="h-5 w-5 text-primary" aria-hidden="true" />Chatbot</h3>
          <div className="min-h-[190px] space-y-1.5 rounded-lg bg-base-lightest p-3 text-sm text-ink">
            {CHAT.slice(0, Math.min(tick, CHAT.length)).map((line) => <motion.p key={line} {...fade()}>{line}</motion.p>)}
            {tick > 0 && tick < CHAT.length && !reduce && <span className="inline-block animate-pulse text-base-dark" aria-hidden="true">•••</span>}
          </div>
          <AnimatePresence>
            {tick > CHAT.length && (
              <motion.p {...fade()} className="mt-3 inline-flex self-start rounded-full bg-gold-lightest px-3 py-1 text-sm font-bold text-ink ring-1 ring-gold">
                You do all the work.
              </motion.p>
            )}
          </AnimatePresence>
        </section>
        <section aria-label="Agent" className="flex flex-col rounded-xl border border-base-lighter bg-white p-4">
          <h3 className="mb-3 flex items-center gap-2 text-base"><Bot className="h-5 w-5 text-primary" aria-hidden="true" />Agent</h3>
          <ul className="min-h-[190px] space-y-2 text-sm">
            {TASKS.map((task, i) => {
              const state = i < doneCount ? 'done' : tick > 0 && i === doneCount && !done ? 'working' : 'waiting'
              return (
                <li key={task} className={`flex items-start gap-2 transition-colors ${state === 'waiting' ? 'text-base-medium' : 'text-ink'}`}>
                  {state === 'done' && <motion.span initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }}><CircleCheck className="mt-0.5 h-5 w-5 text-success" aria-hidden="true" /></motion.span>}
                  {state === 'working' && <LoaderCircle className={`mt-0.5 h-5 w-5 shrink-0 text-primary ${reduce ? '' : 'animate-spin'}`} aria-hidden="true" />}
                  {state === 'waiting' && <Circle className="mt-0.5 h-5 w-5 shrink-0 text-base-light" aria-hidden="true" />}
                  <span><span className="sr-only">{state === 'done' ? 'Done: ' : state === 'working' ? 'Working on: ' : 'Not started: '}</span>{task}</span>
                </li>
              )
            })}
          </ul>
          <AnimatePresence>
            {done && (
              <motion.p {...fade()} className="mt-3 inline-flex self-start rounded-full bg-success-lighter px-3 py-1 text-sm font-bold text-success-darker ring-1 ring-success">
                The agent did the work.
              </motion.p>
            )}
          </AnimatePresence>
        </section>
      </div>
      <AnimatePresence>
        {done && (
          <motion.p {...fade(0.3)} className="rounded-xl bg-primary-darker px-4 py-3 text-center font-bold text-white">
            A chatbot tells you how. An agent does it, asking permission along the way.
          </motion.p>
        )}
      </AnimatePresence>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm text-base-darker">
          {done ? 'Finished. Same request, very different help.' : tick === 0 ? 'Press Play to send the same request to both helpers.' : `Agent is working: step ${Math.min(doneCount + 1, TASKS.length)} of ${TASKS.length}.`}
        </p>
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
