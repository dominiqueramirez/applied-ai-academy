// Writes dist/<route>/index.html for every known route (HTTP 200 deep links on GitHub Pages)
// with page-specific title, description, canonical, Open Graph, and Twitter tags.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPages } from './seo-pages.mjs'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dist = path.join(root, 'dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const setMeta = (html, attr, name, value) => {
  const re = new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`missing <meta ${attr}="${name}"> in index.html`)
  return html.replace(re, `$1${esc(value)}$2`)
}

let missingImages = 0
for (const p of getPages()) {
  if (!fs.existsSync(path.join(root, 'public/media/og', `${p.key}.jpg`))) missingImages++
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(p.fullTitle)}</title>`)
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(p.url)}$2`)
  html = setMeta(html, 'name', 'description', p.desc)
  html = setMeta(html, 'property', 'og:type', p.type)
  html = setMeta(html, 'property', 'og:url', p.url)
  html = setMeta(html, 'property', 'og:title', p.fullTitle)
  html = setMeta(html, 'property', 'og:description', p.desc)
  html = setMeta(html, 'property', 'og:image', p.image)
  html = setMeta(html, 'property', 'og:image:alt', p.imageAlt)
  html = setMeta(html, 'name', 'twitter:title', p.fullTitle)
  html = setMeta(html, 'name', 'twitter:description', p.desc)
  html = setMeta(html, 'name', 'twitter:image', p.image)
  html = setMeta(html, 'name', 'twitter:image:alt', p.imageAlt)
  const dir = path.join(dist, p.route)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html)
}
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'))
console.log(`postbuild: wrote ${getPages().length} pages with SEO tags + 404.html`)
if (missingImages) console.warn(`postbuild: WARNING ${missingImages} pages have no OG image in public/media/og (run: node scripts/og-images.mjs)`)
