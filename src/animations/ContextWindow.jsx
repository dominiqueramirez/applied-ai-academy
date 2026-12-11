import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Send, Paperclip, RotateCcw, Pin, EyeOff } from 'lucide-react'

const CAP = 12
const STYLE = {
  you: 'bg-primary text-white',
  ai: 'bg-gold text-ink',
  file: 'bg-base-light text-ink',
  summary: 'bg-primary-alt-lightest text-primary-darker border border-primary-alt-dark',
}
const START = [{ id: 1, kind: 'you', label: 'You: message 1' }, { id: 2, kind: 'ai', label: 'AI: reply 1' }]

export default function ContextWindow() {
  const reduce = useReducedMotion()
  const [blocks, setBlocks] = useState(START)
  const [forgotten, setForgotten] = useState([])
  const [compacted, setCompacted] = useState(false)
  const [squish, setSquish] = useState([])
  const [status, setStatus] = useState('A new chat with one message so far. The system instructions are always pinned at the top.')
  const ids = useRef(3)
  const msgs = useRef(1)
  const files = useRef(0)
  const timer = useRef(null)
  const busy = squish.length > 0

  useEffect(() => () => clearTimeout(timer.current), [])

  const add = (incoming, what) => {
    const overflow = blocks.length + 1 + incoming.length - CAP
    if (overflow <= 0) {
      setBlocks([...blocks, ...incoming])
      setStatus(`${what} There is still room, so the AI can see everything.`)
      return
    }
    if (!compacted) {
      const k = Math.min(blocks.length, Math.max(4, overflow + 1))
      setSquish(blocks.slice(0, k).map((b) => b.id))
      setStatus(`Compacting… The window is almost full, so the ${k} oldest blocks are being squished into one short summary.`)
      timer.current = setTimeout(() => {
        setBlocks([{ id: ids.current++, kind: 'summary', label: 'Summary of earlier chat' }, ...blocks.slice(k), ...incoming])
        setCompacted(true)
        setSquish([])
        setStatus(`${what} Older blocks became one summary. Details from them are now fuzzy.`)
      }, reduce ? 0 : 1300)
      return
    }
    const next = [...blocks, ...incoming]
    setForgotten((f) => [...f, ...next.slice(0, overflow)])
    setBlocks(next.slice(overflow))
    setStatus(`${what} The window was full, so the ${overflow} oldest block${overflow > 1 ? 's' : ''} slid out. The AI can no longer see ${overflow > 1 ? 'them' : 'it'}.`)
  }

  const send = () => {
    const n = ++msgs.current
    add([{ id: ids.current++, kind: 'you', label: `You: message ${n}` }, { id: ids.current++, kind: 'ai', label: `AI: reply ${n}` }], 'Added your message and the AI reply.')
  }
  const attach = () => {
    const f = ++files.current
    add(Array.from({ length: 4 }, (_, i) => ({ id: ids.current++, kind: 'file', label: `File ${f}: part ${i + 1} of 4` })), 'Attached a big file. It takes 4 blocks of space.')
  }
  const reset = () => {
    clearTimeout(timer.current)
    setBlocks([]); setForgotten([]); setCompacted(false); setSquish([])
    msgs.current = 0; files.current = 0
    setStatus('New chat: a clean, empty context window. Only the system instructions remain.')
  }

  const pct = Math.round(((blocks.length + 1) / CAP) * 100)
  const meterColor = pct >= 90 ? 'bg-secondary' : pct >= 60 ? 'bg-gold' : 'bg-success'

  return (
    <div className="space-y-4">
      <p className="sr-only">A box shows the AI&apos;s context window, which holds 12 blocks. Messages, replies, and files fill it up. When it gets full, old blocks are first squished into a summary, and later pushed out to a Forgotten tray the AI can no longer see.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-1 text-sm font-bold text-primary-darker">Context window (room for {CAP} blocks)</p>
          <div className="flex flex-col gap-1 rounded-xl border-2 border-primary-darker bg-white p-2">
            <div className="flex h-7 items-center gap-1.5 rounded-md bg-primary-darker px-2 text-sm font-semibold text-white"><Pin className="h-3.5 w-3.5" aria-hidden="true" />System instructions (pinned)</div>
            <AnimatePresence initial={false} mode="popLayout">
              {blocks.map((b) => {
                const s = squish.includes(b.id)
                return (
                  <motion.div key={b.id} layout={!reduce} initial={reduce ? false : { opacity: 0, x: 30 }} animate={{ opacity: s ? 0.55 : 1, x: 0, scaleY: s ? 0.6 : 1 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.8 }} transition={{ duration: 0.45 }} className={`flex h-7 items-center rounded-md px-2 text-sm font-semibold ${s ? 'bg-primary-alt-light text-primary-darker' : STYLE[b.kind]}`}>
                    {s ? 'Squishing…' : b.label}
                  </motion.div>
                )
              })}
            </AnimatePresence>
            {Array.from({ length: Math.max(0, CAP - 1 - blocks.length) }, (_, i) => (
              <div key={`empty-${i}`} className="h-7 rounded-md border border-dashed border-base-lighter" aria-hidden="true" />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex flex-col gap-2">
            <button type="button" className="btn btn-primary px-3 py-1.5 text-sm disabled:opacity-50" onClick={send} disabled={busy}><Send className="h-4 w-4" aria-hidden="true" />Send a message</button>
            <button type="button" className="btn btn-secondary px-3 py-1.5 text-sm disabled:opacity-50" onClick={attach} disabled={busy}><Paperclip className="h-4 w-4" aria-hidden="true" />Attach a big file</button>
            <button type="button" className="btn btn-secondary px-3 py-1.5 text-sm" onClick={reset}><RotateCcw className="h-4 w-4" aria-hidden="true" />Start a new chat</button>
          </div>
          <div>
            <p className="flex justify-between text-sm font-bold text-primary-darker"><span>How full?</span><span>{pct}% full</span></p>
            <div className="mt-1 h-4 overflow-hidden rounded-full bg-base-lighter" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Context window fill level">
              <motion.div className={`h-full rounded-full ${meterColor}`} animate={{ width: `${pct}%` }} transition={{ duration: reduce ? 0 : 0.5 }} />
            </div>
          </div>
          <p className="rounded-lg bg-primary-lighter p-3 text-sm text-primary-darker" aria-live="polite">{status}</p>
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-base-darker">
            <li className="flex items-center gap-1"><span className="h-3 w-3 rounded-sm bg-primary" aria-hidden="true" />You</li>
            <li className="flex items-center gap-1"><span className="h-3 w-3 rounded-sm bg-gold" aria-hidden="true" />AI</li>
            <li className="flex items-center gap-1"><span className="h-3 w-3 rounded-sm bg-base-light" aria-hidden="true" />File</li>
            <li className="flex items-center gap-1"><span className="h-3 w-3 rounded-sm border border-primary-alt-dark bg-primary-alt-lightest" aria-hidden="true" />Summary</li>
          </ul>
        </div>
      </div>

      <div className="rounded-xl border-2 border-dashed border-base-light bg-base-lightest p-3">
        <p className="flex items-center gap-1.5 text-sm font-bold text-base-darker"><EyeOff className="h-4 w-4" aria-hidden="true" />Forgotten <span className="font-normal">— The AI can no longer see these</span></p>
        <div className="mt-2 flex min-h-8 flex-wrap gap-1.5">
          {forgotten.length === 0 && <span className="text-sm text-base-dark">Nothing forgotten yet.</span>}
          <AnimatePresence>
            {forgotten.slice(-10).map((b) => (
              <motion.span key={b.id} initial={reduce ? false : { opacity: 0, y: -24 }} animate={{ opacity: 0.85, y: 0 }} className={`rounded-md px-2 py-0.5 text-sm line-through ${STYLE[b.kind]}`}>{b.label}</motion.span>
            ))}
          </AnimatePresence>
          {forgotten.length > 10 && <span className="text-sm text-base-dark">+{forgotten.length - 10} more</span>}
        </div>
      </div>
    </div>
  )
}
