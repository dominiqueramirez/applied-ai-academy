export const fmtDate = (iso, opts = { month: 'long', day: 'numeric', year: 'numeric' }) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', opts)
export const fmtMonth = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
export const asset = (p) => (p && p.startsWith('/') && !p.startsWith('/applied-ai-academy/') ? `/applied-ai-academy${p}` : p)
export const fmtDuration = (m) => (!m ? '' : m >= 60 ? `${Math.floor(m / 60)} hr ${m % 60 ? `${m % 60} min` : ''}`.trim() : `${m} min`)
