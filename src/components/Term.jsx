import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  useFloating, autoUpdate, offset, flip, shift, arrow, useHover, useFocus, useClick,
  useDismiss, useRole, useInteractions, safePolygon, FloatingPortal, FloatingArrow,
} from '@floating-ui/react'
import { glossaryById } from '../data/glossary.js'

export default function Term({ id, children }) {
  const entry = glossaryById[id]
  const [open, setOpen] = useState(false)
  const arrowRef = useRef(null)
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    placement: 'top',
    whileElementsMounted: autoUpdate,
    middleware: [offset(10), flip({ padding: 8 }), shift({ padding: 8 }), arrow({ element: arrowRef })],
  })
  const hover = useHover(context, { delay: { open: 120, close: 80 }, handleClose: safePolygon() })
  const focus = useFocus(context)
  const click = useClick(context, { ignoreMouse: true })
  const dismiss = useDismiss(context)
  const role = useRole(context, { role: 'dialog' })
  const { getReferenceProps, getFloatingProps } = useInteractions([hover, focus, click, dismiss, role])

  if (!entry) return <>{children}</>

  return (
    <>
      <span
        ref={refs.setReference}
        tabIndex={0}
        role="button"
        aria-label={`${typeof children === 'string' ? children : entry.term}: show definition`}
        className="glossary-term"
        data-open={open}
        {...getReferenceProps()}
      >
        {children}
      </span>
      {open && (
        <FloatingPortal>
          <div
            ref={refs.setFloating}
            style={floatingStyles}
            className="z-50 w-[min(22rem,calc(100vw-1.5rem))] rounded-lg border border-primary-darker bg-primary-darker p-4 text-left text-sm leading-relaxed text-white shadow-2xl"
            {...getFloatingProps()}
          >
            <FloatingArrow ref={arrowRef} context={context} className="fill-primary-darker" />
            <div className="mb-1 flex items-baseline justify-between gap-3">
              <span className="text-base font-bold text-gold">{entry.term}</span>
              {entry.full && <span className="text-xs text-primary-alt-light">{entry.full}</span>}
            </div>
            <p className="m-0 text-white/95">{entry.short}</p>
            {entry.analogy && (
              <p className="mt-2 mb-0 rounded bg-white/10 p-2 text-[0.8rem] text-white/90">
                <span className="font-bold text-primary-alt-light">Think of it like: </span>{entry.analogy}
              </p>
            )}
            <Link
              to={`/glossary#${entry.id}`}
              className="mt-3 inline-block text-xs font-bold text-gold underline hover:text-gold-light"
              onClick={() => setOpen(false)}
            >
              More in the glossary →
            </Link>
          </div>
        </FloatingPortal>
      )}
    </>
  )
}
