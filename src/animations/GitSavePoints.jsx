import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { GitCommitHorizontal, TriangleAlert, Undo2, CloudUpload, Cloud, Save, RotateCcw, FileText } from 'lucide-react'

const MSGS = ['Start project', 'Add chart', 'Change colors', 'Add filters']
const MAX = 6

function Preview({ commits, broken }) {
  const has = (m) => commits.some((c) => c.msg === m)
  return (
    <div className="rounded-xl border border-base-lighter bg-white p-3" aria-live="polite">
      <p className="mb-2 flex items-center gap-1.5 text-sm font-bold text-primary-darker"><FileText className="h-4 w-4" aria-hidden="true" />Your project right now</p>
      {broken ? (
        <p className="flex items-center gap-2 rounded-lg bg-secondary-lightest p-3 text-sm font-bold text-secondary-dark"><TriangleAlert className="h-5 w-5" aria-hidden="true" />Error: the page will not load.</p>
      ) : !commits.length ? (
        <p className="rounded-lg bg-base-lightest p-3 text-sm text-base-dark">Empty folder. Nothing saved yet.</p>
      ) : (
        <div className="overflow-hidden rounded-lg border border-base-lighter">
          <p className={`px-2 py-1 text-sm font-bold ${has('Change colors') ? 'bg-primary-darker text-white' : 'bg-base-lightest text-ink'}`}>My dashboard</p>
          {has('Add filters') && <p className="flex gap-1 px-2 pt-2 text-sm">{['Month', 'Team'].map((f) => <span key={f} className="rounded-full border border-primary px-2 text-primary">{f} ▾</span>)}</p>}
          {has('Add chart') ? (
            <div className="flex h-14 items-end gap-1.5 px-2 py-2" role="img" aria-label="A bar chart">
              {[45, 70, 55, 90].map((h, i) => <span key={i} style={{ height: `${h}%` }} className={`flex-1 rounded-t ${has('Change colors') ? 'bg-primary' : 'bg-base-light'}`} />)}
            </div>
          ) : <p className="px-2 py-3 text-sm text-base-dark">A blank page with a title.</p>}
        </div>
      )}
    </div>
  )
}

