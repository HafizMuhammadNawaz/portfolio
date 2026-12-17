import { CheckCircle2, FileDown, GraduationCap, Sparkles } from 'lucide-react'
import profileImg from '../assets/profile.png'
import CtaBanner from '../components/CtaBanner'
import SocialCircleLinks from '../components/SocialCircleLinks'
import { featuredProjects, profile } from '../data/portfolioData'

/**
 * About Me page matching the 4-part reference layout:
 * 1) Profile Card + Engineering Philosophy
 * 2) Comprehensive Skills Matrix (4-column progress cards)
 * 3) Practical Work Experience timeline card
 * 4) Formal Education + Key Projects & Future Plans two-column grid
 */
export default function About() {
  const { aboutPhilosophy, education, futurePlans, practicalExperience, skillsMatrix } = profile

  return (
    <div className="bg-white text-black">
      {/* Section 1: Profile Card + Engineering Philosophy */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-sky-50/60 via-white to-white py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-72 w-96 rounded-full bg-cyan-100/50 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Profile Summary Card */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-xl shadow-blue-900/5">
              <div className="mx-auto h-36 w-36 overflow-hidden rounded-2xl border-2 border-cyan-500 bg-gradient-to-b from-sky-50 to-blue-50 shadow-md">
                <img
                  src={profileImg}
                  alt={`${profile.fullName} — ${profile.role}`}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-black">
                {profile.fullName}
              </h1>
              <p className="mt-1 font-mono text-xs font-semibold text-cyan-700">
                {profile.role} | GenAI &amp; Automation
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600">{profile.location}</p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-left">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3">
                  <p className="text-[11px] font-medium text-slate-500">Experience</p>
                  <p className="mt-0.5 text-base font-extrabold text-black">1+ Yr</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3">
                  <p className="text-[11px] font-medium text-slate-500">Projects</p>
                  <p className="mt-0.5 text-base font-extrabold text-black">6+ Completed</p>
                </div>
              </div>

              <a
                href={profile.resumeUrl}
                download="Hafiz-Muhammad-Nawaz-Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:from-cyan-600 hover:to-blue-700"
              >
                <FileDown className="h-4 w-4" />
                <span>Download CV / Resume (PDF)</span>
              </a>

              <div className="mt-5 flex justify-center">
                <SocialCircleLinks size="sm" />
              </div>
            </div>
          </div>

          {/* Right: Engineering Philosophy */}
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">
              {aboutPhilosophy.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
              {aboutPhilosophy.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-black">
              {aboutPhilosophy.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {aboutPhilosophy.badges.map((badge) => (
                <div key={badge} className="flex items-center gap-2.5 text-sm font-bold text-black">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-600" />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Comprehensive Skills Matrix */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">
              TECHNICAL PROFICIENCY
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
              Comprehensive Skills Matrix
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-black sm:text-base">
              Categorized technical capabilities honed through practical ML workflows, academic
              studies at the University of Lahore, and AI automation builds.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skillsMatrix.map((category) => (
              <div
                key={category.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-cyan-400 hover:shadow-md"
              >
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-500" />
                  <h3 className="text-base font-bold text-black">{category.title}</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {category.description}
                </p>

                <div className="mt-5 space-y-3.5">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-black">{skill.name}</span>
                        <span className="font-mono font-semibold text-cyan-700">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Practical Work Experience */}
      <section className="border-y border-slate-200 bg-sky-50/40 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-cyan-700">
              CAREER TIMELINE
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
              Practical Work Experience
            </h2>
          </div>

          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-2xl font-extrabold text-black">
                  {practicalExperience.role}
                </h3>
                <p className="mt-1 text-sm font-semibold text-cyan-700">
                  {practicalExperience.organization}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  {practicalExperience.location}
                </p>
              </div>
              <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-cyan-300 bg-cyan-50 px-4 py-1.5 font-mono text-xs font-semibold text-cyan-800">
                {practicalExperience.durationBadge}
              </span>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-black sm:text-base">
              {practicalExperience.summary}
            </p>

            <p className="mt-6 font-mono text-xs font-bold uppercase tracking-wider text-black">
              KEY RESPONSIBILITIES &amp; ENGINEERING HIGHLIGHTS:
            </p>

            <ul className="mt-4 space-y-2.5">
              {practicalExperience.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-black">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
              {practicalExperience.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-black"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Formal Education + Key Projects & Future Plans */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Left Column: Formal Education */}
          <div>
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-6 w-6 text-cyan-600" />
              <h2 className="text-2xl font-extrabold text-black">Formal Education</h2>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <h3 className="text-lg font-bold text-black">{education.degree}</h3>
                  <p className="mt-1 text-sm font-semibold text-cyan-700">
                    {education.institution}
                  </p>
                </div>
                <span className="inline-flex w-fit shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-black">
                  Higher Education Degree
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-black">
                  {education.period}
                </span>
                <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold text-emerald-800">
                  CGPA: {education.cgpa}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
                {education.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-xs leading-relaxed text-black sm:text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Future Plans Card (under Education on Left Column) */}
            <div className="mt-5 rounded-2xl border border-cyan-200 bg-sky-50/50 p-6 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-black">
                  Future Plans: {futurePlans.title}
                </h3>
                <span className="rounded-md border border-cyan-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-700">
                  Roadmap
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-black">
                {futurePlans.description}
              </p>
            </div>
          </div>

          {/* Right Column: Highlighted Resume Projects */}
          <div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-6 w-6 text-cyan-600" />
              <h2 className="text-2xl font-extrabold text-black">Highlighted Projects</h2>
            </div>

            <div className="mt-6 space-y-4">
              {featuredProjects.slice(0, 4).map((project, index) => (
                <div
                  key={project.id}
                  className={`rounded-2xl border p-5 shadow-xs transition ${
                    index === 0
                      ? 'border-cyan-300 bg-sky-50/30'
                      : 'border-slate-200 bg-white hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-black">{project.title}</h3>
                      <p className="mt-0.5 text-xs font-semibold text-cyan-700">
                        {project.category} • {project.highlight}
                      </p>
                    </div>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-black transition hover:border-blue-300 hover:text-blue-700"
                    >
                      GitHub ↗
                    </a>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-black sm:text-sm">
                    {project.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  )
}
