import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { Bot, User } from 'lucide-react'

const convo = [
  { q: 'What even is a "token"?', a: 'A small chunk of text, about ¾ of a word. AI reads and writes in tokens, and usage limits are counted in them.' },
  { q: 'Can AI build me a dashboard from my spreadsheet?', a: 'Yes! Save it as a CSV, describe what you want to see, and an AI agent can build a working dashboard. No coding required.' },
  { q: 'Is it OK to paste Veteran information into a chatbot?', a: 'Only into tools approved for that kind of data. When in doubt, leave it out and check current VA guidance.' },
  { q: 'Do I need to know how to code?', a: 'Nope. You describe what you want in plain English. The AI handles the technical parts and explains as it goes.' },
]

export default function HeroChat() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-40px' })
  const [i, setI] = useState(0)
  const [typed, setTyped] = useState('')
  const [phase, setPhase] = useState('q')
  const item = convo[i]

  useEffect(() => {
    if (reduce) { setTyped(item.a); setPhase('done'); return }
    if (!inView) return
    let t
    if (phase === 'q') t = setTimeout(() => setPhase('thinking'), 900)
    else if (phase === 'thinking') t = setTimeout(() => { setTyped(''); setPhase('typing') }, 1000)
    else if (phase === 'typing') {
      if (typed.length < item.a.length) t = setTimeout(() => setTyped(item.a.slice(0, typed.length + 2)), 22)
      else t = setTimeout(() => setPhase('done'), 2600)
    } else if (phase === 'done') t = setTimeout(() => { setI((n) => (n + 1) % convo.length); setTyped(''); setPhase('q') }, 400)
    return () => clearTimeout(t)
  }, [phase, typed, inView, reduce, item.a])

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary-alt/30 to-gold/20 blur-2xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl">
        <div className="flex items-center gap-2 border-b border-base-lighter bg-base-lightest px-4 py-2.5">
          <span className="h-3 w-3 rounded-full bg-secondary" /><span className="h-3 w-3 rounded-full bg-gold" /><span className="h-3 w-3 rounded-full bg-success" />
          <span className="ml-2 text-xs font-semibold text-base-dark">Ask an AI anything</span>
        </div>
        <div className="min-h-[17rem] space-y-4 p-5" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
              <div className="flex justify-end gap-2">
                <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-[0.95rem] text-white">{item.q}</p>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-lighter text-primary"><User className="h-4 w-4" aria-hidden="true" /></span>
              </div>
              {phase !== 'q' && (
                <div className="flex gap-2">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-darker text-gold"><Bot className="h-4 w-4" aria-hidden="true" /></span>
                  <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-base-lightest px-4 py-2.5 text-[0.95rem] text-ink">
                    {phase === 'thinking' ? (
                      <span className="flex gap-1 py-1.5" role="status" aria-label="AI is thinking">
                        {[0, 1, 2].map((d) => (
                          <motion.span key={d} className="h-2 w-2 rounded-full bg-base-medium" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: d * 0.2 }} />
                        ))}
                      </span>
                    ) : (
                      <span>{typed}{phase === 'typing' && <span className="caret ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-primary" />}</span>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex gap-1 border-t border-base-lighter px-4 py-1.5">
          {convo.map((_, n) => (
            <button key={n} type="button" onClick={() => { setI(n); setTyped(''); setPhase('q') }} aria-label={`Show question ${n + 1}`} aria-pressed={n === i} className="group grid h-6 min-w-6 place-items-center">
              <span className={`block h-2 rounded-full transition-all ${n === i ? 'w-6 bg-primary' : 'w-2 bg-base-lighter group-hover:bg-base-light'}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
