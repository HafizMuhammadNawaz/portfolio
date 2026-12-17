import {
  ArrowRight,
  BarChart3,
  Bot,
  Brain,
  Calendar,
  Code2,
  Database,
  Server,
} from 'lucide-react'
import { useState } from 'react'
import DevelopmentLifecycle from '../components/DevelopmentLifecycle'
import StrategyScheduler from '../components/StrategyScheduler'
import { services } from '../data/portfolioData'

const SERVICE_ICONS = [Brain, Bot, Code2, Server, BarChart3, Database]

/**
 * Services page matching the 4 reference images:
 * 1) Centered "Services & Solutions" header + 2 CTA pills
 * 2) 3-column clean white service cards with icon badge, timeline pill, description & 3 tech tags
 * 3) Interactive "Schedule a Strategy Session" 4-step calendar booking widget
 * 4) 5-Stage Development Lifecycle
 */
export default function Services() {
  const [selectedTopic, setSelectedTopic] = useState(services[0]?.title || '')

  const handleSelectCard = (title) => {
    setSelectedTopic(title)
    const el = document.getElementById('schedule-session')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="bg-white text-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/50 via-white to-white pb-12 pt-16 sm:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-full max-w-3xl -translate-x-1/2 rounded-full bg-cyan-100/50 blur-3xl"
        />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">
            PROFESSIONAL OFFERINGS
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-black sm:text-5xl">
            Services &amp;{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Solutions
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-black sm:text-lg">
            AI/ML engineering, Generative AI automation, and FastAPI deployment services tailored
            to deliver accuracy, speed, and reliable functionality for founders, startups, and
            teams.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#schedule-session"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:from-cyan-600 hover:to-blue-700"
            >
              <Calendar className="h-4 w-4" />
              <span>Schedule a Free 1-on-1 Meeting</span>
            </a>

            <a
              href="#calendar-widget"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-black shadow-xs transition hover:border-cyan-400 hover:bg-sky-50/50"
            >
              <span>Book Via Calendar Widget</span>
              <ArrowRight className="h-4 w-4 text-cyan-600" />
            </a>
          </div>
        </div>
      </section>

      {/* 3-Column Service Cards Grid */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length]
            return (
              <article
                key={service.id}
                onClick={() => handleSelectCard(service.title)}
                className="flex cursor-pointer flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition hover:-translate-y-0.5 hover:border-cyan-400 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-100 bg-cyan-50 text-cyan-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700">
                      {service.timeline}
                    </span>
                  </div>

                  <h2 className="mt-5 text-xl font-bold leading-snug text-black">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-black"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Real-Time Strategy Session Scheduler */}
      <StrategyScheduler selectedTopic={selectedTopic} onSelectTopic={setSelectedTopic} />

      {/* 5-Stage Development Lifecycle */}
      <DevelopmentLifecycle />
    </div>
  )
}
