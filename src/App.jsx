import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductPreview from './components/ProductPreview'
import Features from './components/Features'
import LiveProductSandbox from './components/LiveProductSandbox'
import Philosophy from './components/Philosophy'
import HowItWorks from './components/HowItWorks'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import EasterEgg from './components/EasterEgg'

function SectionDivider() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-3 sm:py-4" aria-hidden="true">
      <div className="relative w-full flex items-center justify-center">
        {/* Full-width 1px line extending from left content edge to right content edge */}
        <div className="w-full h-px bg-white/[0.07]" />
        {/* Small centered WorkNest Iris Accent Dot */}
        <div className="absolute w-1.5 h-1.5 rounded-full bg-[#5e56e8] ring-4 ring-[#060713]" />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#060713] text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SectionDivider />
        <ProductPreview />
        <SectionDivider />
        <Features />
        <SectionDivider />
        <LiveProductSandbox />
        <SectionDivider />
        <Philosophy />
        <SectionDivider />
        <HowItWorks />
        <SectionDivider />
        <FinalCTA />
        <SectionDivider />
      </main>
      <Footer />
      <EasterEgg />
    </div>
  )
}
