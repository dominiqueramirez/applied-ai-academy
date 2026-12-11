import index from './lessons-index.json'

const loaders = import.meta.glob('./lessons/*.json', { import: 'default' })

export const lessons = index
export const lessonBySlug = Object.fromEntries(index.map((l) => [l.slug, l]))
export const lessonsForSession = (slug) => index.filter((l) => l.relatedSessions.includes(slug))
export const loadLesson = (slug) => (loaders[`./lessons/${slug}.json`] ? loaders[`./lessons/${slug}.json`]() : Promise.resolve(null))
