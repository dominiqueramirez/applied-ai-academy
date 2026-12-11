// Writes dist/<route>/index.html for every known route so deep links return HTTP 200 on GitHub Pages.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dist = path.join(root, 'dist')
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'))
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const routes = [
  ['start', 'Start here'], ['learn', 'All lessons'], ['sessions', 'Session library'], ['glossary', 'Glossary'], ['prompts', 'Prompt library'],
  ['showcase', 'Showcase'], ['faq', 'Frequently asked questions'], ['timeline', 'The story so far'], ['about', 'About this site'],
  ...read('src/data/lessons-index.json').map((l) => [`learn/${l.slug}`, l.title, l.subtitle]),
  ...read('src/data/sessions-index.json').map((s) => [`sessions/${s.slug}`, s.title, s.oneLiner]),
]
for (const [route, title, desc] of routes) {
  let page = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)} | Applied AI Academy</title>`)
  page = page.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(title)} | Applied AI Academy" />`)
  if (desc) {
    page = page.replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(desc)}" />`)
    page = page.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(desc)}" />`)
  }
  fs.mkdirSync(path.join(dist, route), { recursive: true })
  fs.writeFileSync(path.join(dist, route, 'index.html'), page)
}
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'))
console.log(`postbuild: wrote ${routes.length} route pages + 404.html`)
