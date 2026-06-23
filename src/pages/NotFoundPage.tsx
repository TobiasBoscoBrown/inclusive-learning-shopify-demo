import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="container-pad flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-6xl font-semibold text-clay-400">404</p>
      <h1 className="mt-4 text-3xl font-semibold text-ink">We couldn’t find that page</h1>
      <p className="mt-3 max-w-prose2 text-ink-soft">
        The course or page you’re after may have moved. Let’s get you back on track.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">Back to home</Link>
        <Link to="/courses" className="btn-secondary">Browse courses</Link>
      </div>
    </section>
  )
}
