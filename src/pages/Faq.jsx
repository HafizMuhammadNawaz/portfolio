import { ChevronDown, HelpCircle, Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { faqs } from '../data/portfolioData'

/**
 * Light-themed FAQ page covering AI/ML Engineering, GenAI/n8n, FastAPI/Docker, and background.
 */
export default function Faq() {
  const categories = ['All', ...new Set(faqs.map((faq) => faq.category))]
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null)

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const visibleFaqs = faqs.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory
    const matchesSearch =
      !normalizedQuery ||
      faq.question.toLowerCase().includes(normalizedQuery) ||
      faq.answer.toLowerCase().includes(normalizedQuery)
    return matchesCategory && matchesSearch
  })

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="bg-white text-black">
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Quick answers about my Machine Learning workflows, LangChain/RAG & n8n automation stack, FastAPI/Docker deployments, and availability."
      />

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Search & Category Controls */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? 'bg-blue-700 text-white shadow-sm shadow-blue-700/20'
                      : 'border border-slate-200 bg-white text-black hover:border-blue-300 hover:bg-sky-50/50'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <label className="relative block sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-black placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </label>
        </div>

        {/* Accordion List */}
        <div className="mt-8 space-y-4">
          {visibleFaqs.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
              <p className="text-base font-semibold text-black">No matching questions found.</p>
              <p className="mt-1 text-sm text-black">
                Try clearing your search or reach out directly via the Contact page.
              </p>
            </div>
          ) : (
            visibleFaqs.map((faq) => {
              const isOpen = openId === faq.id
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition hover:border-slate-300"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                        {faq.category}
                      </span>
                      <h2 className="mt-1 text-base font-bold text-black sm:text-lg">
                        {faq.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/70 px-6 py-4 text-sm leading-relaxed text-black">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>

        {/* Still Have Questions */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-blue-200 bg-sky-50/70 p-8 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-700 text-white">
              <HelpCircle className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-black">Have a specific question?</h3>
              <p className="mt-1 text-sm text-black">
                Send a message anytime and I&apos;ll get back to you promptly.
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="shrink-0 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Contact Me
          </Link>
        </div>
      </section>
    </div>
  )
}
