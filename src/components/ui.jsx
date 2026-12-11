import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Lightbulb, AlertTriangle, Puzzle, Landmark, MessageCircleHeart, Check, Copy, ChevronRight, Clock, PlayCircle, X, ZoomIn, CalendarDays,
} from 'lucide-react'
import { Rich, Inline } from '../lib/rich.jsx'
import { asset, fmtDate, fmtDuration } from '../lib/format.js'
import { Icon } from '../lib/icons.jsx'
import { levels } from '../data/modules.js'
import { sessionTypes, topics } from '../data/topics.js'

const calloutStyles = {
  tip: { icon: Lightbulb, label: 'Tip', cls: 'border-primary-alt-dark bg-primary-alt-lightest', iconCls: 'text-primary-alt-darkest' },
  warning: { icon: AlertTriangle, label: 'Watch out', cls: 'border-secondary bg-secondary-lightest/70', iconCls: 'text-secondary-dark' },
  analogy: { icon: Puzzle, label: 'Think of it like this', cls: 'border-gold bg-gold-lightest', iconCls: 'text-[#8a6100]' },
  va: { icon: Landmark, label: 'At VA', cls: 'border-primary bg-primary-lighter/60', iconCls: 'text-primary-dark' },
  dominique: { icon: MessageCircleHeart, label: "Dominique's tip", cls: 'border-success bg-success-lighter', iconCls: 'text-success-darker' },
}

export function Callout({ type = 'tip', title, body, children }) {
  const s = calloutStyles[type] || calloutStyles.tip
  const Ico = s.icon
  return (
    <aside className={`my-6 rounded-r-lg border-l-4 px-5 py-4 ${s.cls}`} aria-label={title || s.label}>
      <p className="flex items-center gap-2 font-bold text-primary-darker">
        <Ico className={`h-5 w-5 shrink-0 ${s.iconCls}`} aria-hidden="true" />
        {title || s.label}
      </p>
      {body && <Rich text={body} className="prose-va mt-1 text-[1rem] [&>p:first-child]:mt-1 [&>p:last-child]:mb-0" />}
      {children}
    </aside>
  )
}

