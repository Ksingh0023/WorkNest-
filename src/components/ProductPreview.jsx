import React, { useState } from 'react'
import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  Calendar,
  Activity,
  Settings,
  Clock,
  CheckCircle2,
  CircleDot,
  AlertCircle,
  Layers,
  ArrowUpRight,
  ChevronRight,
} from 'lucide-react'

const SIDEBAR_ITEMS = [
  { icon: LayoutDashboard, label: 'Overview', id: 'overview', active: true },
  { icon: CheckSquare, label: 'My Tasks', id: 'tasks', count: 6 },
  { icon: FolderKanban, label: 'Projects', id: 'projects', count: 3 },
  { icon: Calendar, label: 'Calendar', id: 'calendar' },
  { icon: Activity, label: 'Activity', id: 'activity' },
  { icon: Settings, label: 'Settings', id: 'settings' },
]

const PROJECTS_DATA = [
  {
    name: 'Website Redesign',
    category: 'Design & Frontend',
    progress: 82,
    tasksCount: '8 of 10 done',
    priority: 'High',
    priorityColor: 'bg-rose-500/15 text-rose-300 border-rose-500/25',
    deadline: 'Tomorrow',
    activeTask: 'Finalize navigation token hierarchy',
    status: 'In Review',
    statusColor: 'bg-purple-500/15 text-purple-300 border-purple-500/25',
  },
  {
    name: 'Product Launch',
    category: 'Operations & GTM',
    progress: 64,
    tasksCount: '9 of 14 done',
    priority: 'High',
    priorityColor: 'bg-rose-500/15 text-rose-300 border-rose-500/25',
    deadline: 'Friday, Oct 24',
    activeTask: 'Setup production telemetry & health checks',
    status: 'In Progress',
    statusColor: 'bg-blue-500/15 text-blue-300 border-blue-500/25',
  },
  {
    name: 'Q3 Planning',
    category: 'Strategy & Roadmap',
    progress: 100,
    tasksCount: '6 of 6 done',
    priority: 'Normal',
    priorityColor: 'bg-slate-500/15 text-slate-300 border-slate-500/25',
    deadline: 'Completed',
    activeTask: 'Publish cross-team capacity allocations',
    status: 'Completed',
    statusColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
  },
]

const RECENT_ACTIVITY = [
  {
    title: 'Sprint scope finalized',
    project: 'Website Redesign',
    time: '12m ago',
    icon: CheckCircle2,
    iconColor: 'text-emerald-400',
  },
  {
    title: 'Design tokens committed',
    project: 'Design System',
    time: '45m ago',
    icon: CircleDot,
    iconColor: 'text-[#5e56e8]',
  },
  {
    title: 'Release review requested',
    project: 'Product Launch',
    time: '2h ago',
    icon: AlertCircle,
    iconColor: 'text-amber-400',
  },
]

