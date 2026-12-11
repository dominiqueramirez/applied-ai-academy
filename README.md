# Applied AI Academy

**AI, explained from the very beginning.** A plain-English learning site built from a year (December 2025 – December 2026) of the VA Applied AI community's weekly office hours, live build sessions, and channel conversations, hosted by Dominique Ramirez.

Live site: https://dominiqueramirez.github.io/applied-ai-academy/

> Unofficial, community-made learning resource. Not an official U.S. Department of Veterans Affairs website and not VA policy. Always follow current VA guidance and use only approved tools for VA data.

## What's inside

- **18 lessons** in four modules (Foundations, Tools & setup, Building, Automation), each with interactive demos, hands-on exercises, and self-check questions
- **51 session summaries** with chapters, takeaways, tips, prompts, cautions, and Q&A (recordings are linked for VA staff only)
- **Glossary** of 130+ terms; dotted words anywhere on the site show plain-English tooltips
- **Prompt library**, **FAQ**, **Showcase** of AI-built tools and videos, and a **timeline** of the community

## Privacy approach

The site is public, so only the community host is named; other participants are anonymous. No full transcripts, raw meeting recordings, Veteran data, or internal system details are published.

## Development

```bash
npm install
npm run dev        # http://localhost:5173/applied-ai-academy/
npm run build      # outputs dist/ (postbuild writes a page per route so deep links return 200)
python3 scripts/validate_lessons.py   # check lesson JSON (schema, glossary ids, links, privacy)
npx vite --config vite.preview.config.js   # preview all interactive animations on one page
npm run og         # regenerate social share images (public/media/og) after adding or renaming pages
```

### SEO and social sharing

Every page is pre-rendered at build time (`scripts/postbuild.mjs`) with its own title, meta description, canonical URL, Open Graph and Twitter tags, and a 1200×630 share image. Page metadata comes from `scripts/seo-pages.mjs`; hand-written descriptions live in `src/data/seo-descriptions.json`. When you add a lesson or session, add a description there and run `npm run og`.

- Stack: React 19, Vite, Tailwind CSS v4, framer-motion, Floating UI, Fuse.js, lucide-react
- Styling follows the [VA Design System](https://design.va.gov) tokens (colors, Public Sans, spacing)
- Content lives in `src/data/` (lessons are JSON in `src/data/lessons/`, sessions in `src/data/sessions/`, glossary in `src/data/glossary.js`)
- Interactive demos live in `src/animations/` and are registered in `src/animations/registry.js`
- Deploys automatically to GitHub Pages via `.github/workflows/deploy.yml` on every push to `main`

Built with AI (GitHub Copilot in VS Code), reviewed by people.
