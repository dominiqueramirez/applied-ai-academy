import { useCallback, useSyncExternalStore } from 'react'

const KEY = 'aaa-completed-lessons'
const listeners = new Set()
const read = () => {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}
let cache = read()
const emit = () => { cache = read(); listeners.forEach((l) => l()) }
if (typeof window !== 'undefined') window.addEventListener('storage', (e) => e.key === KEY && emit())

export default function useProgress() {
  const completed = useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb) }, () => cache, () => [])
  const toggle = useCallback((slug) => {
    const set = new Set(read())
    set.has(slug) ? set.delete(slug) : set.add(slug)
    localStorage.setItem(KEY, JSON.stringify([...set]))
    emit()
  }, [])
  return { completed, isDone: (slug) => completed.includes(slug), toggle }
}
