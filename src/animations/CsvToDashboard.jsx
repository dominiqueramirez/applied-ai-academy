import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useInView, animate } from 'framer-motion'
import { Table, FileText, ChartColumn, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react'

const HEAD = ['Week', 'Posts', 'Views', 'Engagements']
const ROWS = [['Week 1', 12, 3400, 210], ['Week 2', 15, 4100, 260], ['Week 3', 9, 2900, 180], ['Week 4', 18, 5200, 340], ['Week 5', 14, 4600, 295], ['Week 6', 20, 6100, 410]]
const STEPS = [
  { label: 'Spreadsheet', icon: Table, caption: 'Your numbers in a spreadsheet: each row is a week, each column is something you count.' },
  { label: 'CSV text', icon: FileText, caption: 'A CSV is just text: commas separate the columns.' },
  { label: 'Dashboard', icon: ChartColumn, caption: 'The AI reads the CSV and builds a dashboard: totals, a bar chart, and a trend line.' },
]
const total = (c) => ROWS.reduce((s, r) => s + r[c], 0)
const fmt = (n) => n.toLocaleString('en-US')

function CountUp({ to, reduce }) {
  const [n, setN] = useState(reduce ? to : 0)
  useEffect(() => {
    if (reduce) return
    const c = animate(0, to, { duration: 1.2, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [to, reduce])
  return fmt(n)
}

function Sheet({ reduce }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-base-lighter bg-white">
      <table className="w-full min-w-[280px] text-sm">
        <thead className="bg-primary-lighter text-primary-darker">
          <tr>{HEAD.map((h, j) => <th key={h} scope="col" className={`px-2 py-1.5 font-bold ${j ? 'text-right' : 'text-left'}`}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {ROWS.map((r, i) => (
            <motion.tr key={r[0]} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12 }} className="border-t border-base-lighter even:bg-base-lightest">
              {r.map((c, j) => <td key={j} className={`px-2 py-1.5 ${j ? 'text-right tabular-nums' : ''}`}>{j ? fmt(c) : c}</td>)}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Csv({ reduce }) {
  return (
    <div className="space-y-2">
      <pre className="overflow-x-auto rounded-lg bg-primary-darker p-3 font-mono text-sm leading-7 text-white">
        {[HEAD, ...ROWS].map((r, i) => (
          <motion.div key={i} initial={reduce ? false : { opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.18 }}>
            {r.map((c, j) => <span key={j}>{j > 0 && <span className="rounded bg-gold px-0.5 font-bold text-ink">,</span>}{c}</span>)}
          </motion.div>
        ))}
      </pre>
      <p className="flex items-center gap-2 text-sm text-base-darker"><span className="rounded bg-gold px-1.5 font-mono font-bold text-ink">,</span>A CSV is just text: commas separate the columns.</p>
    </div>
  )
}

function Dashboard({ reduce }) {
  const max = Math.max(...ROWS.map((r) => r[2]))
  const eng = ROWS.map((r) => r[3])
  const lo = Math.min(...eng), hi = Math.max(...eng)
  const line = eng.map((v, i) => `${i ? 'L' : 'M'} ${10 + i * 28} ${50 - ((v - lo) / (hi - lo)) * 40}`).join(' ')
  const kpis = [['Total posts', total(1)], ['Total views', total(2)], ['Total engagements', total(3)]]
  return (
    <div className="space-y-3">
      <div className="grid gap-2 min-[420px]:grid-cols-3">
        {kpis.map(([label, v]) => (
          <div key={label} className="flex items-baseline justify-between gap-2 rounded-lg border border-base-lighter bg-white px-3 py-2 min-[420px]:block">
            <p className="text-sm text-base-dark">{label}</p>
            <p className="text-2xl font-bold tabular-nums text-primary-darker"><CountUp to={v} reduce={reduce} /></p>
          </div>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-[3fr_2fr]">
        <figure className="rounded-lg border border-base-lighter bg-white p-3">
          <figcaption className="text-sm font-bold text-primary-darker">Views per week</figcaption>
          <svg viewBox="0 0 240 132" className="mt-1 max-h-44 w-full" role="img" aria-label={`Bar chart of views per week: ${ROWS.map((r) => `${r[0]} ${fmt(r[2])}`).join(', ')}`}>
            <line x1="8" x2="232" y1="110" y2="110" stroke="currentColor" className="text-base-light" />
            {ROWS.map((r, i) => {
              const h = (r[2] / max) * 100
              return (
                <g key={r[0]}>
                  <motion.rect x={16 + i * 37} width="24" rx="3" className="fill-primary" initial={reduce ? false : { height: 0, y: 110 }} animate={{ height: h, y: 110 - h }} transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }} />
                  <text x={28 + i * 37} y="127" textAnchor="middle" className="fill-base-darker text-[12px]">W{i + 1}</text>
                </g>
              )
            })}
          </svg>
        </figure>
        <figure className="rounded-lg border border-base-lighter bg-white p-3">
          <figcaption className="text-sm font-bold text-primary-darker">Engagements trend</figcaption>
          <svg viewBox="0 0 160 60" className="mt-2 max-h-32 w-full" role="img" aria-label={`Line chart of engagements rising from ${eng[0]} to ${eng.at(-1)}`}>
            <motion.path d={line} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-primary-alt-darkest" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.4 }} />
            <circle cx={10 + 5 * 28} cy={10} r="4" className="fill-gold" />
          </svg>
          <p className="text-sm text-base-dark">Up from {eng[0]} to {eng.at(-1)} a week</p>
        </figure>
      </div>
    </div>
  )
}

export default function CsvToDashboard() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [phase, setPhase] = useState(reduce ? 2 : 0)
  const [auto, setAuto] = useState(!reduce)
  const running = auto && phase < 2

  useEffect(() => {
    if (!running || !inView) return
    const t = setTimeout(() => setPhase(phase + 1), 4500)
    return () => clearTimeout(t)
  }, [running, inView, phase])

  const go = (p) => { setAuto(false); setPhase(Math.max(0, Math.min(2, p))) }
  const toggle = () => { if (running) setAuto(false); else { if (phase >= 2) setPhase(0); setAuto(true) } }
  const View = [Sheet, Csv, Dashboard][phase]

  return (
    <div ref={ref} className="space-y-4">
      <p className="sr-only">Three steps: a small spreadsheet of weekly social media numbers, the same data as plain CSV text with commas separating the columns, and a dashboard with three totals, a bar chart of views, and a rising trend line of engagements. All numbers are made up.</p>
      <ol className="relative grid grid-cols-3" aria-label="Steps">
        <span aria-hidden="true" className="absolute left-[16.7%] right-[16.7%] top-[18px] h-0.5 bg-base-lighter" />
        <motion.span aria-hidden="true" className="absolute left-[16.7%] top-[18px] h-0.5 bg-primary" animate={{ width: `${phase * 33.3}%` }} transition={{ duration: reduce ? 0 : 0.4 }} />
        {STEPS.map((s, i) => {
          const Icon = s.icon
          return (
            <li key={s.label} className="relative flex justify-center">
              <button type="button" onClick={() => go(i)} aria-current={i === phase ? 'step' : undefined} aria-label={`Step ${i + 1}: ${s.label}`} className="group flex flex-col items-center gap-1 rounded-lg px-1 text-sm font-bold">
                <span className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-colors ${i === phase ? 'border-primary bg-primary text-white' : i < phase ? 'border-primary bg-primary-lighter text-primary-darker' : 'border-base-lighter bg-white text-base-dark group-hover:border-primary'}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className={`text-center leading-tight ${i === phase ? 'text-primary-darker' : 'text-base-dark'}`}>{i + 1}. {s.label}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <div className="min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div key={phase} initial={reduce ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }}>
            <View reduce={reduce} />
          </motion.div>
        </AnimatePresence>
      </div>
      <p aria-live="polite" className="text-sm font-bold text-primary-darker">{STEPS[phase].caption}</p>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-base-dark">Sample data: made-up numbers.</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(phase - 1)} disabled={phase === 0} className="btn btn-secondary px-3 py-1.5 text-sm disabled:opacity-40"><ChevronLeft className="h-4 w-4" aria-hidden="true" />Back</button>
          <button type="button" onClick={toggle} className="btn btn-secondary px-3 py-1.5 text-sm">
            {running ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{running ? 'Pause' : 'Play'}
          </button>
          <button type="button" onClick={() => go(phase + 1)} disabled={phase === 2} className="btn btn-primary px-3 py-1.5 text-sm disabled:opacity-40">Next<ChevronRight className="h-4 w-4" aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  )
}
