import React from 'react'
import {
  ArrowRight,
  Sparkles,
  Layers,
  Target,
  Zap,
  TrendingUp,
  Clock,
} from 'lucide-react'

const MOMENTUM_STAGES = [
  { id: 'plan', label: 'Plan', icon: Layers, status: 'completed' },
  { id: 'prioritize', label: 'Prioritize', icon: Target, status: 'completed' },
  { id: 'execute', label: 'Execute', icon: Zap, status: 'active' },
  { id: 'progress', label: 'Progress', icon: TrendingUp, status: 'upcoming' },
]

export default function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative"
      aria-label="Call to action"
    >
      {/* Anchor for compatibility with #cta */}
      <div id="cta" className="relative -top-20 pointer-events-none" aria-hidden="true" />

      {/* ── Compact & Refined Closing Panel (1050–1150px max width) ─ */}
      <div className="w-full rounded-2xl sm:rounded-3xl border border-white/[0.09] bg-[#06070d] p-6 sm:p-10 lg:p-12 shadow-xl relative overflow-hidden flex flex-col items-center text-center">
        
        {/* Subtle Precision Grid Backdrop */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
          aria-hidden="true"
        />

        {/* ── TOP: Minimal WorkNest Mark ───────────────────────── */}
        <div className="relative z-10 flex items-center gap-2 mb-4 sm:mb-5">
          <div className="w-6 h-6 rounded-md bg-[#5e56e8] flex items-center justify-center shadow-md shadow-[#5e56e8]/25">
            <svg
              width="12"
              height="12"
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
          <span className="text-[0.68rem] font-bold uppercase tracking-widest text-slate-400">
            WorkNest
          </span>
        </div>

        {/* ── CENTER: Eyebrow, Heading, Subheading ─────────────── */}
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center mb-6 sm:mb-7">
          {/* Eyebrow */}
          <div className="eyebrow-badge mb-3.5 sm:mb-4">
            <Sparkles size={11} className="text-[#5e56e8]" />
            <span>Ready When You Are</span>
          </div>

          {/* Main Heading */}
          <h2 className="text-editorial-title text-2xl sm:text-4xl lg:text-[2.75rem] mb-3.5 sm:mb-4 leading-[1.12]">
            Make the next task the{' '}
            <span className="text-[#a5b4fc]">easiest one to start.</span>
          </h2>

          {/* Subheading */}
          <p className="text-editorial-sub text-sm sm:text-base lg:text-lg max-w-xl mx-auto font-normal leading-relaxed">
            WorkNest gives your team one focused place to turn plans into visible progress.
          </p>
        </div>

        {/* ── Primary CTA & Supporting Text ────────────────────── */}
        <div className="relative z-10 flex flex-col items-center gap-2.5 mb-8 sm:mb-10 w-full sm:w-auto">
          <a
            href="#final-cta"
            className="btn-primary py-3 px-7 sm:py-3.5 sm:px-8 text-sm sm:text-base font-semibold shadow-md shadow-[#5e56e8]/25 w-full sm:w-auto justify-center text-center"
          >
            <span>Start Planning</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>

          <span className="text-[0.72rem] sm:text-xs text-slate-400 font-normal">
            Plan clearly. Work confidently.
          </span>
        </div>

        {/* ── BELOW CTA: Compact Work Momentum Sequence & Task Strip */}
        <div className="relative z-10 w-full max-w-xl flex flex-col items-center gap-3.5">
          
          {/* Horizontal Work Momentum Nodes */}
          <div className="relative w-full flex flex-col md:flex-row items-center justify-between gap-3 md:gap-0 p-3 sm:p-4 rounded-xl border border-white/[0.07] bg-[#0c0e18]/90">
            
            {/* Desktop Connecting Line behind nodes */}
            <div
              className="hidden md:block absolute top-1/2 left-[12%] right-[12%] h-px bg-white/[0.08] -translate-y-1/2 pointer-events-none z-0"
              aria-hidden="true"
            />

            {MOMENTUM_STAGES.map((stage) => {
              const Icon = stage.icon
              const isActive = stage.status === 'active'
              const isCompleted = stage.status === 'completed'

              return (
                <div
                  key={stage.id}
                  className="relative z-10 flex items-center md:flex-col gap-2.5 md:gap-1.5 w-full md:w-auto justify-start md:justify-center px-2"
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-colors flex-shrink-0 bg-[#07080e] ${
                      isActive
                        ? 'border-[#5e56e8] text-[#c7d2fe] shadow-sm shadow-[#5e56e8]/30 ring-2 ring-[#5e56e8]/20'
                        : isCompleted
                        ? 'border-emerald-500/40 text-emerald-400'
                        : 'border-white/[0.08] text-slate-500'
                    }`}
                  >
                    <Icon size={14} aria-hidden="true" />
                  </div>

                  <span
                    className={`text-[0.68rem] font-bold uppercase tracking-wider ${
                      isActive
                        ? 'text-white'
                        : isCompleted
                        ? 'text-slate-300'
                        : 'text-slate-500'
                    }`}
                  >
                    {stage.label}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Small Realistic WorkNest Task Strip */}
          <div className="w-full p-2.5 sm:p-3 rounded-lg border border-white/[0.05] bg-[#090b11] flex flex-wrap items-center justify-between gap-2.5 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-1.5 h-1.5 rounded-full bg-[#5e56e8]" />
              <span className="font-bold text-white truncate text-[0.72rem] sm:text-xs">Website redesign</span>
              <span className="text-slate-500 hidden sm:inline">·</span>
              <span className="text-slate-400 truncate text-[0.68rem] sm:text-xs">3 tasks remaining</span>
            </div>

            <div className="flex items-center gap-2.5 flex-shrink-0">
              <div className="flex items-center gap-1 text-slate-400 font-mono text-[0.68rem]">
                <Clock size={11} />
                <span>Due Friday</span>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.64rem] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                <span className="w-1 h-1 rounded-full bg-emerald-400" />
                <span>On track</span>
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
