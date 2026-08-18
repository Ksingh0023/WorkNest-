import React, { useState, useEffect, useRef } from 'react'
import { Coffee } from 'lucide-react'

const SECRET_CODE = ['w', 'o', 'r', 'k']

export default function EasterEgg() {
  const [showToast, setShowToast] = useState(false)
  const sequenceIndex = useRef(0)
  const hideTimer = useRef(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Do not trigger if the user is typing into an input, textarea, or editable element
      const activeTag = document.activeElement?.tagName?.toLowerCase()
      if (
        activeTag === 'input' ||
        activeTag === 'textarea' ||
        document.activeElement?.isContentEditable
      ) {
        sequenceIndex.current = 0
        return
      }

      // Ignore modifier keys
      if (e.metaKey || e.ctrlKey || e.altKey) {
        return
      }

      const key = e.key.toLowerCase()

      if (key === SECRET_CODE[sequenceIndex.current]) {
        sequenceIndex.current += 1

        if (sequenceIndex.current === SECRET_CODE.length) {
          // Completed secret code sequence
          sequenceIndex.current = 0
          setShowToast(true)

          if (hideTimer.current) {
            clearTimeout(hideTimer.current)
          }

          hideTimer.current = setTimeout(() => {
            setShowToast(false)
          }, 3000)
        }
      } else {
        // Reset or restart if the key matches the first letter 'w'
        sequenceIndex.current = key === SECRET_CODE[0] ? 1 : 0
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      if (hideTimer.current) {
        clearTimeout(hideTimer.current)
      }
    }
  }, [])

  if (!showToast) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl border border-white/[0.12] bg-[#0c0e18]/95 backdrop-blur-xl shadow-2xl flex items-center gap-3.5 max-w-sm w-[90vw] sm:w-auto transition-all duration-200"
      style={{
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(94, 86, 232, 0.25)',
      }}
    >
      {/* Icon */}
      <div className="w-8 h-8 rounded-xl bg-[#5e56e8]/15 border border-[#5e56e8]/30 flex items-center justify-center text-[#c7d2fe] flex-shrink-0">
        <Coffee size={16} aria-hidden="true" />
      </div>

      {/* Message */}
      <div className="flex flex-col text-left">
        <div className="text-xs sm:text-sm font-bold text-white leading-tight">
          Quiet mode unlocked ☕
        </div>
        <div className="text-[0.68rem] sm:text-xs text-slate-400 mt-0.5 font-normal">
          Nice catch. Now get back to work.
        </div>
      </div>
    </div>
  )
}
