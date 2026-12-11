// Generates src/data/lessons-index.json (lightweight lesson metadata) from src/data/lessons/*.json.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const dir = path.join(root, 'src/data/lessons')
const index = fs.readdirSync(dir)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')))
  .sort((a, b) => a.order - b.order)
  .map(({ slug, order, module, level, title, subtitle, minutes, icon, summary, relatedSessions = [], sections = [] }) => ({
    slug, order, module, level, title, subtitle, minutes, icon, summary, relatedSessions, headings: sections.map((s) => s.heading),
  }))
fs.writeFileSync(path.join(root, 'src/data/lessons-index.json'), JSON.stringify(index, null, 1) + '\n')
console.log(`lessons-index.json: ${index.length} lessons`)
