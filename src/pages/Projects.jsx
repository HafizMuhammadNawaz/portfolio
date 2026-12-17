import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import CtaBanner from '../components/CtaBanner'
import ProjectCardGrid from '../components/ProjectCardGrid'
import { featuredProjects } from '../data/portfolioData'

/**
 * Dedicated Projects page showcasing all 7 public repositories from github.com/HafizNawaz
 * with category filter tabs, thumbnails, architecture highlights, and GitHub links.
 */
export default function Projects() {
  const categories = ['All', ...new Set(featuredProjects.map((p) => p.group))]
  const [selectedCategory, setSelectedCategory] = useState('All')

  const visibleProjects =
    selectedCategory === 'All'
      ? featuredProjects
      : featuredProjects.filter((project) => project.group === selectedCategory)

  return (
    <div className="bg-white text-black">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-sky-50/60 via-white to-white py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-full max-w-3xl -translate-x-1/2 rounded-full bg-cyan-100/50 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">
            GITHUB PORTFOLIO
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-black sm:text-5xl">
            Projects &amp;{' '}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Repositories
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-black sm:text-lg">
            All {featuredProjects.length} public repositories from{' '}
            <a
              href="https://github.com/HafizNawaz"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-800"
            >
              github.com/HafizNawaz
              <ArrowUpRight className="h-4 w-4" />
            </a>{' '}
            spanning Deep Learning, Machine Learning, Kotlin &amp; Flutter mobile apps, and live web
            deployments.
          </p>

          {/* Category Filter Pills */}
          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Project categories"
          >
            {categories.map((category) => {
              const active = selectedCategory === category
              const count =
                category === 'All'
                  ? featuredProjects.length
                  : featuredProjects.filter((p) => p.group === category).length
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm shadow-blue-500/25'
                      : 'border border-slate-200 bg-white text-black hover:border-blue-300 hover:bg-sky-50/50'
                  }`}
                >
                  {category} ({count})
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <ProjectCardGrid projects={visibleProjects} />
      </section>

      <CtaBanner />
    </div>
  )
}
