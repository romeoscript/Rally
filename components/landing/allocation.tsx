"use client"

import AllocationBreakdown from "./AllocationBreakdown"
import { useLanguage } from "@/contexts/language-context"

function Allocation() {
  const { t } = useLanguage()

  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-black" aria-labelledby="allocation-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Logo - Centered globally */}
        <div className="flex justify-center mb-3 sm:mb-4">
          <img
            src="/images/upscaled.png"
            alt="RallyPoint Logo"
            className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 xl:w-48 xl:h-48 object-contain"
          />
        </div>

        {/* Main title - Centered globally */}
        <div className="text-center mb-4 sm:mb-6">
          <h1 className="font-bold text-white leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-syne mx-auto">
            {t.landing.allocation.totalSupply}{" "}
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">{t.landing.allocation.tokenSymbol}</span>
          </h1>
          <p className="mt-2 text-gray-400 text-xs sm:text-sm md:text-base font-syne max-w-3xl mx-auto px-4">
            {t.landing.allocation.totalSupplyDescription}
          </p>
        </div>

        {/* Token Allocation Badge - Above allocation breakdown */}
        <div className="flex justify-center mb-2 sm:mb-3">
          <span className="inline-flex items-center gap-2 rounded-full text-xs sm:text-sm md:text-base px-3 py-1.5 sm:px-3.5 sm:py-1.5 md:px-4 md:py-2 bg-[#1A1A1A] text-[#FF9853] ring-1 ring-inset ring-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-[#FF9853]/60 font-syne">
            {t.landing.allocation.badge}
          </span>
        </div>

        {/* Accessible heading for screen readers */}
        <h2 id="allocation-heading" className="sr-only">
          RPT Token Allocation Breakdown
        </h2>

        {/* Allocation table-like rows */}
        <AllocationBreakdown />
      </div>
    </section>
  )
}

// Export both named and default exports to handle different import patterns
export default Allocation
export { Allocation as AllocationSection }
