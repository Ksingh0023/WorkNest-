import React, { useState, useEffect } from 'react'
import { Menu, X, ArrowRight } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Philosophy', href: '#philosophy' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (e, href) => {
    setMobileMenuOpen(false)
    const el = document.querySelector(href)
    if (el) {
      e.preventDefault()
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        isScrolled
          ? 'bg-[#060713]/90 backdrop-blur-md border-b border-white/[0.08] shadow-lg shadow-black/30'
          : 'bg-[#060713]/70 backdrop-blur-sm border-b border-white/[0.05]'
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* ── Left: WorkNest Brand (Positioned slightly closer to the left edge) ─ */}
        <a
          href="#"
          className="-ml-1 sm:-ml-2 lg:-ml-2.5 flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-2 focus-visible:outline-violet-400 rounded-lg flex-shrink-0"
          aria-label="WorkNest Home"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 flex items-center justify-center shadow-md shadow-violet-900/30 flex-shrink-0">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
            </svg>
          </div>
          <span className="font-extrabold text-base sm:text-xl tracking-tight text-white">
            WorkNest
          </span>
        </a>

        {/* ── Center: Desktop Navigation Links ───────────────── */}
        <div className="hidden md:flex items-center gap-7 lg:gap-9 text-xs lg:text-sm font-medium text-slate-300">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={(e) => handleLinkClick(e, href)}
              className="hover:text-white transition-colors duration-150 py-1"
            >
              {label}
            </a>
          ))}
        </div>

        {/* ── Right: Desktop Actions (Log in + Start Planning) ─ */}
        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          <button
            type="button"
            className="text-xs lg:text-sm font-medium text-slate-300 hover:text-white transition-colors py-1 px-2"
          >
            Log in
          </button>
          <a
            href="#final-cta"
            onClick={(e) => handleLinkClick(e, '#final-cta')}
            className="inline-flex items-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 border border-violet-400/25 shadow-md shadow-violet-900/20 transition-all"
          >
            <span>Start Planning</span>
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>

        {/* ── Mobile: Hamburger Toggle Button ────────────────── */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-violet-400"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile Navigation Dropdown Panel ─────────────────── */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/[0.08] bg-[#0c0e22]/98 backdrop-blur-2xl px-5 pt-3 pb-6 flex flex-col gap-3 shadow-2xl">
          {/* Links */}
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => handleLinkClick(e, href)}
                className="py-2.5 px-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.04] transition-colors"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="h-px bg-white/[0.08] my-1" />

          {/* Actions */}
          <div className="flex flex-col gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 px-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.04] text-left transition-colors"
            >
              Log in
            </button>
            <a
              href="#final-cta"
              onClick={(e) => handleLinkClick(e, '#final-cta')}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 border border-violet-400/30 text-center transition-all shadow-md shadow-violet-900/30"
            >
              <span>Start Planning</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
