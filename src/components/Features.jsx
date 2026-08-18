import React from 'react'
import {
  Layers,
  Target,
  Users,
  Zap,
  Check,
} from 'lucide-react'

const FEATURES = [
  {
    icon: Layers,
    title: 'One Clear Workspace',
    description:
      'Keep projects, tasks and updates together instead of jumping between separate documents and chat tools.',
    capabilities: [
      'Unified task & project views',
      'Centralized docs and notes',
      'Cross-functional team updates',
    ],
    iconColor: 'text-blue-400',
    iconBg: 'bg-blue-500/10 border-blue-500/20',
  },
  {
    icon: Target,
    title: 'Stay on Track',
    description:
      'See priorities, sprints, progress bars and upcoming milestone deadlines at a glance without scheduling status syncs.',
    capabilities: [
      'Sprint progress tracking',
      'Visual milestone deadlines',
      'Automated status indicators',
    ],
    iconColor: 'text-indigo-400',
    iconBg: 'bg-indigo-500/10 border-indigo-500/20',
  },
  {
    icon: Users,
    title: 'Built for Small Teams',
    description:
      'Simple enough to start using with zero configuration required immediately, yet robust enough to scale with your workflow.',
    capabilities: [
      'Zero-configuration onboarding',
      'Flexible workspace structure',
      'Designed for fast iterations',
    ],
    iconColor: 'text-purple-400',
    iconBg: 'bg-purple-500/10 border-purple-500/20',
  },
  {
    icon: Zap,
    title: 'Less Busywork',
    description:
      'Spend less time writing manual summaries and managing kanban columns, and more time focusing on what actually moves the needle.',
    capabilities: [
      'Streamlined task management',
      'Inline priority controls',
      'Fewer status sync meetings',
    ],
    iconColor: 'text-violet-400',
    iconBg: 'bg-violet-500/10 border-violet-500/20',
  },
]

export default function Features() {
  return (
    <section
      id="features"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-label="Core capabilities"
    >
      {/* ── Section Header (Centered) ─────────────────────────── */}
      <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
        {/* Eyebrow */}
        <div className="eyebrow-badge mb-4 sm:mb-5">
          <span>Core Capabilities</span>
        </div>

        {/* Main Heading */}
        <h2 className="text-editorial-title text-3xl sm:text-5xl lg:text-6xl mb-4 sm:mb-5">
          Everything important.{' '}
          <span className="text-[#a5b4fc]">Right where you need it.</span>
        </h2>

        {/* Subheading */}
        <p className="text-editorial-sub text-base sm:text-lg lg:text-xl max-w-3xl mx-auto font-normal">
          WorkNest brings planning, priorities, deadlines, and progress into one focused workspace—giving your team a clearer way to organize the work that matters.
        </p>
      </div>

      {/* ── Compact 2x2 Feature Cards Grid ──────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 max-w-5xl mx-auto">
        {FEATURES.map(({ icon: Icon, title, description, capabilities, iconColor, iconBg }) => (
          <div
            key={title}
            className="p-5 sm:p-6 rounded-2xl bg-[#0c0e18]/80 border border-white/[0.08] hover:border-white/[0.16] hover:bg-[#101220]/90 transition-all duration-150 shadow-sm flex flex-col justify-between group h-full"
          >
            <div>
              {/* Icon + Heading Directly Beside on Same Line */}
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center border ${iconBg} ${iconColor} transition-transform group-hover:scale-105 flex-shrink-0`}
                >
                  <Icon size={18} aria-hidden="true" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {title}
                </h3>
              </div>

              {/* Description Text */}
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal mb-4">
                {description}
              </p>
            </div>

            {/* Compact Capability Checkpoints */}
            <div className="pt-3.5 border-t border-white/[0.06] flex flex-col gap-2">
              {capabilities.map((point) => (
                <div key={point} className="flex items-start gap-2 text-xs text-slate-300">
                  <div className="w-3.5 h-3.5 rounded-full bg-[#5e56e8]/15 border border-[#5e56e8]/25 flex items-center justify-center text-[#c7d2fe] flex-shrink-0 mt-0.5">
                    <Check size={9} aria-hidden="true" />
                  </div>
                  <span className="text-[0.72rem] leading-tight text-slate-300">{point}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
