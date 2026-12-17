import { processSteps } from '../data/portfolioData'

/**
 * 5-column horizontal lifecycle showcase matching the "HOW I WORK / 5-Stage Development Lifecycle" layout.
 */
export default function DevelopmentLifecycle() {
  return (
    <section className="border-t border-slate-200 bg-sky-50/40 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            HOW I WORK
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
            5-Stage Development Lifecycle
          </h2>
          <p className="mt-3 text-base leading-relaxed text-black">
            A structured workflow ensures on-time delivery, crystal-clear communication, and zero
            surprises from discovery to Docker deployment.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <span className="text-3xl font-extrabold tracking-tight text-sky-200">
                {item.step}
              </span>
              <h3 className="mt-4 text-base font-bold leading-snug text-black">{item.title}</h3>
              <p className="mt-2.5 text-xs leading-relaxed text-black">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
