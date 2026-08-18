import React, { useState } from 'react'
import { Focus, TrendingUp, Layers } from 'lucide-react'

const PRINCIPLES = [
  {
    id: 'focus',
    icon: Focus,
    title: 'Keep it focused',
    description:
      'Give your team the essentials without filling the workspace with features that get in the way. Clear priorities, useful tasks, and visible progress are all you need to keep moving.',
  },
  {
    id: 'progress',
    icon: TrendingUp,
    title: 'Make progress visible',
    description:
      'Good work should be easy to understand. WorkNest turns everyday activity into a clear view of what’s moving, what’s waiting, and what needs attention.',
  },
  {
    id: 'growth',
    icon: Layers,
    title: 'Let the workspace grow',
    description:
      'Start simple and add structure as your projects become more complex. Your workspace should adapt to the way your team works—not force your team into a rigid process.',
  },
]

export default function Philosophy() {
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section
      id="philosophy"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-label="Product approach and philosophy"
    >
      {/* ── Section Header (Centered) ─────────────────────────── */}
      <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
        {/* Eyebrow */}
        <div className="eyebrow-badge mb-4 sm:mb-5">
          <span>Our Approach</span>
        </div>

        {/* Main Heading */}
        <h2 className="text-editorial-title text-3xl sm:text-5xl lg:text-6xl mb-4 sm:mb-5">
          Built around the way{' '}
          <span className="text-[#a5b4fc]">good work gets done.</span>
        </h2>

        {/* Subheading */}
        <p className="text-editorial-sub text-base sm:text-lg lg:text-xl max-w-3xl mx-auto font-normal">
          WorkNest keeps productivity focused on progress—not unnecessary complexity. Every part of the workspace is designed to make the next step clearer.
        </p>
      </div>

      {/* ── 3 Distinct Philosophy Cards with Connector Line ────── */}
      <div className="relative max-w-6xl mx-auto">
        
        {/* Desktop Horizontal Connector Line (Runs behind icon area) */}
        <div
          className="hidden md:block absolute top-[2.1rem] left-[12%] right-[12%] h-px bg-white/[0.08] pointer-events-none z-0"
          aria-hidden="true"
        />

        {/* Mobile Vertical Connector Line (Runs behind stacked cards) */}
        <div
          className="md:hidden absolute top-[2.25rem] bottom-[2.25rem] left-[2.25rem] w-px bg-white/[0.08] pointer-events-none z-0"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 relative z-10">
          {PRINCIPLES.map(({ id, icon: Icon, title, description }) => {
            const isHovered = hoveredId === id

            return (
              <div
                key={id}
                onMouseEnter={() => setHoveredId(id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative flex flex-col h-full"
              >
                {/* Lightweight Elevated Card */}
                <article
                  className={`p-6 sm:p-7 rounded-2xl border transition-colors duration-150 flex flex-col justify-start h-full shadow-sm ${
                    isHovered
                      ? 'bg-[#151928] border-white/[0.14]'
                      : 'bg-[#111422] border-white/[0.07] hover:border-white/[0.12]'
                  }`}
                >
                  {/* Icon + Heading Directly Beside on Same Line */}
                  <div className="flex items-center gap-3 mb-3.5">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-colors flex-shrink-0 bg-[#0d0f1a] relative z-10 ${
                        isHovered
                          ? 'border-[#5e56e8]/40 text-[#c7d2fe]'
                          : 'border-white/[0.09] text-slate-400'
                      }`}
                    >
                      <Icon size={18} className="text-[#5e56e8]" aria-hidden="true" />
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {title}
                    </h3>
                  </div>

                  {/* Principle Description Underneath */}
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                    {description}
                  </p>
                </article>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
