import { ChevronDown, ExternalLink, Zap } from 'lucide-react'
import { useState } from 'react'

/**
 * 3-column responsive project card grid matching the reference card layout:
 * - Top 16:10 thumbnail with dark translucent ⚡ highlight pill
 * - Title, brief description, expandable "View Architecture Highlights" toggle
 * - #Hashtag tech pills
 * - Bottom 2-button action row (Primary Live Demo / Repo Overview + Secondary GitHub View Code)
 */
export default function ProjectCardGrid({ projects }) {
  const [expandedId, setExpandedId] = useState(null)

  const toggleHighlights = (id) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => {
        const isExpanded = expandedId === project.id
        const primaryUrl = project.liveUrl || `${project.githubUrl}#readme`
        const primaryLabel = project.liveUrl ? 'Live Demo' : 'View Project'

        return (
          <article
            key={project.id}
            className="flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg"
          >
            <div>
              {/* Top Thumbnail + Dark Overlay Pill */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-start">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/85 px-3 py-1 text-[11px] font-semibold text-white shadow-md backdrop-blur-sm">
                    <Zap className="h-3 w-3 shrink-0 text-amber-400" />
                    <span className="truncate">{project.highlight}</span>
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <h3 className="text-xl font-extrabold leading-snug text-black">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {project.description}
                </p>

                {/* Expandable Architecture Highlights */}
                {project.architectureHighlights?.length > 0 && (
                  <div className="mt-4">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleHighlights(project.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 transition hover:text-blue-700"
                    >
                      <span>View Architecture Highlights</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <ul className="mt-3 space-y-1.5 rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs leading-relaxed text-black">
                        {project.architectureHighlights.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-600" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {/* #Hashtag Tech Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-800"
                    >
                      #{item.replace(/\s+/g, '')}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Dual Action Buttons */}
            <div className="grid grid-cols-2 gap-3 border-t border-slate-100 px-6 py-4">
              <a
                href={primaryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-3 py-2.5 text-xs font-semibold text-white shadow-sm shadow-blue-500/20 transition hover:from-cyan-600 hover:to-blue-700"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{primaryLabel}</span>
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-black shadow-2xs transition hover:border-blue-300 hover:bg-sky-50/50"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
                <span>View Code</span>
              </a>
            </div>
          </article>
        )
      })}
    </div>
  )
}
