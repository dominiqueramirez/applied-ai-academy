import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Mail, PenLine, BookOpen, Globe, Code2, Palette, ShieldAlert, ArrowRight } from 'lucide-react'

const CHOICES = [
  { q: 'Find something in my email, chats, or files', Icon: Mail, tool: 'Microsoft 365 Copilot', why: 'It works inside your Microsoft 365 account, so it can search your Outlook, Teams chats, and OneDrive files.' },
  { q: 'Write, brainstorm, or analyze a document', Icon: PenLine, tool: 'Claude or ChatGPT', note: "(your organization's approved version)", why: 'Great all-around thinking partners. Paste or upload your text and talk it through.' },
  { q: 'Get answers only from documents I provide', Icon: BookOpen, tool: 'NotebookLM', why: 'It answers only from the sources you upload and points to where each answer came from.' },
  { q: 'Search the web with sources', Icon: Globe, tool: 'Perplexity', why: 'It searches the internet and links each answer to its sources so you can check them.' },
  { q: 'Build an app, automate files, or control a browser', Icon: Code2, tool: 'GitHub Copilot in VS Code', note: '(or Claude Desktop)', why: 'These agents can create files, run commands, and click through websites for you, asking your permission first.' },
  { q: 'Make an image or design', Icon: Palette, tool: 'Claude Design / ChatGPT / Gemini images', why: 'Describe what you want in words and they create images, layouts, or mockups you can refine.' },
]

export default function ToolPicker() {
  const reduce = useReducedMotion()
  const [pick, setPick] = useState(null)
  const c = pick === null ? null : CHOICES[pick]

  return (
    <div className="space-y-4">
      <p className="sr-only">Choose what you want to do from six options. A result card then suggests a matching AI tool, explains why in one line, and reminds you to check which tools are approved for your data.</p>
      <fieldset>
        <legend className="mb-2 font-bold text-primary-darker">What do you want to do?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {CHOICES.map((x, i) => (
            <button key={x.q} type="button" aria-pressed={pick === i} onClick={() => setPick(i)} className={`flex items-center gap-2 rounded-lg border-2 p-3 text-left text-sm font-semibold transition-colors ${pick === i ? 'border-primary bg-primary text-white' : 'border-base-lighter bg-white text-ink hover:border-primary hover:bg-primary-lighter'}`}>
              <x.Icon className="h-5 w-5 shrink-0" aria-hidden="true" />{x.q}
            </button>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite">
        <AnimatePresence mode="wait">
          {c ? (
            <motion.div key={pick} initial={reduce ? false : { opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="overflow-hidden rounded-xl border-2 border-primary bg-white shadow-md">
              <div className="flex items-center gap-3 bg-primary-darker p-4 text-white">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold text-primary-darker" aria-hidden="true"><c.Icon className="h-6 w-6" /></span>
                <div>
                  <p className="text-sm text-primary-lighter">Try this tool</p>
                  <p className="text-lg font-bold leading-tight">{c.tool} {c.note && <span className="text-sm font-normal text-primary-lighter">{c.note}</span>}</p>
                </div>
              </div>
              <p className="flex gap-2 p-4 text-sm text-ink"><ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" /><span><strong>Why:</strong> {c.why}</span></p>
              <p className="flex gap-2 border-t border-gold bg-gold-lightest px-4 py-3 text-sm text-ink">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                Always check which tools are approved for the data you&apos;re using (never put PII/PHI in tools not approved for it).
              </p>
            </motion.div>
          ) : (
            <motion.p key="none" initial={false} exit={{ opacity: 0 }} className="rounded-xl border-2 border-dashed border-base-light p-4 text-center text-sm text-base-dark">Pick an option above to get a suggestion.</motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
