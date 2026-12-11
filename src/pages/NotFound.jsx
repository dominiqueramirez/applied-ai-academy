import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <div className="container-va py-24 text-center">
      <p className="eyebrow text-primary">404</p>
      <h1 className="mt-2 text-4xl">Even AI couldn't find this page</h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-base-darker">The link may be old or mistyped. (Unlike some AI answers, we won't make something up.)</p>
      <div className="mt-8 flex justify-center gap-3"><Link to="/" className="btn btn-primary">Go home</Link><Link to="/learn" className="btn btn-secondary">See all lessons</Link></div>
    </div>
  )
}
