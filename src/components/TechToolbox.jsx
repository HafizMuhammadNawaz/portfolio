/**
 * 7x2 white card showcase grid matching the "CORE TECHNICAL TOOLBOX / Technologies & Frameworks I Build With" design,
 * populated with Hafiz Muhammad Nawaz's AI/ML Engineer stack from his resume.
 */

const TOOLBOX_ITEMS = [
  {
    name: 'Python',
    subtitle: 'Core ML Language',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <path
          d="M19.8 6c-6.4 0-6 2.8-6 2.8v3h6.2v1.2H11.5S7 12.5 7 19.3s3.9 6.5 3.9 6.5h2.3v-3.1s-.1-3.9 3.8-3.9h6.3s3.6.1 3.6-3.5V9.6S27.5 6 19.8 6Zm-3.4 2.1a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z"
          fill="#3776AB"
        />
        <path
          d="M20.2 34c6.4 0 6-2.8 6-2.8v-3H20v-1.2h8.5S33 27.5 33 20.7s-3.9-6.5-3.9-6.5h-2.3v3.1s.1 3.9-3.8 3.9h-6.3s-3.6-.1-3.6 3.5v5.7S12.5 34 20.2 34Zm3.4-2.1a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    name: 'Machine Learning',
    subtitle: 'Scikit-Learn & EDA',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <rect x="5" y="5" width="30" height="30" rx="8" fill="#EFF6FF" />
        <circle cx="13" cy="25" r="3" fill="#2563EB" />
        <circle cx="20" cy="14" r="3" fill="#F97316" />
        <circle cx="28" cy="22" r="3" fill="#2563EB" />
        <path
          d="M15.2 22.8 18.5 16.5M22.2 16l4 4.2M16 24.5l9-1.8"
          stroke="#1E40AF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'LangChain',
    subtitle: 'LLM Orchestration',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <rect x="5" y="5" width="30" height="30" rx="8" fill="#ECFDF5" />
        <path
          d="M14.5 23.5a4.5 4.5 0 0 1 0-6.4l3-3a4.5 4.5 0 0 1 6.4 6.4l-1.2 1.2"
          stroke="#059669"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M25.5 16.5a4.5 4.5 0 0 1 0 6.4l-3 3a4.5 4.5 0 0 1-6.4-6.4l1.2-1.2"
          stroke="#0F766E"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'RAG Pipelines',
    subtitle: 'Retrieval & Search',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <rect x="5" y="5" width="30" height="30" rx="8" fill="#EEF2FF" />
        <circle cx="18" cy="18" r="6.5" stroke="#4F46E5" strokeWidth="2.5" />
        <path d="M23 23l6.5 6.5" stroke="#4F46E5" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="18" cy="18" r="2.2" fill="#06B6D4" />
      </svg>
    ),
  },
  {
    name: 'n8n AI Agents',
    subtitle: 'Workflow Automation',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <rect x="5" y="5" width="30" height="30" rx="8" fill="#FFF1F2" />
        <circle cx="11.5" cy="20" r="3" fill="#EA4B71" />
        <circle cx="21" cy="14" r="3" fill="#EA4B71" />
        <circle cx="21" cy="26" r="3" fill="#EA4B71" />
        <circle cx="29" cy="20" r="3" fill="#EA4B71" />
        <path
          d="M14 18.5 18.5 15.5M14 21.5l4.5 3M23.5 15.5 26.8 18.2M23.5 24.5l3.3-2.7"
          stroke="#BE123C"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'FastAPI',
    subtitle: 'High-Speed APIs',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <circle cx="20" cy="20" r="14" fill="#059669" />
        <path
          d="M21.5 10.5 14 21.5h5.5l-1 8 7.5-11h-5.5l1-8Z"
          fill="#FFFFFF"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Pydantic',
    subtitle: 'Data Validation',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <rect x="6" y="6" width="28" height="28" rx="8" fill="#E92063" />
        <path
          d="M14 21l4 4 8-9"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Docker',
    subtitle: 'App Containers',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <rect x="10" y="16" width="4.5" height="4" rx="0.8" fill="#2496ED" />
        <rect x="15.5" y="16" width="4.5" height="4" rx="0.8" fill="#2496ED" />
        <rect x="21" y="16" width="4.5" height="4" rx="0.8" fill="#2496ED" />
        <rect x="15.5" y="11" width="4.5" height="4" rx="0.8" fill="#2496ED" />
        <rect x="21" y="11" width="4.5" height="4" rx="0.8" fill="#2496ED" />
        <path
          d="M7.5 21.5h21.8c1.7 0 3.2-.7 4.2-1.8.8.9 1.1 2 .9 3.2-.5 4.4-4.7 8.1-11.9 8.1-8.8 0-14-4.3-15-9.5Z"
          fill="#1D63ED"
        />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    subtitle: 'Relational DB',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <ellipse cx="20" cy="12" rx="10.5" ry="4.5" fill="#336791" />
        <path
          d="M9.5 12v14.5c0 2.5 4.7 4.5 10.5 4.5s10.5-2 10.5-4.5V12"
          stroke="#336791"
          strokeWidth="2.4"
          fill="#EBF4FA"
        />
        <path
          d="M9.5 19c0 2.5 4.7 4.5 10.5 4.5s10.5-2 10.5-4.5"
          stroke="#336791"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    name: 'Power BI',
    subtitle: 'BI Dashboards',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <rect x="9" y="21" width="5.5" height="11" rx="1.5" fill="#F2C811" />
        <rect x="17" y="15" width="5.5" height="17" rx="1.5" fill="#E8B100" />
        <rect x="25" y="9" width="5.5" height="23" rx="1.5" fill="#C98A00" />
      </svg>
    ),
  },
  {
    name: 'Tableau',
    subtitle: 'Visual Analytics',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <path d="M20 7v26M7 20h26" stroke="#E97627" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M12 10v6M9 13h6" stroke="#1F77B4" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M28 10v6M25 13h6" stroke="#59A14F" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M12 24v6M9 27h6" stroke="#E15759" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M28 24v6M25 27h6" stroke="#4E79A7" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Swagger UI',
    subtitle: 'API Testing & Docs',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <circle cx="20" cy="20" r="14" fill="#85EA2D" />
        <text
          x="20"
          y="23.5"
          textAnchor="middle"
          fill="#173647"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="ui-monospace, monospace"
        >
          {`{...}`}
        </text>
      </svg>
    ),
  },
  {
    name: 'HTML & CSS',
    subtitle: 'Web Foundations',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <path d="M7.5 8h25l-2.3 21.5L20 33l-10.2-3.5L7.5 8Z" fill="#E34F26" />
        <path d="M20 10.5v20l8-2.7 1.8-17.3H20Z" fill="#EF652A" />
        <path
          d="M13.5 15h13l-.4 3.5h-9l.3 3h8.3l-.7 6.5-5 1.5-5-1.5-.3-3.5h3.2l.2 1.7 2 .6 2-.6.3-2.7h-8.3l-.6-8.5Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Git & GitHub',
    subtitle: 'Version Control',
    icon: (
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <path
          d="M20 5.5 34.5 20 20 34.5 5.5 20 20 5.5Z"
          fill="#F05032"
        />
        <circle cx="17" cy="15.5" r="2.2" fill="#FFFFFF" />
        <circle cx="17" cy="24.5" r="2.2" fill="#FFFFFF" />
        <circle cx="24" cy="20" r="2.2" fill="#FFFFFF" />
        <path
          d="M17 15.5v9M17 15.5l7 4.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
]

/**
 * Clean 7x2 white card toolbox grid showcasing technologies & frameworks.
 */
export default function TechToolbox() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
          CORE TECHNICAL TOOLBOX
        </p>
        <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
          Technologies &amp; Frameworks I Build With
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {TOOLBOX_ITEMS.map((item) => (
          <div
            key={item.name}
            className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-white px-3 py-5 text-center shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
          >
            <div className="flex h-10 w-10 items-center justify-center">{item.icon}</div>
            <h3 className="mt-3 text-sm font-bold text-black">{item.name}</h3>
            <p className="mt-1 font-mono text-[11px] text-slate-600">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