export default function ProductPreview() {
  const [activeNav, setActiveNav] = useState('overview')

  return (
    <section id="product" className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* ── Section Header ───────────────────────────────────── */}
      <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
        {/* Eyebrow */}
        <div className="eyebrow-badge mb-5 sm:mb-6">
          <span>Product Workspace</span>
        </div>

        {/* Main Heading */}
        <h2 className="text-editorial-title text-3xl sm:text-5xl lg:text-6xl mb-5 sm:mb-6">
          See your work.{' '}
          <span className="text-[#a5b4fc]">Understand your progress.</span>
        </h2>

        {/* Subheading */}
        <p className="text-editorial-sub text-base sm:text-lg lg:text-xl max-w-2xl mx-auto font-normal">
          A focused workspace that brings projects, priorities, deadlines, and team activity together—so you can see what matters and keep work moving.
        </p>
      </div>

      {/* ── Connected Product Workspace Window ─────────────────── */}
      <div className="w-full rounded-2xl border border-white/[0.09] bg-[#0c0e15] shadow-2xl overflow-hidden flex flex-col">
        
        {/* Application Top Bar / Window Controls */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-white/[0.07] bg-[#10121b] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Window control dots */}
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <div className="h-3.5 w-px bg-white/[0.08] mx-1 hidden sm:block" />
            <div className="text-xs font-semibold text-white flex items-center gap-2">
              <span className="text-slate-400 font-normal hidden sm:inline">Workspace /</span>
              <span>Core Operations</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[0.68rem] font-mono text-slate-400 bg-white/[0.03] border border-white/[0.06] px-2.5 py-0.5 rounded hidden md:inline-block">
              app.worknest.io
            </span>
            <div className="flex items-center gap-1.5 text-[0.68rem] text-emerald-400 font-medium bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Workspace Synced</span>
            </div>
          </div>
        </div>

        {/* ── Desktop 3-Column Connected Application Grid ─────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr_270px] min-h-[560px]">
          
          {/* ── 1. LEFT SIDEBAR ────────────────────────────────── */}
          <aside className="hidden lg:flex flex-col justify-between p-3.5 border-r border-white/[0.07] bg-[#090b10]">
            <div className="flex flex-col gap-5">
              {/* Workspace Switcher Header */}
              <div className="p-2.5 rounded-lg bg-white/[0.025] border border-white/[0.06] flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-md bg-[#5e56e8] flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                  <Layers size={13} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate leading-tight">WorkNest HQ</div>
                  <div className="text-[0.62rem] text-slate-400 truncate">Core Team</div>
                </div>
              </div>

              {/* Navigation List */}
              <div className="flex flex-col gap-1">
                <div className="text-[0.62rem] font-bold text-slate-400 uppercase tracking-wider px-2 mb-1">
                  Main
                </div>
                {SIDEBAR_ITEMS.map(({ icon: Icon, label, id, count }) => {
                  const isSelected = activeNav === id
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveNav(id)}
                      className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-left text-xs transition-colors ${
                        isSelected
                          ? 'bg-[#5e56e8]/15 text-white font-semibold border border-[#5e56e8]/30'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon size={14} className={isSelected ? 'text-[#5e56e8]' : 'text-slate-400'} />
                        <span>{label}</span>
                      </div>
                      {count && (
                        <span
                          className={`text-[0.62rem] font-mono px-1.5 py-0.2 rounded ${
                            isSelected ? 'bg-[#5e56e8]/25 text-[#c7d2fe]' : 'bg-white/[0.04] text-slate-400'
                          }`}
                        >
                          {count}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Sidebar Bottom Status */}
            <div className="pt-3 border-t border-white/[0.05] px-2 text-[0.68rem] text-slate-400 flex items-center justify-between">
              <span>Sprint Cycle 14</span>
              <span className="text-[#5e56e8] font-medium font-mono">78%</span>
            </div>
          </aside>

          {/* ── 2. MAIN WORKSPACE (Center) ────────────────────── */}
          <main className="p-4 sm:p-6 lg:p-7 flex flex-col gap-6 bg-[#0c0e15] border-b lg:border-b-0 lg:border-r border-white/[0.07] overflow-hidden">
            
            {/* Workspace Greeting & Week Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/[0.06]">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                  Good morning, team
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Here is the operational focus across active projects.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-3 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-slate-300">
                  Week 42 · Oct 20–26
                </span>
              </div>
            </div>

            {/* "This Week" Section with 3 Project Areas */}
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between text-xs px-1">
                <span className="font-bold text-slate-400 uppercase tracking-wider text-[0.68rem]">
                  This Week's Focus Projects
                </span>
                <span className="text-slate-400 text-[0.72rem]">3 Active Tracks</span>
              </div>

              {/* 3 Connected Project & Task Rows */}
              <div className="flex flex-col divide-y divide-white/[0.06] rounded-xl border border-white/[0.07] bg-[#090b10] overflow-hidden">
                {PROJECTS_DATA.map((project) => (
                  <div
                    key={project.name}
                    className="p-4 sm:p-4.5 flex flex-col gap-3 hover:bg-white/[0.015] transition-colors"
                  >
                    {/* Project Header Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm font-bold text-white">{project.name}</span>
                        <span className="text-[0.68rem] text-slate-400">· {project.category}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-[0.65rem] font-semibold px-2 py-0.5 rounded border ${project.priorityColor}`}>
                          {project.priority} Priority
                        </span>
                        <span className={`text-[0.65rem] font-semibold px-2 py-0.5 rounded border ${project.statusColor}`}>
                          {project.status}
                        </span>
                      </div>
                    </div>

                    {/* Active Task & Progress Breakdown */}
                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_160px] gap-3 items-center pt-1">
                      <div className="flex items-center gap-2 text-xs text-slate-300 truncate">
                        <span className="text-slate-400 text-[0.7rem] uppercase font-bold tracking-wider">Current:</span>
                        <span className="truncate">{project.activeTask}</span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-between text-[0.68rem]">
                          <span className="text-slate-400">{project.tasksCount}</span>
                          <span className="font-mono font-bold text-white">{project.progress}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              project.progress === 100 ? 'bg-emerald-400' : 'bg-[#5e56e8]'
                            }`}
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Operational Inline Summary */}
            <div className="pt-2 flex items-center justify-between text-xs text-slate-400 px-1">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>23 of 30 total milestone tasks on schedule</span>
              </span>
              <span className="text-slate-400 font-mono text-[0.7rem]">Target: 100% by Friday</span>
            </div>
          </main>

          {/* ── 3. RIGHT ACTIVITY PANEL ───────────────────────── */}
          <aside className="p-4 sm:p-6 flex flex-col justify-between gap-6 bg-[#090b10]">
            <div className="flex flex-col gap-6">
              
              {/* Upcoming Deadline Card */}
              <div className="p-4 rounded-xl border border-white/[0.07] bg-[#0e1017] flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
                    <Calendar size={13} className="text-[#5e56e8]" />
                    <span>Upcoming Deadline</span>
                  </div>
                  <span className="text-[0.65rem] font-semibold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/25">
                    In 3 Days
                  </span>
                </div>

                <div>
                  <div className="text-sm font-bold text-white leading-snug">
                    Product Launch GTM
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                    <Clock size={12} />
                    <span>Friday, Oct 24 · 5:00 PM</span>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-white/[0.05] text-[0.68rem] text-slate-400 flex items-center justify-between">
                  <span>Lead: Product Operations</span>
                  <ChevronRight size={13} className="text-slate-400" />
                </div>
              </div>

              {/* Recent Activity Feed */}
              <div className="flex flex-col gap-3">
                <div className="text-[0.68rem] font-bold text-slate-400 uppercase tracking-wider px-1">
                  Recent Activity
                </div>

                <div className="flex flex-col gap-2.5">
                  {RECENT_ACTIVITY.map((item) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={item.title}
                        className="p-3 rounded-lg border border-white/[0.05] bg-[#0c0e15] flex items-start gap-2.5"
                      >
                        <Icon size={14} className={`${item.iconColor} flex-shrink-0 mt-0.5`} />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-medium text-slate-200 truncate">
                            {item.title}
                          </div>
                          <div className="flex items-center justify-between text-[0.68rem] text-slate-400 mt-0.5">
                            <span className="truncate">{item.project}</span>
                            <span className="font-mono text-slate-400 flex-shrink-0 ml-1">{item.time}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

            </div>

            {/* Progress Summary Box */}
            <div className="p-3.5 rounded-xl border border-white/[0.06] bg-[#0c0e15] flex items-center justify-between text-xs">
              <div>
                <div className="text-slate-400 text-[0.68rem]">Weekly Velocity</div>
                <div className="text-white font-bold font-mono">82% on pace</div>
              </div>
              <div className="w-8 h-8 rounded-lg bg-[#5e56e8]/15 border border-[#5e56e8]/25 flex items-center justify-center text-[#c7d2fe]">
                <ArrowUpRight size={14} />
              </div>
            </div>
          </aside>

        </div>

      </div>
    </section>
  )
}
