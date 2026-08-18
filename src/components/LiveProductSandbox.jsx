import React, { useState } from 'react'
import {
  RotateCcw,
  Check,
  CheckCircle2,
  Server,
  Megaphone,
  Palette,
  Code2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

const INITIAL_TASKS = [
  {
    id: 'devops-deploy',
    title: 'Configure server container deployment',
    category: 'DevOps',
    categoryIcon: Server,
    categoryStyle: 'bg-blue-500/15 text-blue-300 border-blue-500/20',
    priority: 'High Priority',
    priorityStyle: 'bg-rose-500/15 text-rose-300 border-rose-500/20',
    status: 'todo',
  },
  {
    id: 'marketing-copy',
    title: 'Review copywriting specifications',
    category: 'Marketing',
    categoryIcon: Megaphone,
    categoryStyle: 'bg-purple-500/15 text-purple-300 border-purple-500/20',
    priority: 'Low Priority',
    priorityStyle: 'bg-slate-500/15 text-slate-300 border-slate-500/20',
    status: 'todo',
  },
  {
    id: 'design-branding',
    title: 'Define branding style guide',
    category: 'Design',
    categoryIcon: Palette,
    categoryStyle: 'bg-pink-500/15 text-pink-300 border-pink-500/20',
    priority: 'Normal Priority',
    priorityStyle: 'bg-amber-500/15 text-amber-300 border-amber-500/20',
    status: 'in-progress',
  },
  {
    id: 'dev-vite',
    title: 'Create Vite React layout skeleton',
    category: 'Development',
    categoryIcon: Code2,
    categoryStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
    priority: 'Finished',
    priorityStyle: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    status: 'done',
  },
  {
    id: 'test-audit',
    title: 'Audit performance metrics benchmarks',
    category: 'Testing',
    categoryIcon: ShieldCheck,
    categoryStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
    priority: 'Finished',
    priorityStyle: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    status: 'done',
  },
]

export default function LiveProductSandbox() {
  const [tasks, setTasks] = useState(INITIAL_TASKS)

  const handleCompleteTask = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) =>
        t.id === taskId
          ? {
              ...t,
              status: 'done',
              priority: 'Finished',
              priorityStyle: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
              categoryStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
            }
          : t
      )
    )
  }

  const handleReset = () => {
    setTasks(INITIAL_TASKS)
  }

  const todoTasks = tasks.filter((t) => t.status === 'todo')
  const inProgressTasks = tasks.filter((t) => t.status === 'in-progress')
  const doneTasks = tasks.filter((t) => t.status === 'done')

  const totalMilestones = tasks.length
  const completedCount = doneTasks.length
  const progressPct = Math.round((completedCount / totalMilestones) * 100)

  return (
    <section
      id="sandbox"
      className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-label="Live product sandbox"
    >
      {/* ── Section Header (Centered) ─────────────────────────── */}
      <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16">
        {/* Eyebrow */}
        <div className="eyebrow-badge mb-5 sm:mb-6">
          <Sparkles size={12} className="text-[#5e56e8]" />
          <span>Live Product Sandbox</span>
        </div>

        {/* Main Heading */}
        <h2 className="text-editorial-title text-3xl sm:text-5xl lg:text-6xl mb-5 sm:mb-6">
          Simpler project execution.{' '}
          <span className="text-[#a5b4fc]">Try it yourself.</span>
        </h2>

        {/* Subheading */}
        <p className="text-editorial-sub text-base sm:text-lg lg:text-xl max-w-3xl mx-auto font-normal">
          Complete active tasks below and watch the workspace progress update in real time.
        </p>
      </div>

      {/* ── Unified Application Workspace Shell ───────────────── */}
      <div className="w-full rounded-2xl border border-white/[0.09] bg-[#0c0e15] shadow-2xl overflow-hidden flex flex-col">
        
        {/* ── Top Bar: Progress & Workspace Status ─────────────── */}
        <div className="p-5 sm:p-6 lg:p-7 border-b border-white/[0.07] bg-[#090b10] flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#5e56e8]/15 border border-[#5e56e8]/30 flex items-center justify-center text-[#c7d2fe] flex-shrink-0 font-bold text-xs">
                WN
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                  Workspace Progress
                </h3>
                <span className="text-xs text-slate-400">
                  {completedCount} of {totalMilestones} milestones completed
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-baseline gap-1">
                <span className="text-2xl sm:text-3xl font-extrabold text-white font-mono transition-all">
                  {progressPct}%
                </span>
                <span className="text-xs text-slate-500 font-mono">/ 100%</span>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 bg-white/[0.04] hover:bg-white/[0.08] hover:text-white border border-white/[0.08] transition-colors cursor-pointer"
                aria-label="Reset workspace demo"
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Clean Dynamic Horizontal Progress Bar with 500ms ease CSS transition */}
          <div className="w-full h-2 rounded-full bg-slate-800/80 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#5e56e8]"
              style={{
                width: `${progressPct}%`,
                transition: 'width 500ms ease',
              }}
            />
          </div>
        </div>

        {/* ── 3 Connected Workflow Columns (To Do, In Progress, Done) */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.07] bg-[#0c0e15]">

          {/* ── 1. TO DO ───────────────────────────────────────── */}
          <div className="p-5 sm:p-6 lg:p-7 flex flex-col gap-4">
            {/* Column Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-slate-400" />
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  To Do
                </span>
              </div>
              <span className="text-[0.68rem] font-mono font-semibold px-2 py-0.5 rounded bg-white/[0.04] text-slate-400 border border-white/[0.06]">
                {todoTasks.length}
              </span>
            </div>

            {/* Tasks Container */}
            <div className="flex flex-col gap-3.5 flex-1">
              {todoTasks.map((task) => {
                const CategoryIcon = task.categoryIcon
                return (
                  <div
                    key={task.id}
                    className="p-4 rounded-xl border border-white/[0.06] bg-[#090b10] flex flex-col justify-between gap-3.5 hover:border-white/[0.12] transition-colors"
                  >
                    <div className="flex flex-col gap-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`inline-flex items-center gap-1.5 text-[0.68rem] font-semibold px-2 py-0.5 rounded border ${task.categoryStyle}`}>
                          <CategoryIcon size={11} />
                          {task.category}
                        </span>
                        <span className={`text-[0.68rem] font-semibold px-2 py-0.5 rounded border ${task.priorityStyle}`}>
                          {task.priority}
                        </span>
                      </div>

                      <h4 className="text-xs sm:text-sm font-semibold text-white leading-snug">
                        {task.title}
                      </h4>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCompleteTask(task.id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold text-white bg-[#5e56e8] hover:bg-[#6e66f0] active:bg-[#5048db] border border-white/10 transition-colors shadow-sm cursor-pointer"
                    >
                      <Check size={13} aria-hidden="true" />
                      <span>Complete Task</span>
                    </button>
                  </div>
                )
              })}

              {todoTasks.length === 0 && (
                <div className="p-4 rounded-xl border border-dashed border-white/[0.08] bg-[#090b10]/40 text-center text-xs text-slate-500 py-8">
                  All To Do tasks moved
                </div>
              )}
            </div>
          </div>

          {/* ── 2. IN PROGRESS ─────────────────────────────────── */}
          <div className="p-5 sm:p-6 lg:p-7 flex flex-col gap-4 bg-[#0a0c12]/50">
            {/* Column Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#5e56e8]" />
                <span className="text-xs font-bold text-[#c7d2fe] uppercase tracking-wider">
                  In Progress
                </span>
              </div>
              <span className="text-[0.68rem] font-mono font-semibold px-2 py-0.5 rounded bg-[#5e56e8]/15 text-[#c7d2fe] border border-[#5e56e8]/25">
                {inProgressTasks.length}
              </span>
            </div>

            {/* Tasks Container */}
            <div className="flex flex-col gap-3.5 flex-1">
              {inProgressTasks.map((task) => {
                const CategoryIcon = task.categoryIcon
                return (
                  <div
                    key={task.id}
                    className="p-4 rounded-xl border border-[#5e56e8]/25 bg-[#090b10] flex flex-col justify-between gap-3.5 shadow-sm"
                  >
                    <div className="flex flex-col gap-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`inline-flex items-center gap-1.5 text-[0.68rem] font-semibold px-2 py-0.5 rounded border ${task.categoryStyle}`}>
                          <CategoryIcon size={11} />
                          {task.category}
                        </span>
                        <span className={`text-[0.68rem] font-semibold px-2 py-0.5 rounded border ${task.priorityStyle}`}>
                          {task.priority}
                        </span>
                      </div>

                      <h4 className="text-xs sm:text-sm font-semibold text-white leading-snug">
                        {task.title}
                      </h4>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCompleteTask(task.id)}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold text-white bg-[#5e56e8] hover:bg-[#6e66f0] active:bg-[#5048db] border border-white/10 transition-colors shadow-sm cursor-pointer"
                    >
                      <Check size={13} aria-hidden="true" />
                      <span>Complete Task</span>
                    </button>
                  </div>
                )
              })}

              {inProgressTasks.length === 0 && (
                <div className="p-4 rounded-xl border border-dashed border-white/[0.08] bg-[#090b10]/40 text-center text-xs text-slate-500 py-8">
                  No tasks currently in progress
                </div>
              )}
            </div>
          </div>

          {/* ── 3. DONE ────────────────────────────────────────── */}
          <div className="p-5 sm:p-6 lg:p-7 flex flex-col gap-4">
            {/* Column Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  Done
                </span>
              </div>
              <span className="text-[0.68rem] font-mono font-semibold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                {doneTasks.length}
              </span>
            </div>

            {/* Tasks Container */}
            <div className="flex flex-col gap-3.5 flex-1">
              {doneTasks.map((task) => {
                const CategoryIcon = task.categoryIcon
                return (
                  <div
                    key={task.id}
                    className="p-4 rounded-xl border border-white/[0.05] bg-[#090b10]/60 flex flex-col justify-between gap-3 opacity-85 transition-opacity"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`inline-flex items-center gap-1.5 text-[0.68rem] font-semibold px-2 py-0.5 rounded border ${task.categoryStyle}`}>
                          <CategoryIcon size={11} />
                          {task.category}
                        </span>
                        <span className={`text-[0.68rem] font-semibold px-2 py-0.5 rounded border ${task.priorityStyle}`}>
                          Finished
                        </span>
                      </div>

                      <div className="flex items-start gap-2 pt-0.5">
                        <CheckCircle2 size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                        <h4 className="text-xs sm:text-sm font-medium text-slate-400 line-through leading-snug">
                          {task.title}
                        </h4>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
