import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * Reusable light call-to-action banner linking visitors to Contact or Services.
 */
export default function CtaBanner({
  title = 'Looking for an AI/ML Engineer for your team or project?',
  description = 'Get in touch to discuss Machine Learning pipelines, FastAPI & Docker deployments, LangChain/RAG workflows, or n8n AI automation.',
  primaryLabel = 'Get in Touch',
  primaryTo = '/contact',
  secondaryLabel = 'View Services',
  secondaryTo = '/services',
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-sky-50 via-white to-blue-50 p-8 shadow-sm sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan-200/40 blur-3xl"
        />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-black">{description}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to={primaryTo}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-700/20 transition hover:bg-blue-800"
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            {secondaryLabel && secondaryTo && (
              <Link
                to={secondaryTo}
                className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-black transition hover:border-slate-400 hover:bg-slate-50"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
