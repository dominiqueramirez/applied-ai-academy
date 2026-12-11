// Renders a 1200x630 Open Graph card for every page into public/media/og/<key>.jpg.
// Run with `npm run og` (uses playwright-core with your installed Google Chrome). Commit the resulting images.
// Only re-renders cards whose text changed (tracked in public/media/og/manifest.json). Use `npm run og -- --force` to redo all.
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { getPages } from './seo-pages.mjs'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright-core')
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const outDir = path.join(root, 'public/media/og')
const manifestPath = path.join(outDir, 'manifest.json')
fs.mkdirSync(outDir, { recursive: true })
const manifest = fs.existsSync(manifestPath) && !process.argv.includes('--force') ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {}
const font = 'file://' + path.join(root, 'public/fonts/PublicSans.woff2')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
const size = (t) => (t.length <= 34 ? 84 : t.length <= 60 ? 68 : t.length <= 90 ? 56 : 48)

const html = (p) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:PS;src:url(${font}) format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;font-family:PS,sans-serif;background:#162e51;color:#fff;position:relative;overflow:hidden}
.dots{position:absolute;inset:0;opacity:.12;background-image:radial-gradient(circle at 1px 1px,#fff 1px,transparent 0);background-size:26px 26px}
.g1{position:absolute;width:520px;height:520px;border-radius:50%;background:#005ea2;filter:blur(90px);opacity:.7;left:-160px;top:-200px}
.g2{position:absolute;width:520px;height:520px;border-radius:50%;background:#00bde3;filter:blur(110px);opacity:.33;right:-140px;bottom:-230px}
.bar{position:absolute;left:0;right:0;bottom:0;height:14px;background:#ffbe2e}
.wrap{position:absolute;inset:0;padding:64px 80px 70px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:16px;font-weight:700;font-size:28px}
.mark{width:58px;height:58px;border-radius:50%;border:4px solid #ffbe2e;display:grid;place-items:center;background:#1a4480}
.eyebrow{margin-top:auto;align-self:flex-start;border:2px solid rgba(255,190,46,.65);color:#ffbe2e;border-radius:999px;padding:7px 18px;font-size:22px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
h1{margin-top:22px;font-size:${size(p.title)}px;line-height:1.06;font-weight:800;letter-spacing:-1px;max-width:1040px;text-wrap:balance}
.foot{margin-top:28px;font-size:22px;color:rgba(255,255,255,.75)}
</style></head><body><div class="dots"></div><div class="g1"></div><div class="g2"></div>
<div class="wrap"><div class="brand"><div class="mark"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ffbe2e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg></div>Applied AI Academy</div>
<div class="eyebrow">${esc(p.eyebrow)}</div><h1>${esc(p.title)}</h1>
<div class="foot">dominiqueramirez.github.io/applied-ai-academy · Unofficial community resource</div></div><div class="bar"></div></body></html>`

const pages = getPages()
const todo = pages.filter((p) => manifest[p.key] !== `${p.eyebrow}|${p.title}` || !fs.existsSync(path.join(outDir, `${p.key}.jpg`)))
if (todo.length) {
  const browser = await chromium.launch({ channel: 'chrome', headless: true })
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  for (const p of todo) {
    await page.setContent(html(p), { waitUntil: 'load' })
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: path.join(outDir, `${p.key}.jpg`), type: 'jpeg', quality: 82 })
    manifest[p.key] = `${p.eyebrow}|${p.title}`
  }
  await browser.close()
}
const keep = new Set(pages.map((p) => p.key))
for (const f of fs.readdirSync(outDir)) if (f.endsWith('.jpg') && !keep.has(f.slice(0, -4))) fs.unlinkSync(path.join(outDir, f))
for (const k of Object.keys(manifest)) if (!keep.has(k)) delete manifest[k]
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 1) + '\n')
console.log(`og-images: rendered ${todo.length}, total ${pages.length}`)
