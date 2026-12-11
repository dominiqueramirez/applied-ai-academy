import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useInView } from 'framer-motion'
import { Play, Pause, StepForward, RotateCcw, MessageCircleQuestion } from 'lucide-react'

const STEPS = [
  { cmd: 'cd my-dashboard', out: '(no message means it worked)', say: 'Go into the my-dashboard folder.' },
  { cmd: 'ls', out: 'index.html  data.csv  README.md  package.json', say: 'List what\u2019s in this folder. (On Windows you may see dir instead.)' },
  { cmd: 'npm install', out: 'added 112 packages in 6s', say: 'Download the building blocks this project needs.' },
  { cmd: 'npm run dev', out: 'Ready: preview at http://localhost:5173', say: 'Start a preview of the website on your own computer (localhost).' },
  { cmd: 'git add . && git commit -m "Add chart"', out: '[main 3f2a1c9] Add chart, 2 files changed', say: 'Take a save point of my project with a note.' },
  { cmd: 'git push', out: 'main -> main (uploaded to GitHub)', say: 'Upload my save points to GitHub.' },
]

export default function TerminalDemo() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [step, setStep] = useState(reduce ? STEPS.length : 0)
  const [chars, setChars] = useState(0)
  const [phase, setPhase] = useState('typing')
  const [playing, setPlaying] = useState(!reduce)
  const done = step >= STEPS.length
  const isPlaying = playing && !done

  const next = () => {
    if (done) return
    if (phase === 'typing') { setChars(STEPS[step].cmd.length); setPhase('output') }
    else { setStep((s) => s + 1); setChars(0); setPhase('typing') }
  }

  useEffect(() => {
    if (!isPlaying || !inView) return
    const typing = phase === 'typing' && chars < STEPS[step].cmd.length
    const t = setTimeout(() => (typing ? setChars((c) => c + 1) : next()), typing ? 55 : phase === 'typing' ? 350 : 2200)
    return () => clearTimeout(t)
  })

  const replay = () => { setStep(0); setChars(0); setPhase('typing'); setPlaying(true) }
  const rows = STEPS.slice(0, Math.min(step + 1, STEPS.length))

  return (
    <div ref={ref} className="space-y-4">
      <p className="sr-only">A terminal types six commands one at a time. Each shows a short result and a plain-English translation: go into the folder, list files, download building blocks, start a preview, take a save point, and upload to GitHub.</p>

      <div className="overflow-hidden rounded-lg border-2 border-base-darker bg-ink shadow-lg">
        <div className="flex items-center gap-1.5 bg-base-darker px-3 py-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-secondary" /><span className="h-3 w-3 rounded-full bg-gold" /><span className="h-3 w-3 rounded-full bg-success" />
          <span className="ml-2 text-sm text-base-lighter">Terminal</span>
        </div>
        <ol className="min-h-[14rem] space-y-3 p-3 sm:p-4">
          {rows.map((s, i) => {
            const current = i === step
            const typed = current ? s.cmd.slice(0, chars) : s.cmd
            const showOut = !current || phase === 'output'
            return (
              <li key={s.cmd} className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_13rem] sm:items-start">
                <div className="min-w-0 font-mono text-sm">
                  <p className="break-words">
                    <span className="text-success-lighter">{i === 0 ? '~' : '~/my-dashboard'}</span> <span className="text-primary-alt-light">$</span>{' '}
                    <span className="text-white">{typed}</span>
                    {current && !showOut && <span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-white" aria-hidden="true" />}
                  </p>
                  {showOut && <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="whitespace-pre-wrap break-words text-base-light">{s.out}</motion.p>}
                </div>
                {showOut && (
                  <motion.p initial={reduce ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: reduce ? 0 : 0.2 }} className="rounded-md border-l-4 border-gold bg-gold-lightest px-2 py-1.5 text-sm text-ink">
                    <span className="sr-only">Translation: </span>{s.say}
                  </motion.p>
                )}
              </li>
            )
          })}
        </ol>
      </div>

      <p className="sr-only" aria-live="polite">{done ? 'All six commands shown.' : phase === 'output' ? `Command ${step + 1}: ${STEPS[step].cmd}. Translation: ${STEPS[step].say}` : ''}</p>

      <div className="flex flex-wrap gap-2">
        {!done && (
          <button type="button" className="btn btn-primary px-3 py-1.5 text-sm" onClick={() => setPlaying((p) => !p)} aria-label={isPlaying ? 'Pause typing' : 'Play typing'}>
            {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{isPlaying ? 'Pause' : 'Play'}
          </button>
        )}
        {!done && (
          <button type="button" className="btn btn-secondary px-3 py-1.5 text-sm" onClick={() => { setPlaying(false); next() }} aria-label="Show the next step">
            <StepForward className="h-4 w-4" aria-hidden="true" />Step
          </button>
        )}
        <button type="button" className="btn btn-secondary px-3 py-1.5 text-sm" onClick={replay} aria-label="Replay from the first command"><RotateCcw className="h-4 w-4" aria-hidden="true" />Replay</button>
      </div>

      <p className="flex gap-2 rounded-lg bg-primary-lighter p-3 text-sm text-primary-darker">
        <MessageCircleQuestion className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>You rarely type these yourself. An AI agent runs them and asks your permission first. You can always ask it: &lsquo;What does that command do?&rsquo;</span>
      </p>
    </div>
  )
}
