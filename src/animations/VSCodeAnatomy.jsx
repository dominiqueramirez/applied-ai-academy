import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useInView } from 'framer-motion'
import { Files, Search, GitBranch, Puzzle, FolderOpen, FileCode, FileSpreadsheet, FileText, Bot, Play, Square, Info } from 'lucide-react'

const REGIONS = {
  title: { name: 'Title bar', text: 'Shows which project folder is open. Here it is my-dashboard.' },
  activity: { name: 'Activity bar', text: 'Shortcuts down the side: your files, search, Git save points, and extensions.' },
  explorer: { name: 'Explorer', text: "Your project folder. The AI can only see what's in this folder." },
  editor: { name: 'Editor', text: 'Where files open so you can read them. The AI usually writes the code for you.' },
  chat: { name: 'Chat panel', text: 'Where you talk to the AI. Pick Ask, Plan, or Agent mode and the model here.' },
  terminal: { name: 'Terminal', text: 'Text commands. The AI runs these for you, and asks permission first.' },
  copilot: { name: 'Copilot status icon', text: 'Hover here to confirm GitHub Copilot is connected and see your credits.' },
}
const ORDER = Object.keys(REGIONS)
const T = 'text-primary-light', A = 'text-primary-alt-light', S = 'text-gold-light', P = 'text-base-lighter'
const CODE = [
  [['<header ', T], ['class=', A], ['"banner"', S], ['>', T]],
  [['  <h1>', T], ['My Dashboard', P], ['</h1>', T]],
  [['</header>', T]],
  [['<main ', T], ['id=', A], ['"charts"', S], ['>', T]],
  [['  <canvas ', T], ['id=', A], ['"chart"', S], ['></canvas>', T]],
  [['</main>', T]],
]

function Region({ id, active, onShow, className = '', children }) {
  return (
    <button type="button" aria-label={REGIONS[id].name} aria-pressed={active === id} onMouseEnter={() => onShow(id)} onFocus={() => onShow(id)} onClick={() => onShow(id)}
      className={`relative min-w-0 text-left transition-shadow ${active === id ? 'z-10 ring-4 ring-inset ring-gold' : 'hover:ring-2 hover:ring-inset hover:ring-gold-light'} ${className}`}>
      {children}
    </button>
  )
}