export default function GitSavePoints() {
  const reduce = useReducedMotion()
  const [commits, setCommits] = useState([])
  const [saves, setSaves] = useState(0)
  const [pushed, setPushed] = useState([])
  const [flying, setFlying] = useState([])
  const [status, setStatus] = useState('Click "Make a change & save" to create your first save point.')
  const nextId = useRef(1)
  const scroller = useRef(null)
  const headBroken = !!commits.at(-1)?.broken
  const unpushed = commits.filter((c) => !c.broken && !pushed.includes(c.id))
  const full = commits.length >= MAX

  useEffect(() => {
    const el = scroller.current
    if (el) el.scrollTo({ left: el.scrollWidth, behavior: reduce ? 'auto' : 'smooth' })
  }, [commits.length, reduce])

  const add = (c) => { const id = nextId.current; nextId.current += 1; setCommits((list) => [...list, { id, ...c }]) }
  const save = () => {
    const msg = MSGS[saves % MSGS.length]
    add({ msg }); setSaves(saves + 1)
    setStatus(`Saved a snapshot: "${msg}".`)
  }
  const breakIt = () => { add({ msg: 'Everything broke', broken: true }); setStatus('Oops! That change broke the project.') }
  const rollBack = () => {
    const good = commits.filter((c) => !c.broken)
    setCommits(good)
    setStatus(`Rolled back to "${good.at(-1).msg}". The broken save is undone.`)
  }
  const finishPush = (ids) => {
    setPushed((p) => [...p, ...ids]); setFlying([])
    setStatus(`Pushed ${ids.length} save point${ids.length > 1 ? 's' : ''} to GitHub. Now there is a copy online.`)
  }
  const push = () => { const ids = unpushed.map((c) => c.id); if (reduce) finishPush(ids); else setFlying(ids) }
  const reset = () => { setCommits([]); setSaves(0); setPushed([]); setFlying([]); setStatus('Started over with an empty project.') }

  return (
    <div className="space-y-4">
      <p className="sr-only">A timeline of save points, called commits. You can add save points, add a broken one, roll back to the last good one, and push your save points to GitHub as an online backup. A preview card shows what the project looks like at the current save point.</p>
      <div ref={scroller} className="overflow-x-auto pb-1">
        <div className="flex items-center gap-2 rounded-xl border-2 border-dashed border-primary-light bg-primary-alt-lightest px-3 py-2">
          <Cloud className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
          <span className="text-sm font-bold text-primary-darker">GitHub (online copy)</span>
          <span className="ml-auto flex gap-1" role="img" aria-label={`${pushed.length} save points backed up online`}>
            {pushed.map((id) => <motion.span key={id} initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} className="h-3 w-3 rounded-full bg-primary" />)}
          </span>
        </div>
        <ol className="flex min-h-[124px] pt-9" aria-label="Save points timeline">
          {!commits.length && <li className="text-sm text-base-dark">No save points yet.</li>}
          <AnimatePresence initial={false}>
            {commits.map((c, i) => {
              const isHead = i === commits.length - 1
              const fly = flying.indexOf(c.id)
              return (
                <motion.li key={c.id} layout={!reduce} initial={reduce ? false : { opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.5, y: 14, transition: { duration: 0.7 } }}
                  className="relative flex w-24 shrink-0 flex-col items-center text-center">
                  {i > 0 && <span aria-hidden="true" className="absolute right-1/2 top-[17px] h-0.5 w-full bg-primary-light" />}
                  {isHead && <motion.span layoutId="git-head" className="absolute -top-8 rounded-full bg-primary-darker px-2 py-0.5 text-sm font-bold text-gold">HEAD</motion.span>}
                  <span className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 ${c.broken ? 'border-secondary bg-secondary text-white' : pushed.includes(c.id) ? 'border-primary bg-primary-lighter text-primary-darker' : 'border-primary bg-white text-primary'}`}>
                    {c.broken ? <TriangleAlert className="h-5 w-5" aria-hidden="true" /> : <GitCommitHorizontal className="h-5 w-5" aria-hidden="true" />}
                    {fly >= 0 && <motion.span aria-hidden="true" className="absolute h-3 w-3 rounded-full bg-primary" animate={{ y: -84, opacity: [1, 1, 0] }} transition={{ duration: 0.8, delay: fly * 0.18 }}
                      onAnimationComplete={fly === flying.length - 1 ? () => finishPush(flying) : undefined} />}
                  </span>
                  <span className={`mt-1 text-sm leading-tight ${c.broken ? 'font-bold text-secondary-dark' : 'text-ink'}`}>{c.msg}</span>
                  {pushed.includes(c.id) && <span className="flex items-center gap-1 text-sm text-primary-alt-darkest"><Cloud className="h-3.5 w-3.5" aria-hidden="true" />online</span>}
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ol>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={save} disabled={headBroken || full || flying.length > 0} className="btn btn-primary px-3 py-1.5 text-sm disabled:opacity-40"><Save className="h-4 w-4" aria-hidden="true" />Make a change &amp; save (commit)</button>
        <button type="button" onClick={breakIt} disabled={!commits.length || headBroken || full} className="btn border-2 border-secondary bg-white px-3 py-1.5 text-sm text-secondary-dark hover:bg-secondary-lightest disabled:opacity-40"><TriangleAlert className="h-4 w-4" aria-hidden="true" />Oops! Break something</button>
        <button type="button" onClick={rollBack} disabled={!headBroken} className="btn btn-secondary px-3 py-1.5 text-sm disabled:opacity-40"><Undo2 className="h-4 w-4" aria-hidden="true" />Roll back</button>
        <button type="button" onClick={push} disabled={headBroken || !unpushed.length || flying.length > 0} className="btn btn-gold px-3 py-1.5 text-sm disabled:opacity-40"><CloudUpload className="h-4 w-4" aria-hidden="true" />Push to GitHub</button>
        <button type="button" onClick={reset} className="btn px-3 py-1.5 text-sm text-primary underline hover:text-primary-dark"><RotateCcw className="h-4 w-4" aria-hidden="true" />Start over</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-[1fr_240px] sm:items-start">
        <div className="space-y-2">
          <p aria-live="polite" className="text-sm font-bold text-primary-darker">{status}</p>
          <p className="text-sm text-base-darker">Each save point is a snapshot you can return to. <strong>HEAD</strong> marks the one you are on now.</p>
          {full && !headBroken && <p className="text-sm text-base-dark">The timeline is full. Press Start over to try again.</p>}
        </div>
        <Preview commits={commits} broken={headBroken} />
      </div>
    </div>
  )
}
