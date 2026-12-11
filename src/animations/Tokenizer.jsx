import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { MessageCircleQuestion, Mail, FileText } from 'lucide-react'

const DEFAULT = 'Veterans benefits matter. Tokenization is surprisingly interesting!'
const COLORS = ['bg-primary-lighter', 'bg-gold-lightest', 'bg-primary-alt-lightest', 'bg-success-lighter', 'bg-secondary-lightest']
const SUFFIXES = ['ization', 'ations', 'ation', 'ingly', 'ments', 'ment', 'ness', 'ings', 'ing', 'ally', 'able', 'ible', 'ions', 'ion', 'ans', 'ers', 'ful', 'ous', 'ive', 'ity']
const MAX_CHIPS = 400
const SAMPLES = {
  question: 'What time does the VA clinic open on Saturday?',
  email: 'Hi team, thanks for joining this morning. As discussed, please send me your updated training numbers by Friday so I can finish the quarterly report. If anything is blocking you, reply here and we will sort it out together at Monday\u2019s check-in. Have a great week!',
}

function chunk(stem) {
  if (stem.length <= 6) return [stem]
  const n = Math.ceil(stem.length / 5)
  const size = Math.ceil(stem.length / n)
  const out = []
  for (let i = 0; i < stem.length; i += size) out.push(stem.slice(i, i + size))
  return out
}

function splitWord(word) {
  if (word.length <= 6) return [word]
  const lower = word.toLowerCase()
  const suf = SUFFIXES.find((s) => lower.endsWith(s) && word.length - s.length >= 3)
  return suf ? [...chunk(word.slice(0, -suf.length)), word.slice(-suf.length)] : chunk(word)
}

function tokenize(text) {
  let n = 0
  return text.split(/(\s+)/).filter(Boolean).map((seg) => {
    if (/^\s+$/.test(seg)) return { space: seg }
    const parts = seg.match(/[A-Za-z\u2019']+|\d+|[^A-Za-z\d]/g) || []
    const chips = parts.flatMap((p) => (/^[A-Za-z]/.test(p) ? splitWord(p) : [p]))
    return { chips: chips.map((t) => ({ t, color: COLORS[n++ % COLORS.length] })) }
  })
}

export default function Tokenizer() {
  const reduce = useReducedMotion()
  const [text, setText] = useState(DEFAULT)
  const [report, setReport] = useState(false)
  const pieces = useMemo(() => tokenize(text), [text])
  const tokens = pieces.reduce((sum, p) => sum + (p.chips ? p.chips.length : 0), 0)
  const words = text.trim() ? text.trim().split(/\s+/).length : 0

  const stats = report
    ? [['Characters', '13,000'], ['Words', '2,250'], ['~Tokens', '3,000']]
    : [['Characters', text.length], ['Words', words], ['~Tokens', tokens]]

  return (
    <div className="space-y-4">
      <p className="sr-only">Type text and see it split into colored chips. Each chip is one approximate token, the small piece of text an AI reads. Counts of characters, words, and tokens update as you type.</p>

      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn btn-secondary px-3 py-1.5 text-sm" onClick={() => { setText(SAMPLES.question); setReport(false) }}><MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />A short question</button>
        <button type="button" className="btn btn-secondary px-3 py-1.5 text-sm" onClick={() => { setText(SAMPLES.email); setReport(false) }}><Mail className="h-4 w-4" aria-hidden="true" />An email paragraph</button>
        <button type="button" className="btn btn-gold px-3 py-1.5 text-sm" onClick={() => setReport(true)} aria-pressed={report}><FileText className="h-4 w-4" aria-hidden="true" />A whole report ≈ 3,000 tokens</button>
      </div>

      <label className="block">
        <span className="mb-1 block text-sm font-bold text-primary-darker">Your text</span>
        <textarea value={text} maxLength={2000} rows={3} onChange={(e) => { setText(e.target.value); setReport(false) }} className="w-full rounded-lg border border-base-light bg-white p-3 text-base text-ink focus:border-primary" />
      </label>

      <dl className="grid grid-cols-3 gap-2 text-center" aria-live="polite">
        {stats.map(([label, value]) => (
          <div key={label} className={`rounded-lg border p-2 ${label === '~Tokens' ? 'border-primary bg-primary-lighter' : 'border-base-lighter bg-white'}`}>
            <dt className="text-sm text-base-dark">{label}</dt>
            <dd className="text-xl font-bold tabular-nums text-primary-darker">{typeof value === 'number' ? value.toLocaleString() : value}</dd>
          </div>
        ))}
      </dl>

      {report ? (
        <motion.div initial={reduce ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="rounded-lg border border-gold bg-gold-lightest p-4 text-center">
          <p className="text-4xl font-bold text-primary-darker sm:text-5xl">≈ 3,000 tokens</p>
          <p className="mt-1 text-sm text-base-darker">A 6-page report is about 2,250 words. Each square below is about 50 tokens.</p>
          <div className="mx-auto mt-3 grid max-w-md grid-cols-10 gap-1" aria-hidden="true">
            {Array.from({ length: 60 }, (_, i) => (
              <motion.span key={i} className={`h-4 rounded-sm ${COLORS[i % COLORS.length]} border border-base-lighter`} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.015 }} />
            ))}
          </div>
          <button type="button" className="btn btn-secondary mt-3 px-3 py-1.5 text-sm" onClick={() => setReport(false)}>Back to my text</button>
        </motion.div>
      ) : (
        <div className="min-h-[5rem] rounded-lg border border-base-lighter bg-white p-3 leading-loose" role="group" aria-label={`Your text split into about ${tokens} tokens`}>
          {pieces.length === 0 && <span className="text-sm text-base-dark">Type something above to see its tokens.</span>}
          {pieces.slice(0, MAX_CHIPS).map((p, i) => {
            if (p.space) return p.space.includes('\n') ? <br key={i} /> : <span key={i} className="mx-0.5 inline-block text-sm text-base-light" aria-hidden="true">·</span>
            return (
              <span key={i} className="inline-block whitespace-nowrap">
                {p.chips.map((c, j) => (
                  <motion.span key={`${j}-${c.t}`} initial={reduce ? false : { opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className={`mr-px inline-block rounded border border-base-lighter px-1 font-mono text-sm text-ink ${c.color}`}>
                    {c.t}
                  </motion.span>
                ))}
              </span>
            )
          })}
          {pieces.length > MAX_CHIPS && <span className="ml-1 text-sm text-base-dark">…and more</span>}
        </div>
      )}

      <p className="text-sm text-base-dark">Real AI tokenizers differ a bit; a rough rule is 1 token ≈ ¾ of a word.</p>
    </div>
  )
}