export default function VSCodeAnatomy() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [active, setActive] = useState(null)
  const [touring, setTouring] = useState(false)

  useEffect(() => {
    if (!touring || !inView) return
    const t = setTimeout(() => {
      const i = ORDER.indexOf(active)
      if (i >= ORDER.length - 1) setTouring(false)
      else setActive(ORDER[i + 1])
    }, 2800)
    return () => clearTimeout(t)
  }, [touring, inView, active])

  const show = (id) => { setTouring(false); setActive(id) }
  const tour = () => { if (touring) { setTouring(false); return } setActive(ORDER[0]); setTouring(true) }

  const info = active && REGIONS[active]

  return (
    <div ref={ref} className="space-y-3">
      <p className="sr-only">A simplified VS Code window with seven areas: title bar, activity bar, Explorer, editor, chat panel, terminal, and the Copilot status icon. Select any area to read what it does, or press Tour to step through them.</p>

      <div className="overflow-hidden rounded-lg border-2 border-base-darker bg-ink text-sm text-base-lighter shadow-lg">
        <Region active={active} onShow={show} id="title" className="flex w-full items-center gap-2 border-b border-base-darker bg-base-darker px-3 py-1.5">
          <span className="flex gap-1.5" aria-hidden="true"><span className="h-3 w-3 rounded-full bg-secondary" /><span className="h-3 w-3 rounded-full bg-gold" /><span className="h-3 w-3 rounded-full bg-success" /></span>
          <span className="flex-1 truncate text-center">my-dashboard — Visual Studio Code</span>
        </Region>

        <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] sm:grid-cols-[2.75rem_8.5rem_minmax(0,1fr)_11.5rem]">
          <Region active={active} onShow={show} id="activity" className="col-start-1 row-span-4 row-start-1 flex flex-col items-center justify-start gap-4 border-r border-base-darker py-3 text-base-light sm:row-span-2">
            <Files className="h-5 w-5 text-white" aria-hidden="true" /><Search className="h-5 w-5" aria-hidden="true" /><GitBranch className="h-5 w-5" aria-hidden="true" /><Puzzle className="h-5 w-5" aria-hidden="true" />
          </Region>
          <Region active={active} onShow={show} id="explorer" className="col-start-2 row-start-1 flex flex-col bg-base-darker p-2 sm:row-span-2">
            <span className="mb-1 block font-bold tracking-wide">EXPLORER</span>
            <span className="flex items-center gap-1"><FolderOpen className="h-4 w-4 text-gold" aria-hidden="true" />my-dashboard</span>
            {[['index.html', FileCode, 'text-secondary-lightest'], ['data.csv', FileSpreadsheet, 'text-success-lighter'], ['README.md', FileText, 'text-primary-alt-light']].map(([f, Icon, c]) => (
              <span key={f} className="flex items-center gap-1 pl-4"><Icon className={`h-4 w-4 ${c}`} aria-hidden="true" />{f}</span>
            ))}
          </Region>
          <Region active={active} onShow={show} id="editor" className="col-start-2 row-start-2 flex flex-col sm:col-start-3 sm:row-start-1">
            <span className="block w-max border-t-2 border-primary-alt bg-base-darker px-3 py-1">index.html</span>
            <span className="block overflow-hidden p-2 font-mono">
              {CODE.map((line, i) => (
                <span key={i} className="flex whitespace-pre"><span className="w-6 shrink-0 text-base-light" aria-hidden="true">{i + 1}</span>{line.map(([t, c], j) => <span key={j} className={c}>{t}</span>)}</span>
              ))}
            </span>
          </Region>
          <Region active={active} onShow={show} id="chat" className="col-start-2 row-start-3 flex flex-col justify-start gap-2 border-t border-ink bg-base-darker p-2 sm:col-start-4 sm:row-span-2 sm:row-start-1 sm:border-t-0">
            <span className="block font-bold tracking-wide">CHAT</span>
            <span className="self-end rounded-lg rounded-br-none bg-primary px-2 py-1 text-white">Make the header VA blue</span>
            <span className="flex gap-1.5 rounded-lg rounded-bl-none bg-ink px-2 py-1"><Bot className="mt-0.5 h-4 w-4 shrink-0 text-primary-alt-light" aria-hidden="true" />Done! I changed the header in index.html to VA blue.</span>
            <span className="mt-auto flex flex-wrap gap-1"><span className="rounded bg-ink px-1.5">Agent ▾</span><span className="rounded bg-ink px-1.5">Model ▾</span></span>
          </Region>
          <Region active={active} onShow={show} id="terminal" className="col-start-2 row-start-4 flex flex-col border-t border-base-darker p-2 font-mono sm:col-start-3 sm:row-start-2">
            <span className="mb-1 block font-sans font-bold tracking-wide">TERMINAL</span>
            <span className="block"><span className="text-primary-alt-light">$</span> npm run dev</span>
            <span className="block text-success-lighter">Ready: preview at localhost:5173</span>
          </Region>
        </div>

        <div className="flex items-center justify-between gap-2 bg-primary px-2 text-white">
          <span className="flex items-center gap-1 py-0.5"><GitBranch className="h-4 w-4" aria-hidden="true" />main</span>
          <Region active={active} onShow={show} id="copilot" className="flex items-center gap-1 rounded px-1.5 py-0.5"><Bot className="h-4 w-4" aria-hidden="true" />Copilot</Region>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="min-h-[5.5rem] flex-1 rounded-lg border border-primary-lighter bg-white p-3" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={active || 'none'} initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              {info ? (
                <>
                  <p className="font-bold text-primary-darker">{info.name}{touring && <span className="ml-2 text-sm font-normal text-base-dark">({ORDER.indexOf(active) + 1} of {ORDER.length})</span>}</p>
                  <p className="text-sm text-ink">{info.text}</p>
                </>
              ) : (
                <p className="flex items-center gap-2 text-sm text-base-darker"><Info className="h-4 w-4 shrink-0" aria-hidden="true" />Hover over, tap, or tab to any part of the window to learn what it does.</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <button type="button" className="btn btn-primary px-3 py-1.5 text-sm" onClick={tour} aria-label={touring ? 'Stop the guided tour' : 'Start a guided tour of each area'}>
          {touring ? <Square className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}{touring ? 'Stop tour' : 'Tour'}
        </button>
      </div>
    </div>
  )
}
