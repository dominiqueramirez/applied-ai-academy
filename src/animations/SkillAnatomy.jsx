import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { FileText, Info, Terminal } from 'lucide-react'

const PARTS = {
  name: { n: 1, title: 'Name', text: 'What you type after / to run it. Use lowercase words joined by dashes.' },
  description: { n: 2, title: 'Description', text: 'How the AI knows when to use it. Include trigger words people will actually say, like "summarize a meeting".' },
  steps: { n: 3, title: 'Steps', text: 'The recipe the AI follows every time, in the same order.' },
  rules: { n: 4, title: 'Rules', text: 'Guardrails: things the AI must always or never do.' },
  example: { n: 5, title: 'Example output', text: 'Shows the AI exactly what good looks like, so results come out the same way each time.' },
}
const FILE = [
  { line: '---', note: 'Frontmatter starts' },
  { part: 'name', lines: ['name: meeting-analyzer'] },
  { part: 'description', lines: ['description: Analyze a meeting transcript (.vtt) and pull out decisions, action items, and a follow-up email. Use when asked to summarize a meeting, list action items, or "analyze this meeting".'] },
  { line: '---', note: 'Frontmatter ends' },
  { line: '# Meeting Analyzer' },
  { part: 'steps', lines: ['## Steps', '1. Read the transcript from start to finish.', '2. List the decisions that were made.', '3. List action items with owners and due dates.', '4. Draft a short follow-up email.', '5. Save everything as a .md file.'] },
  { part: 'rules', lines: ['## Rules', '- Never invent owners or dates.', '- Mark anything unclear in red.'] },
  { part: 'example', lines: ['## Example output', 'Decisions: Launch the survey on May 1.', 'Action items: Sam - send the draft by Friday.', 'Email: "Thanks, all! Here is what we decided..."'] },
]

export default function SkillAnatomy() {
  const reduce = useReducedMotion()
  const [sel, setSel] = useState('name')
  const info = PARTS[sel]
  const fade = reduce ? { initial: false } : { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 }, transition: { duration: 0.2 } }
  const panel = (
    <AnimatePresence mode="wait">
      <motion.div key={sel} {...fade} className="rounded-xl border-2 border-gold bg-gold-lightest p-4">
        <p className="flex items-center gap-2 font-bold text-primary-darker">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-darker text-sm text-gold">{info.n}</span>{info.title}
        </p>
        <p className="mt-2 text-sm text-ink">{info.text}</p>
      </motion.div>
    </AnimatePresence>
  )

  return (
    <div className="space-y-4">
      <p className="sr-only">A sample SKILL.md file for a meeting analyzer skill. It has a name, a description with trigger words, numbered steps, rules, and an example output. Select each numbered part to learn what it does.</p>
      <p aria-live="polite" className="sr-only">{info.title}: {info.text}</p>
      <div className="grid gap-4 sm:grid-cols-[1fr_220px] sm:items-start">
        <div className="overflow-hidden rounded-xl border border-base-lighter bg-white">
          <p className="flex items-center gap-2 border-b border-base-lighter bg-base-lightest px-3 py-2 font-mono text-sm font-bold text-primary-darker">
            <FileText className="h-4 w-4" aria-hidden="true" />SKILL.md
          </p>
          <div className="space-y-1 p-2 font-mono text-sm leading-relaxed text-ink sm:p-3">
            {FILE.map((b, i) => {
              if (!b.part) return (
                <p key={i} className={`px-2 ${b.line.startsWith('#') ? 'font-bold text-primary-darker' : 'text-base-dark'}`}>
                  {b.line}{b.note && <span className="ml-2 font-sans text-base-medium">({b.note})</span>}
                </p>
              )
              const p = PARTS[b.part]
              const on = sel === b.part
              return (
                <div key={i}>
                  <button type="button" onClick={() => setSel(b.part)} aria-pressed={on} aria-label={`Part ${p.n}: ${p.title}. ${b.lines.join(' ')}`}
                    className={`relative block w-full rounded-lg border-2 py-1 pl-2 pr-9 text-left transition-colors ${on ? 'border-gold bg-gold-lightest' : 'border-dashed border-primary-light bg-primary-lighter/40 hover:border-primary hover:bg-primary-lighter'}`}>
                    {b.lines.map((l, j) => (
                      <span key={j} className={`block break-words ${l.startsWith('#') ? 'font-bold text-primary-darker' : ''}`}>
                        {l.includes(': ') && j === 0 && !l.startsWith('#') && i < 3 ? <><span className="text-primary">{l.split(': ')[0]}:</span> {l.slice(l.indexOf(': ') + 2)}</> : l}
                      </span>
                    ))}
                    <motion.span aria-hidden="true" animate={on && !reduce ? { scale: [1, 1.15, 1] } : { scale: 1 }} transition={{ duration: 0.4 }}
                      className={`absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full font-sans text-sm font-bold ${on ? 'bg-primary-darker text-gold' : 'bg-primary text-white'}`}>{p.n}</motion.span>
                  </button>
                  {on && <div className="mt-1 font-sans sm:hidden">{panel}</div>}
                </div>
              )
            })}
          </div>
        </div>
        <div className="hidden space-y-3 sm:sticky sm:top-4 sm:block">
          <p className="flex items-center gap-1.5 text-sm text-base-dark"><Info className="h-4 w-4" aria-hidden="true" />Tap a numbered part</p>
          {panel}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 rounded-xl bg-primary-darker px-4 py-3 text-sm text-white">
        <Terminal className="h-4 w-4 text-gold" aria-hidden="true" />
        <span className="font-bold text-gold">How to use it:</span>
        <span>Type <code className="bg-white/15 text-white">/meeting-analyzer</code> or just say &ldquo;analyze this meeting.&rdquo;</span>
      </div>
    </div>
  )
}
