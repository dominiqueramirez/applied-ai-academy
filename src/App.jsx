import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'

const StartHere = lazy(() => import('./pages/StartHere.jsx'))
const Lessons = lazy(() => import('./pages/Lessons.jsx'))
const Lesson = lazy(() => import('./pages/Lesson.jsx'))
const Sessions = lazy(() => import('./pages/Sessions.jsx'))
const Session = lazy(() => import('./pages/Session.jsx'))
const Glossary = lazy(() => import('./pages/Glossary.jsx'))
const Prompts = lazy(() => import('./pages/Prompts.jsx'))
const Showcase = lazy(() => import('./pages/Showcase.jsx'))
const Faq = lazy(() => import('./pages/Faq.jsx'))
const Timeline = lazy(() => import('./pages/Timeline.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

const Loading = () => (
  <div className="container-va py-24" aria-busy="true">
    <div className="h-10 w-2/3 animate-pulse rounded bg-base-lightest" />
    <div className="mt-6 h-4 w-full animate-pulse rounded bg-base-lightest" />
    <div className="mt-3 h-4 w-5/6 animate-pulse rounded bg-base-lightest" />
  </div>
)

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="start" element={<StartHere />} />
          <Route path="learn" element={<Lessons />} />
          <Route path="learn/:slug" element={<Lesson />} />
          <Route path="setup" element={<Navigate to="/learn/getting-set-up" replace />} />
          <Route path="sessions" element={<Sessions />} />
          <Route path="sessions/:slug" element={<Session />} />
          <Route path="glossary" element={<Glossary />} />
          <Route path="prompts" element={<Prompts />} />
          <Route path="showcase" element={<Showcase />} />
          <Route path="faq" element={<Faq />} />
          <Route path="timeline" element={<Timeline />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
