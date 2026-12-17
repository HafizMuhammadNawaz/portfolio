import { profile } from '../data/portfolioData'

/**
 * Brand mark matching the <HMN/> dark glowing icon, full name in black, and <AI/ML Engineer /> tag.
 */
export default function BrandLogo() {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/60 bg-[#081226] shadow-[0_4px_16px_rgba(6,182,212,0.35)]">
        <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 bg-clip-text font-mono text-[11px] font-bold tracking-tighter text-transparent">
          &lt;HMN/&gt;
        </span>
      </span>

      <span className="flex flex-col leading-tight">
        <span className="text-sm font-bold tracking-tight text-black sm:text-base">
          {profile.brandName}
        </span>
        <span className="font-mono text-[11px] font-semibold tracking-wide text-cyan-600 sm:text-xs">
          {profile.shortTag}
        </span>
      </span>
    </span>
  )
}
