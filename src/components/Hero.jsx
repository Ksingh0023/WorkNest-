import React from 'react'
import {
  ArrowRight,
  Play,
  CheckCircle2,
  Calendar,
  Clock,
  Check,
  CircleDot,
  Layers,
} from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative pt-10 pb-20 sm:pt-14 sm:pb-28 lg:pt-18 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-14 xl:gap-18 items-center">
        
        {/* ── Left Column: Editorial Content & CTAs ─────────────── */}
        <div className="flex flex-col items-start text-left">
          
          {/* Eyebrow */}
          <div className="eyebrow-badge mb-6 sm:mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5e56e8]" />
            <span>For Teams That Move Work Forward</span>
          </div>

          {/* Headline */}
          <h1 className="text-editorial-title text-4xl sm:text-6xl lg:text-[4rem] mb-6 sm:mb-7">
            Bring every moving part{' '}
            <span className="text-[#a5b4fc]">into focus.</span>
          </h1>

          {/* Subheading */}
          <p className="text-editorial-sub text-base sm:text-lg lg:text-xl max-w-xl mb-8 sm:mb-10 font-normal">
            WorkNest connects projects, tasks, priorities, and deadlines in one focused workspace—giving your team a clearer path from planning to progress.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-10 sm:mb-12">
            <a
              href="#cta"
              className="btn-primary justify-center text-center text-sm sm:text-base py-3.5 px-7"
            >
              <span>Start Planning</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            <a
              href="#how-it-works"
              className="btn-secondary justify-center text-center text-sm sm:text-base py-3.5 px-6"
            >
              <Play size={12} className="text-slate-400" fill="currentColor" aria-hidden="true" />
              <span>See How It Works</span>
            </a>
          </div>

          {/* Supporting Points */}
          <div className="flex flex-wrap items-center gap-y-2.5 gap-x-6 sm:gap-x-8 text-xs sm:text-sm text-slate-400 pt-5 border-t border-white/[0.07] w-full">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#5e56e8] flex-shrink-0" />
              <span>Quick to organize</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#5e56e8] flex-shrink-0" />
              <span>Built for growing teams</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#5e56e8] flex-shrink-0" />
              <span>Progress at a glance</span>
            </div>
          </div>

        </div>

        {/* ── Right Column: Compact Integrated Product Preview ──── */}
        <div className="relative w-full flex justify-center lg:justify-end">
          <div className="w-full max-w-[540px] rounded-xl border border-white/[0.09] bg-[#0e1017] shadow-xl overflow-hidden flex flex-col">
            
            {/* Interface Header */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-white/[0.07] bg-[#12151e] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-6 h-6 rounded-md bg-[#5e56e8]/20 border border-[#5e56e8]/30 flex items-center justify-center text-xs font-bold text-[#c7d2fe] flex-shrink-0">
                  <Layers size={13} />
                </div>
                <div className="flex items-center gap-2 truncate text-xs">
                  <span className="font-semibold text-white truncate">WorkNest</span>
                  <span className="text-slate-500">/</span>
                  <span className="text-slate-300 truncate">Core Operations</span>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-[0.68rem] font-semibold px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-slate-300">
                  This Week
                </span>
                <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-medium text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="hidden sm:inline">Active</span>
                </span>
              </div>
            </div>

            {/* Interface Body */}
            <div className="p-4 sm:p-5 flex flex-col gap-4 bg-[#0a0c12]">
              
              {/* Top Overview Split (Progress + Upcoming Deadline) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Weekly Progress Card */}
                <div className="p-3.5 rounded-lg border border-white/[0.06] bg-[#11141d] flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-medium">Weekly Cycle</span>
                    <span className="font-mono font-bold text-white">74%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-[#5e56e8] rounded-full"
                      style={{ width: '74%' }}
                    />
                  </div>
                  <span className="text-[0.68rem] text-slate-500">14 of 19 deliverables completed</span>
                </div>

                {/* Next Deadline Card */}
                <div className="p-3.5 rounded-lg border border-white/[0.06] bg-[#11141d] flex flex-col justify-between gap-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-medium flex items-center gap-1.5">
                      <Calendar size={12} className="text-[#5e56e8]" />
                      <span>Next Deadline</span>
                    </span>
                    <span className="text-[0.65rem] font-semibold px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-300 border border-amber-500/20">
                      Friday
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-white truncate">
                    Q3 Platform Milestone
                  </div>
                  <div className="flex items-center gap-1.5 text-[0.68rem] text-slate-500">
                    <Clock size={11} />
                    <span>Oct 24 · 5:00 PM</span>
                  </div>
                </div>
              </div>

              {/* 3 Project / Task Rows */}
              <div className="flex flex-col gap-2">
                <div className="text-[0.68rem] font-bold text-slate-500 uppercase tracking-wider px-1">
                  Active Sprint Deliverables
                </div>

                {/* Task Row 1 */}
                <div className="p-3 rounded-lg border border-white/[0.06] bg-[#11141d] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-3.5 h-3.5 rounded border border-[#5e56e8] flex items-center justify-center flex-shrink-0">
                      <div className="w-1.5 h-1.5 rounded-sm bg-[#5e56e8]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-slate-200 truncate">
                        Configure cloud container deployments
                      </div>
                      <div className="text-[0.68rem] text-slate-500">DevOps & Infrastructure</div>
                    </div>
                  </div>
                  <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/20 flex-shrink-0">
                    In Progress
                  </span>
                </div>

                {/* Task Row 2 */}
                <div className="p-3 rounded-lg border border-white/[0.06] bg-[#11141d] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-3.5 h-3.5 rounded border border-slate-600 flex items-center justify-center flex-shrink-0">
                      <CircleDot size={10} className="text-slate-500" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-slate-200 truncate">
                        Define cross-team sprint roadmap
                      </div>
                      <div className="text-[0.68rem] text-slate-500">Planning & Operations</div>
                    </div>
                  </div>
                  <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/20 flex-shrink-0">
                    In Review
                  </span>
                </div>

                {/* Task Row 3 */}
                <div className="p-3 rounded-lg border border-white/[0.06] bg-[#11141d] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-3.5 h-3.5 rounded bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 flex-shrink-0">
                      <Check size={10} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-slate-400 line-through truncate">
                        System architecture & benchmark audit
                      </div>
                      <div className="text-[0.68rem] text-slate-500">Engineering Quality</div>
                    </div>
                  </div>
                  <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 flex-shrink-0">
                    Completed
                  </span>
                </div>
              </div>

              {/* Bottom Activity Status */}
              <div className="pt-2 border-t border-white/[0.05] flex items-center justify-between text-[0.68rem] text-slate-400 px-1">
                <span>3 active contributors</span>
                <span className="text-slate-500">Synced 2m ago</span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
