import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useInView } from 'framer-motion'
import { Play, Pause, RotateCcw, Lightbulb } from 'lucide-react'

const Q = 10
const NEW = 1000
const MAX = Q * NEW
const MODES = { long: 'One long chat', fresh: 'New chat every 3 questions' }
const reread = (mode, i) => (mode === 'long' ? i : i % 3) * NEW
const runningTotal = (mode, n) => Array.from({ length: n }, (_, i) => reread(mode, i) + NEW).reduce((a, b) => a + b, 0)
const fmt = (n) => n.toLocaleString('en-US')

export default function LongChatCost() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [mode, setMode] = useState('long')
  const [shown, setShown] = useState(reduce ? Q : 0)
  const [playing, setPlaying] = useState(!reduce)

  const isPlaying = playing && shown < Q

  useEffect(() => {
    if (!isPlaying || !inView) return
    const t = setTimeout(() => setShown((s) => s + 1), 550)
    return () => clearTimeout(t)
  }, [isPlaying, inView, shown])

  const replay = () => { setShown(0); setPlaying(true) }
  const long = runningTotal('long', shown)
  const fresh = runningTotal('fresh', shown)
  const ratio = fresh ? (long / fresh).toFixed(1).replace(/\.0$/, '') : null

  return (
    <div ref={ref} className="space-y-4">
      <p className="sr-only">Bar chart of 10 questions. Each question adds 1,000 new tokens, but the AI also re-reads the whole earlier conversation. In one long chat, question 10 costs 10,000 tokens and all 10 cost 55,000. Starting a new chat every 3 questions costs 19,000 in total.</p>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose how you chat">
        {Object.entries(MODES).map(([key, label]) => (
          <button key={key} type="button" aria-pressed={mode === key} onClick={() => setMode(key)} className={`btn px-3 py-1.5 text-sm ${mode === key ? 'btn-primary' : 'btn-secondary'}`}>{label}</button>
        ))}
      </div>

      <div className="rounded-lg border border-base-lighter bg-white p-3">
        <p className="mb-2 text-sm font-bold text-primary-darker">Tokens the AI processes for each question</p>
        <div className="relative flex h-52 items-end gap-1 border-b-2 border-l-2 border-base-light pl-1 sm:gap-2" aria-hidden="true">
          <span className="absolute top-0 left-1 text-sm text-base-dark">10,000</span>
          {Array.from({ length: Q }, (_, i) => {
            const old = reread(mode, i)
            const total = old + NEW
            const newChat = mode === 'fresh' && i > 0 && i % 3 === 0
            return (
              <div key={i} className={`relative flex h-full flex-1 flex-col justify-end ${newChat ? 'border-l-2 border-dashed border-primary pl-0.5' : ''}`}>
                <motion.div className="flex flex-col overflow-hidden rounded-t" initial={false} animate={{ height: i < shown ? `${(total / MAX) * 100}%` : '0%' }} transition={{ duration: reduce ? 0 : 0.45 }}>
                  <div className="bg-primary" style={{ flexBasis: `${(NEW / total) * 100}%` }} />
                  <div className="flex-1 bg-base-light" />
                </motion.div>
              </div>
            )
          })}
        </div>
        <div className="mt-1 flex gap-1 pl-1.5 sm:gap-2" aria-hidden="true">
          {Array.from({ length: Q }, (_, i) => <span key={i} className="flex-1 text-center text-sm text-base-dark tabular-nums">{i + 1}</span>)}
        </div>
        <p className="mt-1 text-center text-sm text-base-dark">Question number</p>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-base-darker">
          <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-primary" />New question + answer (1,000)</li>
          <li className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-base-light" />Re-reading the earlier chat</li>
          {mode === 'fresh' && <li className="flex items-center gap-1.5"><span className="h-3 w-0 border-l-2 border-dashed border-primary" />Started a new chat</li>}
        </ul>
      </div>

      <div className="grid gap-2 sm:grid-cols-3" aria-live="polite">
        <div className={`rounded-lg border p-3 ${mode === 'long' ? 'border-primary bg-primary-lighter' : 'border-base-lighter bg-white'}`}>
          <p className="text-sm text-base-darker">{MODES.long}</p>
          <p className="text-xl font-bold tabular-nums text-primary-darker">{fmt(long)} tokens</p>
        </div>
        <div className={`rounded-lg border p-3 ${mode === 'fresh' ? 'border-primary bg-primary-lighter' : 'border-base-lighter bg-white'}`}>
          <p className="text-sm text-base-darker">{MODES.fresh}</p>
          <p className="text-xl font-bold tabular-nums text-primary-darker">{fmt(fresh)} tokens</p>
        </div>
        <div className="rounded-lg border border-secondary bg-secondary-lightest p-3">
          <p className="text-sm text-base-darker">Difference after {shown} question{shown === 1 ? '' : 's'}</p>
          <p className="text-xl font-bold text-secondary-dark">{ratio ? `${ratio}× more` : '—'}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {shown < Q && (
          <button type="button" className="btn btn-primary px-3 py-1.5 text-sm" onClick={() => setPlaying((p) => !p)} aria-label={isPlaying ? 'Pause the chart animation' : 'Play the chart animation'}>
            {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{isPlaying ? 'Pause' : 'Play'}
          </button>
        )}
        <button type="button" className="btn btn-secondary px-3 py-1.5 text-sm" onClick={replay} aria-label="Replay the chart from question 1"><RotateCcw className="h-4 w-4" aria-hidden="true" />Replay</button>
      </div>

      <p className="flex gap-2 rounded-lg border border-gold bg-gold-lightest p-3 text-sm font-semibold text-ink">
        <Lightbulb className="h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
        Ask → get your answer → start a new chat. Changing topics? Start fresh. Need context? Paste a short summary.
      </p>
    </div>
  )
}
