import { Link } from 'react-router-dom'
import { ExternalLink, Code2, Users, Film, Images, Sparkles } from 'lucide-react'
import { PageHeader, Video, Figure, SectionTitle, Reveal } from '../components/ui.jsx'
import { projectGroups, videos, carousel } from '../data/showcase.js'
import builds from '../data/community_builds.json'
import { asset, fmtDate } from '../lib/format.js'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Showcase() {
  usePageTitle('Showcase')
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', to: '/' }, { label: 'Showcase' }]} eyebrow="What's possible" title="Real things people built with AI" intro="Every tool, guide, game, and video on this page was made with AI by people who are not professional software developers. Dominique's projects are public, so you can try them, and peek at the code.">
        <nav aria-label="Showcase sections" className="mt-6 flex flex-wrap gap-2 text-sm">
          {[...projectGroups.map((g) => [g.id, g.title]), ['videos', 'Videos made with AI'], ['design', 'Designs made with AI'], ['community', 'Community builds']].map(([id, t]) => (
            <a key={id} href={`#${id}`} className="rounded-full border border-white/30 px-3 py-1 font-semibold text-white no-underline hover:bg-white/10">{t}</a>
          ))}
        </nav>
      </PageHeader>

      <div className="container-va space-y-20 py-14">
        {projectGroups.map((g) => (
          <section key={g.id} id={g.id} className="scroll-mt-28">
            <SectionTitle eyebrow="Built by Dominique" title={g.title} intro={g.intro} />
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {g.items.map((p) => (
                <Reveal key={p.title}>
                  <article className={`card flex h-full flex-col overflow-hidden ${p.featured ? 'ring-2 ring-gold' : ''}`}>
                    <a href={p.live} target="_blank" rel="noreferrer" className="block aspect-[16/10] overflow-hidden border-b border-base-lighter bg-base-lightest" tabIndex={-1} aria-hidden="true">
                      <img src={asset(p.image)} alt="" loading="lazy" className="h-full w-full object-cover object-top transition duration-500 hover:scale-105" />
                    </a>
                    <div className="flex flex-1 flex-col p-5">
                      {p.featured && <span className="eyebrow mb-1 inline-flex items-center gap-1 text-[#8a6100]"><Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Featured</span>}
                      <h3 className="text-lg">{p.title}</h3>
                      <p className="mt-2 flex-1 text-[0.95rem] text-base-darker">{p.description}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                        <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary px-3 py-1.5 text-sm"><ExternalLink className="h-4 w-4" aria-hidden="true" /> Open it<span className="sr-only">: {p.title} (opens in a new tab)</span></a>
                        <a href={p.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold"><Code2 className="h-4 w-4" aria-hidden="true" /> Code<span className="sr-only"> for {p.title} (opens in a new tab)</span></a>
                        {p.session && <Link to={`/sessions/${p.session}`} className="font-semibold">Session</Link>}
                        {p.lesson && <Link to={`/learn/${p.lesson}`} className="font-semibold">Lesson</Link>}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <section id="videos" className="scroll-mt-28">
          <SectionTitle eyebrow={<span className="inline-flex items-center gap-1.5"><Film className="h-4 w-4" aria-hidden="true" /> Made with AI</span>} title="Videos made by describing them" intro="None of these were made in a traditional video editor. Dominique described what was wanted, and AI wrote the code that renders the animation. See how in the lesson on making media." />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.filter((v) => !v.vertical).map((v) => (
              <div key={v.id} className="card overflow-hidden">
                <Video src={`/media/videos/${v.id}.mp4`} poster={`/media/posters/${v.id}.jpg`} className="my-0 [&>div]:rounded-none [&>div]:border-0" />
                <div className="p-4"><h3 className="text-base">{v.title}</h3><p className="mt-1 text-sm text-base-darker">{v.description}</p><p className="mt-1 text-xs text-base-dark">{fmtDate(v.date, { month: 'long', year: 'numeric' })}</p></div>
              </div>
            ))}
          </div>
          <h3 className="mt-12 text-xl">Vertical videos for social media</h3>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.filter((v) => v.vertical).map((v) => (
              <div key={v.id} className="card overflow-hidden p-4">
                <Video src={`/media/videos/${v.id}.mp4`} poster={`/media/posters/${v.id}.jpg`} vertical className="my-0" />
                <h4 className="mt-3 text-base font-bold text-primary-darker">{v.title}</h4><p className="mt-1 text-sm text-base-darker">{v.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-6"><Link to="/learn/making-media" className="font-bold">Learn how these were made →</Link></p>
        </section>

        <section id="design" className="scroll-mt-28">
          <SectionTitle eyebrow={<span className="inline-flex items-center gap-1.5"><Images className="h-4 w-4" aria-hidden="true" /> Made with Claude Design</span>} title="A social media carousel, designed with AI" intro="An Instagram carousel for a news article, made with Claude Design using VA brand colors and fonts. Every word and shape stays editable because the design is built like a web page." />
          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4" tabIndex={0} aria-label="Carousel slides, scroll sideways">
            {carousel.map((src, n) => (
              <Figure key={src} src={src} alt={`Carousel slide ${n + 1} of ${carousel.length}`} className="my-0 w-64 shrink-0 snap-start sm:w-72" />
            ))}
          </div>
        </section>

        <section id="community" className="scroll-mt-28">
          <SectionTitle eyebrow={<span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4" aria-hidden="true" /> Community builds</span>} title="What other members built" intro="Highlights from show-and-tell. Most of these people had never built software before. (Names left out for privacy.)" />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {builds.map((b) => (
              <article key={b.title} className="card flex flex-col p-5">
                <h3 className="text-lg">{b.title}</h3>
                <p className="mt-2 flex-1 text-[0.95rem] text-base-darker">{b.description}</p>
                <p className="mt-3 text-xs text-base-dark">{b.tool && <>Built with {b.tool} · </>}{b.date && fmtDate(b.date, { month: 'long', year: 'numeric' })}</p>
                {b.session && <Link to={`/sessions/${b.session}`} className="mt-2 text-sm font-semibold">See the session →</Link>}
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
