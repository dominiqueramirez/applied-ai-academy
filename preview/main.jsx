import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/index.css'
import { animations } from '../src/animations/registry.js'
import AnimationFrame from '../src/components/AnimationFrame.jsx'

const only = new URLSearchParams(location.search).get('only')
const ids = Object.keys(animations).filter((id) => !only || only.split(',').includes(id))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main className="mx-auto max-w-3xl space-y-10 p-6">
      {ids.map((id) => (
        <section key={id} id={id}>
          <p className="font-mono text-xs text-base-dark">{id}</p>
          <AnimationFrame id={id} />
        </section>
      ))}
    </main>
  </StrictMode>,
)
