import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Bot, Megaphone, ChartLine, Mail, Folder, CalendarDays, Box, Plug, Unplug, Sparkles } from 'lucide-react'

const APPS = [
  { id: 'social', name: 'Social media', icon: Megaphone, can: ["Pull last month's analytics", 'Search captions of past posts'] },
  { id: 'analytics', name: 'Google Analytics', icon: ChartLine, can: ['Report top pages'] },
  { id: 'outlook', name: 'Outlook', icon: Mail, can: ['Find emails about a project'] },
  { id: 'files', name: 'Files', icon: Folder, can: ['Read and save files'] },
  { id: 'calendar', name: 'Calendar', icon: CalendarDays, can: ['Check your schedule'] },
  { id: 'blender', name: 'Blender 3D', icon: Box, can: ['Build a 3D scene'] },
]
const SPOTS = [[17.5, 16.7], [17.5, 50], [17.5, 83.3], [82.5, 16.7], [82.5, 50], [82.5, 83.3]]

export default function McpHub() {
  const reduce = useReducedMotion()
  const box = useRef(null)
  const [size, setSize] = useState({ w: 640, h: 340 })
  const [on, setOn] = useState([])
  const [status, setStatus] = useState('')

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const toggle = (app) => {
    const plugged = on.includes(app.id)
    setOn(plugged ? on.filter((x) => x !== app.id) : [...on, app.id])
    setStatus(plugged ? `Unplugged ${app.name}.` : `Plugged in ${app.name}. The AI can now: ${app.can.join(', ')}.`)
  }
  const all = (yes) => { setOn(yes ? APPS.map((a) => a.id) : []); setStatus(yes ? 'All apps plugged in.' : 'All apps unplugged.') }

  const cx = size.w / 2, cy = size.h / 2
  const ringR = Math.min(56, size.w * 0.13)
  const pts = SPOTS.map(([x, y]) => [(x / 100) * size.w, (y / 100) * size.h])
  const cable = ([x, y]) => `M ${x} ${y} C ${x + (cx - x) * 0.6} ${y}, ${cx - (cx - x) * 0.4} ${cy}, ${cx} ${cy}`
  const abilities = APPS.filter((a) => on.includes(a.id)).flatMap((a) => a.can.map((c) => ({ key: a.id + c, text: c, app: a })))

  return (
    <div className="space-y-4">
      <p className="sr-only">An AI sits in the middle with a ring of plug ports. Around it are six apps: social media, Google Analytics, Outlook, files, calendar, and Blender 3D. Plugging an app in draws a cable to the AI and adds that app's abilities to a list of things the AI can now do.</p>
      <p aria-live="polite" className="sr-only">{status}</p>
      <div ref={box} className="relative h-[420px] sm:h-[330px]">
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox={`0 0 ${size.w} ${size.h}`}>
          {pts.map((p, i) => {
            const plugged = on.includes(APPS[i].id)
            const a = Math.atan2(p[1] - cy, p[0] - cx)
            return (
              <g key={APPS[i].id}>
                {!plugged && <path d={cable(p)} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 6" className="text-base-lighter" />}
                {plugged && <motion.path d={cable(p)} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="text-primary" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />}
                {plugged && !reduce && <motion.path d={cable(p)} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="3 12" className="text-primary-alt" initial={{ strokeDashoffset: 0 }} animate={{ strokeDashoffset: -30 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear', delay: 0.6 }} />}
                <rect x={-6} y={-3.5} width="12" height="7" rx="3.5" transform={`translate(${cx + ringR * Math.cos(a)} ${cy + ringR * Math.sin(a)}) rotate(${(a * 180) / Math.PI})`}
                  className={plugged ? 'fill-primary-alt' : 'fill-base-light'} stroke="white" strokeWidth="1.5" />
              </g>
            )
          })}
          <circle cx={cx} cy={cy} r={ringR} fill="none" stroke="currentColor" strokeWidth="2" className="text-primary-light" />
        </svg>
        <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-primary-darker text-white shadow-md sm:h-20 sm:w-20">
          <Bot className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" /><span className="text-sm font-bold text-gold">AI</span>
        </div>
        {APPS.map((app, i) => {
          const Icon = app.icon
          const plugged = on.includes(app.id)
          return (
            <button key={app.id} type="button" onClick={() => toggle(app)} aria-pressed={plugged} aria-label={`${plugged ? 'Unplug' : 'Plug in'} ${app.name}`}
              style={{ left: `${SPOTS[i][0]}%`, top: `${SPOTS[i][1]}%` }}
              className={`absolute flex w-[35%] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-xl border-2 p-2 text-center text-sm shadow-sm transition-colors sm:w-[27%] ${plugged ? 'border-primary bg-primary-lighter' : 'border-base-lighter bg-white hover:border-primary'}`}>
              <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
              <span className="font-bold leading-tight text-primary-darker">{app.name}</span>
              <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold ${plugged ? 'bg-primary-darker text-white' : 'bg-base-lightest text-primary-darker'}`}>
                {plugged ? <Unplug className="h-3.5 w-3.5" aria-hidden="true" /> : <Plug className="h-3.5 w-3.5" aria-hidden="true" />}{plugged ? 'Unplug' : 'Plug in'}
              </span>
            </button>
          )
        })}
      </div>
      <div className="rounded-xl border border-base-lighter bg-white p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 font-bold text-primary-darker"><Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />AI can now…</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => all(true)} className="btn btn-primary px-3 py-1.5 text-sm">Plug in all</button>
            <button type="button" onClick={() => all(false)} className="btn btn-secondary px-3 py-1.5 text-sm">Unplug all</button>
          </div>
        </div>
        {!abilities.length && <p className="text-sm text-base-dark">Nothing extra yet. Plug in an app to give the AI new abilities.</p>}
        <ul className="grid gap-1.5 sm:grid-cols-2">
          <AnimatePresence initial={false}>
            {abilities.map(({ key, text, app }) => {
              const Icon = app.icon
              return (
                <motion.li key={key} layout={!reduce} initial={reduce ? false : { opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, x: 10 }}
                  className="flex items-center gap-2 rounded-lg bg-primary-alt-lightest px-3 py-1.5 text-sm text-ink">
                  <Icon className="h-4 w-4 shrink-0 text-primary-alt-darkest" aria-hidden="true" />{text}
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ul>
      </div>
      <p className="text-sm font-bold text-primary-darker">MCP is like USB-C for AI: one standard plug that works with many tools.</p>
    </div>
  )
}
