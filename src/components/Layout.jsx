import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { TermScopeContext } from '../lib/termScope.js'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, Search, Sparkles, Info, Users } from 'lucide-react'
import { LINKS } from '../data/links.js'

const SearchDialog = lazy(() => import('./SearchDialog.jsx'))

const nav = [
  { to: '/start', label: 'Start here' },
  { to: '/learn', label: 'Lessons' },
  { to: '/sessions', label: 'Sessions' },
  { to: '/glossary', label: 'Glossary' },
  { to: '/prompts', label: 'Prompts' },
  { to: '/showcase', label: 'Showcase' },
  { to: '/faq', label: 'FAQ' },
]

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const termOwners = useMemo(() => new Map(), [location.pathname])

  useEffect(() => setMenuOpen(false), [location.pathname])
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen(true) }
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) { e.preventDefault(); setSearchOpen(true) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollManager />
      <a href="#main" className="sr-only z-50 bg-gold px-4 py-2 font-bold text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
        Skip to main content
      </a>

      <div className="bg-ink text-white">
        <div className="container-va flex flex-wrap items-center gap-x-4 gap-y-1 py-1.5 text-xs">
          <span className="flex items-center gap-2">
            <Info className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span>
              An <strong className="text-gold">unofficial</strong> learning resource made by and for the VA Applied AI community. Not an official VA website.
            </span>
          </span>
          <a
            href={LINKS.appliedAiTeam}
            target="_blank"
            rel="noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 font-bold text-gold no-underline hover:text-gold-light hover:underline"
          >
            <Users className="h-3.5 w-3.5" aria-hidden="true" /> Join Applied AI in Teams
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b-4 border-gold bg-primary-darker text-white shadow-md">
        <div className="container-va flex h-16 items-center gap-4">
          <Link to="/" className="group flex items-center gap-2.5 text-white no-underline hover:text-white" aria-label="Applied AI Academy home">
            <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-gold bg-primary-dark transition group-hover:rotate-12">
              <Sparkles className="h-5 w-5 text-gold" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-bold tracking-tight">Applied AI Academy</span>
              <span className="hidden text-xs text-primary-alt-light sm:block lg:hidden xl:block">AI explained from the very beginning</span>
            </span>
          </Link>

          <nav aria-label="Main" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) =>
                      `whitespace-nowrap rounded px-3 py-2 text-[0.95rem] font-semibold no-underline transition ${isActive ? 'bg-white/10 text-gold' : 'text-white hover:bg-white/10 hover:text-white'}`
                    }
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="ml-auto flex items-center gap-2 rounded-md border border-white/30 px-3 py-1.5 text-sm text-white transition hover:bg-white/10 lg:ml-2"
            aria-label="Search the site"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded bg-white/15 px-1.5 font-mono text-[0.7rem] xl:inline">⌘K</kbd>
          </button>

          <button
            type="button"
            className="rounded-md p-2 text-white hover:bg-white/10 lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/15 bg-primary-darker lg:hidden">
            <ul className="container-va grid gap-1 py-3">
              {[...nav, { to: '/timeline', label: 'The story so far' }, { to: '/about', label: 'About this site' }].map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) => `block rounded px-3 py-2.5 font-semibold no-underline ${isActive ? 'bg-white/10 text-gold' : 'text-white hover:bg-white/10 hover:text-white'}`}
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <a href={LINKS.appliedAiTeam} target="_blank" rel="noreferrer" className="mt-2 flex items-center justify-center gap-2 rounded bg-gold px-3 py-2.5 font-bold text-primary-darkest no-underline hover:bg-gold-dark hover:text-primary-darkest">
                  <Users className="h-5 w-5" aria-hidden="true" /> Join Applied AI in Teams<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main id="main" className="flex-1" tabIndex={-1}>
        <TermScopeContext.Provider value={termOwners}>
          <Outlet />
        </TermScopeContext.Provider>
      </main>

      <footer className="mt-20 bg-primary-darker text-white">
        <div className="container-va grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-2 text-lg font-bold">
              <Sparkles className="h-5 w-5 text-gold" aria-hidden="true" /> Applied AI Academy
            </p>
            <p className="mt-3 max-w-md text-sm text-white/80">
              A plain-English guide built from a year of the Applied AI community's weekly office hours, build sessions, and conversations
              (December 2025 to December 2026). Hosted by Dominique Ramirez.
            </p>
            <p className="mt-4 max-w-md rounded border border-white/20 bg-white/5 p-3 text-xs text-white/75">
              This is an unofficial, community-made learning resource. It is not an official U.S. Department of Veterans Affairs website and does not
              represent VA policy. Tool availability and rules change often; always follow current VA guidance and only use approved tools for VA data.
            </p>
          </div>
          <div>
            <p className="eyebrow text-gold">Learn</p>
            <ul className="mt-3 space-y-2 text-sm">
              {[['/start', 'Start here'], ['/learn', 'All lessons'], ['/learn/getting-set-up', 'Get AI on your VA computer'], ['/glossary', 'Glossary'], ['/faq', 'FAQ']].map(([to, l]) => (
                <li key={to}><Link to={to} className="text-white/90 no-underline hover:text-gold hover:underline">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-gold">Explore</p>
            <ul className="mt-3 space-y-2 text-sm">
              {[['/sessions', 'Session library'], ['/prompts', 'Prompt library'], ['/showcase', 'Showcase'], ['/timeline', 'The story so far'], ['/about', 'About this site']].map(([to, l]) => (
                <li key={to}><Link to={to} className="text-white/90 no-underline hover:text-gold hover:underline">{l}</Link></li>
              ))}
              <li>
                <a href={LINKS.appliedAiTeam} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-bold text-gold no-underline hover:underline">
                  <Users className="h-4 w-4" aria-hidden="true" /> Join Applied AI in Teams<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container-va flex flex-wrap items-center justify-between gap-2 py-4 text-xs text-white/60">
            <span>Styled with the VA Design System (design.va.gov). Built with AI, reviewed by people.</span>
            <span>Content current as of December 2026</span>
          </div>
        </div>
      </footer>

      {searchOpen && <Suspense fallback={null}><SearchDialog onClose={() => setSearchOpen(false)} /></Suspense>}
    </div>
  )
}
