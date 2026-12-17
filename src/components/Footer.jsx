import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { navLinks, profile, services } from '../data/portfolioData'
import BrandLogo from './BrandLogo'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Clean light-themed multi-column footer with black headings and centralized links.
 */
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center">
              <BrandLogo />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-black">
              {profile.subheadline}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-black shadow-xs transition hover:border-blue-300 hover:text-blue-700"
                >
                  {social.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-black">Pages</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-black transition hover:text-blue-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-black">
              Focus Areas
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    className="text-sm text-black transition hover:text-blue-700"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-black">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-black">
              <li className="break-all">{profile.email}</li>
              <li>{profile.phone}</li>
              <li>{profile.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-black sm:flex-row">
          <p>
            © {CURRENT_YEAR} {profile.brandName} — {profile.role}.
          </p>
          <p>{profile.availability}</p>
        </div>
      </div>
    </footer>
  )
}
