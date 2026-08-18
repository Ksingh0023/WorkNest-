import React from 'react'

export default function Footer() {
  const handleAnchorClick = (e, href) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href)
      if (el) {
        e.preventDefault()
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="border-t border-white/[0.08] bg-[#040509] text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        
        {/* ── TOP: Brand Statement & Navigation Columns ────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1.8fr] gap-10 lg:gap-16 items-start pb-12 sm:pb-16">
          
          {/* Brand & Positioning */}
          <div className="flex flex-col items-start max-w-md">
            {/* Logo + Name */}
            <a
              href="#"
              className="flex items-center gap-2.5 mb-4 group focus-visible:outline-2 focus-visible:outline-violet-400 rounded-lg"
              aria-label="WorkNest Home"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#5e56e8] to-[#4338ca] flex items-center justify-center shadow-md shadow-[#5e56e8]/20 flex-shrink-0">
                <svg
                  width="14"
                  height="14"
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
              <span className="font-extrabold text-lg tracking-tight text-white">
                WorkNest
              </span>
            </a>

            {/* Brand Statement */}
            <h3 className="text-sm sm:text-base font-semibold text-slate-200 mb-2 leading-snug">
              One focused workspace for planning, priorities, and progress.
            </h3>

            {/* Supporting Text */}
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
              WorkNest helps teams organize the work that matters, keep priorities visible, and move projects forward with less friction.
            </p>
          </div>

          {/* 3 Navigation Groups */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 lg:gap-8 w-full">
            
            {/* Column 1: Product */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                Product
              </span>
              <ul className="flex flex-col gap-2 text-xs sm:text-sm list-none p-0 m-0">
                <li>
                  <a
                    href="#product"
                    onClick={(e) => handleAnchorClick(e, '#product')}
                    className="hover:text-white transition-colors duration-150"
                  >
                    Product
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    onClick={(e) => handleAnchorClick(e, '#features')}
                    className="hover:text-white transition-colors duration-150"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    onClick={(e) => handleAnchorClick(e, '#how-it-works')}
                    className="hover:text-white transition-colors duration-150"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="#sandbox"
                    onClick={(e) => handleAnchorClick(e, '#sandbox')}
                    className="hover:text-white transition-colors duration-150"
                  >
                    Live Sandbox
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: WorkNest */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                WorkNest
              </span>
              <ul className="flex flex-col gap-2 text-xs sm:text-sm list-none p-0 m-0">
                <li>
                  <a
                    href="#philosophy"
                    onClick={(e) => handleAnchorClick(e, '#philosophy')}
                    className="hover:text-white transition-colors duration-150"
                  >
                    Our Approach
                  </a>
                </li>
                <li>
                  <a
                    href="#final-cta"
                    onClick={(e) => handleAnchorClick(e, '#final-cta')}
                    className="hover:text-white transition-colors duration-150"
                  >
                    Start Planning
                  </a>
                </li>
                <li>
                  <a
                    href="#product"
                    onClick={(e) => handleAnchorClick(e, '#product')}
                    className="hover:text-white transition-colors duration-150"
                  >
                    About WorkNest
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Resources */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                Resources
              </span>
              <ul className="flex flex-col gap-2 text-xs sm:text-sm list-none p-0 m-0">
                <li>
                  <a
                    href="#product"
                    onClick={(e) => handleAnchorClick(e, '#product')}
                    className="hover:text-white transition-colors duration-150"
                  >
                    Product Overview
                  </a>
                </li>
                <li>
                  <a
                    href="#final-cta"
                    onClick={(e) => handleAnchorClick(e, '#final-cta')}
                    className="hover:text-white transition-colors duration-150"
                  >
                    Getting Started
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    className="text-left hover:text-white transition-colors duration-150 cursor-pointer p-0 bg-transparent border-0 text-xs sm:text-sm text-slate-400"
                  >
                    Help & Support
                  </button>
                </li>
              </ul>
            </div>

          </div>

        </div>

        {/* ── BOTTOM BAR: Copyright & Legal Links ──────────────── */}
        <div className="pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="text-center sm:text-left">
            © 2026 WorkNest. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              className="hover:text-white transition-colors duration-150 cursor-pointer bg-transparent border-0 text-xs text-slate-400 p-0"
            >
              Privacy
            </button>
            <button
              type="button"
              className="hover:text-white transition-colors duration-150 cursor-pointer bg-transparent border-0 text-xs text-slate-400 p-0"
            >
              Terms
            </button>
          </div>
        </div>

      </div>
    </footer>
  )
}
