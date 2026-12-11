import { Suspense, Component } from 'react'
import { MousePointerClick } from 'lucide-react'
import { animations } from '../animations/registry.js'

class Boundary extends Component {
  constructor(props) { super(props); this.state = { failed: false } }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <p className="p-6 text-sm text-base-dark">This interactive demo could not load. Try refreshing the page.</p> : this.props.children }
}

export default function AnimationFrame({ id, className = '' }) {
  const entry = animations[id]
  if (!entry) return null
  const Comp = entry.component
  return (
    <figure className={`not-prose my-8 overflow-hidden rounded-xl border border-primary-lighter bg-gradient-to-b from-primary-alt-lightest/70 to-white shadow-sm ${className}`}>
      <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-primary-lighter bg-white/70 px-5 py-3">
        <span className="eyebrow inline-flex items-center gap-1.5 rounded-full bg-primary-darker px-2.5 py-1 text-[0.65rem] text-gold">
          <MousePointerClick className="h-3.5 w-3.5" aria-hidden="true" /> Interactive
        </span>
        <span className="font-bold text-primary-darker">{entry.title}</span>
        <span className="w-full text-sm text-base-dark sm:w-auto">{entry.hint}</span>
      </figcaption>
      <div className="p-4 sm:p-6">
        <Boundary>
          <Suspense fallback={<div className="h-48 animate-pulse rounded-lg bg-base-lightest" aria-label="Loading demo" />}>
            <Comp />
          </Suspense>
        </Boundary>
      </div>
    </figure>
  )
}
