import React from 'react'
import {
  FolderKanban,
  CheckSquare,
  Activity,
  CheckCircle2,
} from 'lucide-react'

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-label="How WorkNest works"
    >
      {/* ── Section Header (Centered) ─────────────────────────── */}
      <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16 lg:mb-20">
        {/* Eyebrow */}
        <div className="eyebrow-badge mb-5 sm:mb-6">
          <span>How It Works</span>
        </div>

        {/* Main Heading */}
        <h2 className="text-editorial-title text-3xl sm:text-5xl lg:text-6xl mb-5 sm:mb-6">
          From scattered tasks to{' '}
          <span className="text-[#a5b4fc]">clear progress.</span>
        </h2>

        {/* Subheading */}
        <p className="text-editorial-sub text-base sm:text-lg lg:text-xl max-w-3xl mx-auto font-normal">
          WorkNest gives your team a simple way to organize the work, focus on priorities, and keep every project moving in the right direction.
        </p>
      </div>

      {/* ── Vertical Editorial Workflow (Connected 70–100px Spacing) ─ */}
      <div className="flex flex-col gap-12 sm:gap-16 lg:gap-20 max-w-6xl mx-auto">
        
        {/* ── STEP 1: Text Left / UI Right ─────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 xl:gap-16 items-center">
          {/* Text Content */}
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold text-[#c7d2fe] bg-[#5e56e8]/15 border border-[#5e56e8]/25 mb-3.5">
              <span>01</span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-300 font-sans uppercase tracking-wider text-[0.68rem]">Collection</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3.5 leading-snug">
              Bring work together
            </h3>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed font-normal max-w-lg">
              Collect projects, tasks, deadlines, and priorities in one organized workspace.
            </p>
          </div>

          {/* Mini UI Preview 1: Projects & Deadlines */}
          <div className="w-full rounded-2xl border border-white/[0.08] bg-[#0c0e16] p-4 sm:p-5 shadow-xl hover:border-white/[0.14] transition-colors">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <FolderKanban size={14} className="text-[#5e56e8]" />
                <span>All Projects & Deadlines</span>
              </div>
              <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded bg-white/[0.04] text-slate-400 border border-white/[0.06]">
                3 Active
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {/* Item 1 */}
              <div className="p-3 rounded-xl border border-white/[0.05] bg-[#080a10] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white truncate">Core Platform Redesign</div>
                  <div className="text-[0.68rem] text-slate-500">Design & Frontend</div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/20">
                    High
                  </span>
                  <span className="text-[0.68rem] text-slate-400 font-mono hidden sm:inline">Oct 24</span>
                </div>
              </div>

              {/* Item 2 */}
              <div className="p-3 rounded-xl border border-white/[0.05] bg-[#080a10] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white truncate">Mobile Onboarding Flow</div>
                  <div className="text-[0.68rem] text-slate-500">Product Growth</div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/20">
                    Normal
                  </span>
                  <span className="text-[0.68rem] text-slate-400 font-mono hidden sm:inline">Oct 28</span>
                </div>
              </div>

              {/* Item 3 */}
              <div className="p-3 rounded-xl border border-white/[0.05] bg-[#080a10] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-300 truncate">Q3 Performance Benchmarks</div>
                  <div className="text-[0.68rem] text-slate-500">Infrastructure</div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                    Completed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── STEP 2: UI Left / Text Right (Desktop) ───────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 xl:gap-16 items-center">
          {/* Mini UI Preview 2: Today's Priorities */}
          <div className="order-2 lg:order-1 w-full rounded-2xl border border-white/[0.08] bg-[#0c0e16] p-4 sm:p-5 shadow-xl hover:border-white/[0.14] transition-colors">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <CheckSquare size={14} className="text-[#5e56e8]" />
                <span>Today's Focus & Priorities</span>
              </div>
              <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/25">
                Target: Today
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {/* Task Group 1 */}
              <div className="p-3 rounded-xl border border-[#5e56e8]/25 bg-[#080a10] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-4 h-4 rounded border border-[#5e56e8] flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-sm bg-[#5e56e8]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white truncate">Finalize API authentication spec</div>
                    <div className="text-[0.68rem] text-slate-500">Due 2:00 PM · High Priority</div>
                  </div>
                </div>
                <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/20 flex-shrink-0">
                  In Progress
                </span>
              </div>

              {/* Task Group 2 */}
              <div className="p-3 rounded-xl border border-white/[0.05] bg-[#080a10] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-4 h-4 rounded border border-slate-600 flex items-center justify-center flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-300 truncate">Review frontend component contracts</div>
                    <div className="text-[0.68rem] text-slate-500">Due 5:00 PM · High Priority</div>
                  </div>
                </div>
                <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded bg-purple-500/15 text-purple-300 border border-purple-500/20 flex-shrink-0">
                  Planned
                </span>
              </div>

              {/* Task Group 3 */}
              <div className="p-3 rounded-xl border border-white/[0.05] bg-[#080a10] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-4 h-4 rounded border border-slate-600 flex items-center justify-center flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-400 truncate">Sync with design on modal states</div>
                    <div className="text-[0.68rem] text-slate-500">Tomorrow · Normal Priority</div>
                  </div>
                </div>
                <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded bg-slate-500/15 text-slate-400 border border-slate-500/20 flex-shrink-0">
                  Queued
                </span>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="order-1 lg:order-2 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold text-[#c7d2fe] bg-[#5e56e8]/15 border border-[#5e56e8]/25 mb-3.5">
              <span>02</span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-300 font-sans uppercase tracking-wider text-[0.68rem]">Planning</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3.5 leading-snug">
              Plan what matters
            </h3>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed font-normal max-w-lg">
              Turn your workload into a clear plan so everyone knows what needs attention next.
            </p>
          </div>
        </div>

        {/* ── STEP 3: Text Left / UI Right ─────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 xl:gap-16 items-center">
          {/* Text Content */}
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold text-[#c7d2fe] bg-[#5e56e8]/15 border border-[#5e56e8]/25 mb-3.5">
              <span>03</span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-300 font-sans uppercase tracking-wider text-[0.68rem]">Execution</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3.5 leading-snug">
              Move work forward
            </h3>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed font-normal max-w-lg">
              Track progress, stay aligned, and keep your projects moving without unnecessary complexity.
            </p>
          </div>

          {/* Mini UI Preview 3: Progress & Activity */}
          <div className="w-full rounded-2xl border border-white/[0.08] bg-[#0c0e16] p-4 sm:p-5 shadow-xl hover:border-white/[0.14] transition-colors">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Activity size={14} className="text-[#5e56e8]" />
                <span>Sprint Progress & Deliverables</span>
              </div>
              <span className="text-xs font-bold text-emerald-400 font-mono">
                86% On Pace
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full bg-slate-800/80 overflow-hidden mb-3">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#5e56e8] to-emerald-400"
                style={{ width: '86%' }}
              />
            </div>

            {/* Completed Tasks List */}
            <div className="flex flex-col gap-2 mb-3">
              <div className="p-2.5 rounded-lg border border-white/[0.05] bg-[#080a10] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-300 truncate">
                  <CheckCircle2 size={13} className="text-emerald-400 flex-shrink-0" />
                  <span className="truncate">Verified container deployment pipeline</span>
                </div>
                <span className="text-[0.62rem] font-semibold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                  Done
                </span>
              </div>

              <div className="p-2.5 rounded-lg border border-white/[0.05] bg-[#080a10] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-300 truncate">
                  <CheckCircle2 size={13} className="text-emerald-400 flex-shrink-0" />
                  <span className="truncate">Published design tokens v2.1</span>
                </div>
                <span className="text-[0.62rem] font-semibold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                  Done
                </span>
              </div>
            </div>

            {/* Live Activity Footer */}
            <div className="pt-2 border-t border-white/[0.05] flex items-center justify-between text-[0.68rem] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>3 team members active</span>
              </span>
              <span className="text-slate-500 font-mono">18 commits synced</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
