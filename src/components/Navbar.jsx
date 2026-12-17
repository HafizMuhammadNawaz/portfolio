import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '../data/portfolioData'
import BrandLogo from './BrandLogo'

/**
 * Sticky crisp white navigation bar featuring the pill-style desktop menu
 * (Home, About, Projects, Services, FAQ, Contact) matching the reference screenshot.
 */
export default function Navbar() {
  const [openPath, setOpenPath] = useState(null)
  const { pathname } = useLocation()
  const menuOpen = openPath === pathname

  const pillNavLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
      isActive
        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold text-white shadow-sm shadow-blue-500/25'
        : 'text-slate-700 hover:bg-sky-50 hover:text-blue-700'
    }`

  const mobileLinkClass = ({ isActive }) =>
    `rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold text-white'
        : 'text-black hover:bg-sky-50 hover:text-blue-700'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Go to Home" className="shrink-0">
          <BrandLogo />
        </Link>

        {/* Pill Navigation Container */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1.5 shadow-sm lg:flex"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={pillNavLinkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/contact"
            className="rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-700/20 transition hover:bg-blue-800"
          >
            Hire Me
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-black transition hover:bg-slate-100 lg:hidden"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={mobileLinkClass}
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-2 rounded-full bg-blue-700 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Hire Me
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
