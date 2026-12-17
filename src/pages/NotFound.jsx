import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * Light-themed fallback 404 page for unknown routes.
 */
export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center bg-white px-4 py-28 text-center text-black sm:px-6">
      <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
        404 Error
      </span>
      <h1 className="mt-4 text-4xl font-extrabold text-black sm:text-5xl">Page not found</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-black">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </section>
  )
}
