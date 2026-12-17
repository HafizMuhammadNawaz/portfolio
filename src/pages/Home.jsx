import { ArrowRight, Brain, CheckCircle2, Cpu, Database, FileDown, Rocket, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import profileImg from '../assets/profile.png'
import CtaBanner from '../components/CtaBanner'
import DevelopmentLifecycle from '../components/DevelopmentLifecycle'
import FloatingHeroIcons from '../components/FloatingHeroIcons'
import ProjectCardGrid from '../components/ProjectCardGrid'
import SectionHeader from '../components/SectionHeader'
import SocialCircleLinks from '../components/SocialCircleLinks'
import TechToolbox from '../components/TechToolbox'
import {
  expertisePillars,
  featuredProjects,
  highlights,
  profile,
  services,
} from '../data/portfolioData'

const PILLAR_ICONS = [Brain, Cpu, Workflow, Database]

/**
 * Home landing page on a crisp white background with black typography,
 * borderless hero portrait with 4 floating icons, and AI/ML Engineer resume sections.
 */
export default function Home() {
  return (
    <div className="bg-white text-black">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-96 w-full max-w-5xl -translate-x-1/2 rounded-full bg-gradient-to-r from-sky-100/90 via-blue-100/70 to-cyan-100/80 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {profile.availability}
            </span>

            <p className="mt-6 text-sm font-bold uppercase tracking-wider text-blue-700">
              {profile.heroEyebrow}
            </p>

            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-black sm:text-5xl lg:text-6xl">
              {profile.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-black sm:text-lg">
              {profile.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#featured-projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:from-sky-600 hover:to-blue-700"
              >
                <Rocket className="h-4 w-4" />
                <span>Explore My Projects</span>
              </a>

              <a
                href={profile.resumeUrl}
                download="Hafiz-Muhammad-Nawaz-Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-black shadow-xs transition hover:border-blue-300 hover:bg-sky-50/60"
              >
                <FileDown className="h-4 w-4 text-cyan-600" />
                <span>Download CV</span>
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-black transition hover:text-blue-700"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4 text-cyan-600" />
              </Link>
            </div>

            {/* Circular GitHub & LinkedIn Icon Buttons */}
            <div className="mt-5">
              <SocialCircleLinks />
            </div>
          </div>

          {/* Portrait Image (Opposite Hero Text — Borderless with 4 Floating Icons + Floating Role/About Pill Below) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="relative flex items-center justify-center px-6 pt-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-sky-100 via-blue-100/80 to-cyan-100/70 blur-3xl"
                />

                <FloatingHeroIcons />

                <img
                  src={profileImg}
                  alt={`${profile.fullName} — ${profile.role}`}
                  className="relative z-10 mx-auto block h-auto w-full max-w-[340px] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(15,23,42,0.16)] [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)]"
                />
              </div>

              <div className="relative z-20 -mt-4 flex justify-center">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white/95 px-4 py-2 text-xs font-semibold text-black shadow-lg shadow-slate-900/10 backdrop-blur-md transition hover:border-blue-300"
                >
                  <span className="h-2 w-2 rounded-full bg-cyan-500" />
                  <span>{profile.portraitTag}</span>
                  <span className="text-blue-700">About →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Stat Cards Row */}
      <section className="border-b border-slate-200 bg-white py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-5 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200/90 bg-white px-5 py-6 text-center shadow-xs transition hover:border-blue-200 hover:shadow-md"
            >
              <p className="font-mono text-3xl font-extrabold tracking-tight text-cyan-600 sm:text-4xl">
                {item.value}
              </p>
              <p className="mt-2 text-sm font-bold text-black">{item.label}</p>
              <p className="mt-1 font-mono text-xs text-slate-600">{item.sublabel}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Technical Toolbox (7x2 Framework Grid) */}
      <TechToolbox />

      {/* Core Capabilities */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Core Capabilities"
          title="Machine Learning, Generative AI & Backend Deployment"
          description="Practical engineering across data preprocessing, predictive modeling, LangChain/RAG workflows, n8n AI agents, and FastAPI + Docker services."
          align="center"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {expertisePillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length]
            return (
              <div
                key={pillar.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-black">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-black">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-black"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Featured Projects */}
      <section id="featured-projects" className="border-y border-slate-200 bg-slate-50/70 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="GitHub Portfolio"
              title="Featured Projects"
              description="Real repositories from github.com/HafizNawaz across Deep Learning, Machine Learning, Android Speech Tech, Flutter, and Web apps."
            />
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition hover:text-blue-800"
            >
              View all {featuredProjects.length} projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10">
            <ProjectCardGrid projects={featuredProjects.slice(0, 6)} />
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What I Do"
            title="AI/ML & Data Engineering Services"
            description="Focused on reliable machine learning pipelines, Generative AI automation, and clean FastAPI + Docker deployments."
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.slice(0, 4).map((service) => (
              <div
                key={service.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-700">
                    {service.category}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-black">
                    {service.timeline}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-black">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-black">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {service.deliverables.slice(0, 2).map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs font-medium text-black">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-black shadow-xs transition hover:border-blue-300 hover:bg-sky-50/50"
            >
              See All Services &amp; Workflow
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <DevelopmentLifecycle />

      <CtaBanner />
    </div>
  )
}