export function Steps({ steps }) {
  return (
    <ol className="my-6 space-y-0">
      {steps.map((s, i) => (
        <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
          {i < steps.length - 1 && <span className="absolute top-10 left-[1.15rem] h-[calc(100%-2.5rem)] w-0.5 bg-primary-lighter" aria-hidden="true" />}
          <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-white shadow">{i + 1}</span>
          <div className="min-w-0 flex-1 pt-1">
            <p className="font-bold text-primary-darker">{s.title}</p>
            <Rich text={s.body} className="prose-va text-[1rem] [&>p:first-child]:mt-1" />
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Compare({ compare }) {
  return (
    <div className="my-6 grid gap-4 sm:grid-cols-2">
      {[compare.left, compare.right].map((side, i) => (
        <div key={i} className={`rounded-lg border-2 p-4 ${i === 0 ? 'border-base-lighter bg-base-lightest/60' : 'border-primary-light bg-primary-lighter/40'}`}>
          <p className="font-bold text-primary-darker">{side.title}</p>
          <ul className="mt-2 space-y-1.5 text-[0.98rem]">
            {side.items.map((it, j) => (
              <li key={j} className="flex gap-2"><ChevronRight className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" /><span><Inline text={it} /></span></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export function Figure({ src, alt, caption, className = '' }) {
  const [zoom, setZoom] = useState(false)
  return (
    <figure className={`my-8 ${className}`}>
      <button type="button" onClick={() => setZoom(true)} className="group relative block min-h-12 w-full overflow-hidden rounded-lg border border-base-lighter bg-base-lightest shadow-sm" aria-label={`Enlarge image: ${alt}`}>
        <img src={asset(src)} alt={alt} loading="lazy" className="w-full transition duration-300 group-hover:scale-[1.01]" />
        <span className="absolute right-2 bottom-2 rounded-full bg-ink/70 p-1.5 text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
          <ZoomIn className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>
      {caption && <figcaption className="mt-2 text-sm text-base-dark"><Inline text={caption} auto={false} /></figcaption>}
      {zoom && (
        <div role="dialog" aria-modal="true" aria-label={alt} className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/85 p-4" onClick={() => setZoom(false)}>
          <button type="button" className="absolute top-4 right-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Close" autoFocus onClick={() => setZoom(false)}>
            <X className="h-6 w-6" />
          </button>
          <img src={asset(src)} alt={alt} className="max-h-[90vh] max-w-full rounded-lg shadow-2xl" />
        </div>
      )}
    </figure>
  )
}

export function Video({ src, poster, caption, vertical = false, className = '' }) {
  return (
    <figure className={`my-8 ${className}`}>
      <div className={`overflow-hidden rounded-lg border border-base-lighter bg-ink shadow-sm ${vertical ? 'mx-auto max-w-[320px]' : ''}`}>
        <video src={asset(src)} poster={asset(poster)} controls preload="none" playsInline className="w-full">
          Your browser can't play this video.
        </video>
      </div>
      {caption && <figcaption className="mt-2 text-sm text-base-dark"><Inline text={caption} auto={false} /></figcaption>}
    </figure>
  )
}

export function CopyButton({ text, label = 'Copy', className = '' }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        try { await navigator.clipboard.writeText(text) } catch { /* clipboard blocked */ }
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
      }}
      className={`inline-flex items-center gap-1.5 rounded-md border border-base-lighter bg-white px-2.5 py-1 text-sm font-semibold text-primary transition hover:border-primary hover:bg-primary-lighter ${className}`}
      aria-live="polite"
    >
      {copied ? <Check className="h-4 w-4 text-success-dark" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
      {copied ? 'Copied!' : label}
    </button>
  )
}

export function LevelBadge({ level }) {
  const l = levels[level] || levels.Beginner
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${l.className}`}>{l.label}</span>
}

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1 text-white/80">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
            {it.to ? <Link to={it.to} className="text-white/90 hover:text-gold">{it.label}</Link> : <span aria-current="page">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHeader({ eyebrow, title, intro, crumbs, children }) {
  return (
    <div className="relative overflow-hidden bg-primary-darker text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.12]" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '22px 22px' }} />
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary-alt/25 blur-3xl" aria-hidden="true" />
      <div className="container-va relative py-10 sm:py-14">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <p className="eyebrow mt-4 text-gold">{eyebrow}</p>}
        <h1 className="mt-2 max-w-4xl text-3xl text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-3xl text-lg text-white/90">{intro}</p>}
        {children}
      </div>
    </div>
  )
}

export function LessonCard({ lesson, done, compact = false }) {
  return (
    <Link to={`/learn/${lesson.slug}`} className="card card-link group flex h-full flex-col p-5">
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary-lighter text-primary transition group-hover:bg-primary group-hover:text-white">
          <Icon name={lesson.icon} className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-bold text-base-dark">Lesson {lesson.order}</p>
          <h3 className="text-lg leading-snug text-primary-darker group-hover:text-primary">{lesson.title}</h3>
        </div>
        {done && (
          <span className="ml-auto grid h-6 w-6 shrink-0 place-items-center rounded-full bg-success text-white" title="Completed">
            <Check className="h-4 w-4" aria-hidden="true" /><span className="sr-only">Completed</span>
          </span>
        )}
      </div>
      {!compact && <p className="mt-3 flex-1 text-[0.95rem] text-base-darker">{lesson.subtitle}</p>}
      <div className="mt-4 flex items-center gap-3 text-xs text-base-dark">
        <LevelBadge level={lesson.level} />
        <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{lesson.minutes} min</span>
      </div>
    </Link>
  )
}

export function SessionCard({ s }) {
  const t = sessionTypes[s.type] || { short: s.type }
  return (
    <Link to={`/sessions/${s.slug}`} className="card card-link group flex h-full flex-col p-5">
      <div className="flex flex-wrap items-center gap-2 text-xs text-base-dark">
        <span className="inline-flex items-center gap-1 font-semibold"><CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />{fmtDate(s.date, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        <span className="rounded bg-primary-lighter px-1.5 py-0.5 font-bold text-primary-darker">{t.short}</span>
        {s.durationMin > 0 && <span className="inline-flex items-center gap-1"><PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />{fmtDuration(s.durationMin)}</span>}
      </div>
      <h3 className="mt-2 text-lg leading-snug text-primary-darker group-hover:text-primary">{s.title}</h3>
      <p className="mt-2 line-clamp-3 flex-1 text-[0.95rem] text-base-darker">{s.oneLiner}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {s.topics.slice(0, 3).map((tp) => (
          <span key={tp} className="rounded-full bg-base-lightest px-2 py-0.5 text-xs text-base-darker">{topics[tp]?.label || tp}</span>
        ))}
      </div>
    </Link>
  )
}

export function SectionTitle({ eyebrow, title, intro, center = false, id }) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && <p className="eyebrow text-primary">{eyebrow}</p>}
      <h2 id={id} className="mt-1 text-2xl sm:text-4xl">{title}</h2>
      {intro && <p className="mt-3 text-lg text-base-darker">{intro}</p>}
    </div>
  )
}

export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const Tag = as === 'li' ? motion.li : motion.div
  return (
    <Tag className={className} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.45, delay }}>
      {children}
    </Tag>
  )
}
