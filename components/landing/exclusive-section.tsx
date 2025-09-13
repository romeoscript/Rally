"use client"

import { useLanguage } from "@/contexts/language-context"

export function ExclusiveSection() {
  const { t } = useLanguage()

  return (
    <div className="bg-black text-white p-4 md:p-8 lg:p-12 max-w-7xl mx-auto">
      {/* Benefits Button - Centered */}
      <div className="w-full max-w-4xl mb-6 text-center mx-auto">
        <span className="inline-flex items-center gap-2 rounded-full text-xs sm:text-sm md:text-base px-3.5 py-1.5 bg-[#1A1A1A] text-[#f8a065] ring-1 ring-inset ring-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-[#f8a065]/60 mb-4 font-sans">
          {t.landing.exclusiveBenefits.badge}
        </span>

        {/* Title - Centered */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent font-sans">
          {t.landing.exclusiveBenefits.title}
        </h1>
      </div>

      {/* Mobile-First Responsive Table */}
      <div className="mt-4">
        <div className="overflow-x-auto">
          <div className="w-full max-w-5xl mx-auto bg-gray-900/20 backdrop-blur-sm rounded-lg border border-gray-700/50">
            {/* Desktop Table Header - Hidden on mobile */}
            <div className="hidden md:grid md:grid-cols-5 gap-4 p-4 border-b border-gray-700/30 bg-gray-900/30">
              <div className="text-white text-sm font-semibold uppercase tracking-wider font-sans">{t.landing.exclusiveBenefits.tableHeaders.phase}</div>
              <div className="text-white text-sm font-semibold uppercase tracking-wider font-sans">{t.landing.exclusiveBenefits.tableHeaders.holdBonus}</div>
              <div className="text-white text-sm font-semibold uppercase tracking-wider font-sans">{t.landing.exclusiveBenefits.tableHeaders.tradingBenefits}</div>
              <div className="text-white text-sm font-semibold uppercase tracking-wider font-sans">{t.landing.exclusiveBenefits.tableHeaders.crowdfunding}</div>
              <div className="text-white text-sm font-semibold uppercase tracking-wider font-sans">{t.landing.exclusiveBenefits.tableHeaders.access}</div>
            </div>

            {/* Phase 1 - Mobile Card Layout / Desktop Row */}
            <div className="border-b border-gray-700/20 hover:bg-gray-800/20 transition-colors duration-200">
              {/* Mobile Layout */}
              <div className="md:hidden p-4 space-y-3">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#f8a065] flex-shrink-0"></div>
                  <div className="font-semibold text-white text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph1.name}</div>
                </div>
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <div><span className="text-[#f8a065] font-medium">Hold Bonus:</span> <span className="text-[#f8a065] font-semibold">{t.landing.exclusiveBenefits.phases.ph1.holdBonus}</span></div>
                  <div><span className="text-[#f8a065] font-medium">Trading:</span> <span className="text-gray-400">{t.landing.exclusiveBenefits.phases.ph1.tradingBenefits}</span></div>
                  <div><span className="text-[#f8a065] font-medium">Crowdfunding:</span> <span className="text-gray-400">{t.landing.exclusiveBenefits.phases.ph1.crowdfunding}</span></div>
                  <div><span className="text-[#f8a065] font-medium">Access:</span> <span className="text-gray-400">{t.landing.exclusiveBenefits.phases.ph1.access}</span></div>
                </div>
              </div>
              
              {/* Desktop Layout */}
              <div className="hidden md:grid md:grid-cols-5 gap-4 p-4">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#f8a065] flex-shrink-0"></div>
                  <div className="font-semibold text-white text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph1.name}</div>
                </div>
                <div className="font-semibold text-[#f8a065] text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph1.holdBonus}</div>
                <div className="text-gray-400 text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph1.tradingBenefits}</div>
                <div className="text-gray-400 text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph1.crowdfunding}</div>
                <div className="text-gray-400 text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph1.access}</div>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="border-b border-gray-700/20 hover:bg-gray-800/20 transition-colors duration-200">
              {/* Mobile Layout */}
              <div className="md:hidden p-4 space-y-3">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#f8a065] flex-shrink-0"></div>
                  <div className="font-semibold text-white text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph2.name}</div>
                </div>
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <div><span className="text-[#f8a065] font-medium">Hold Bonus:</span> <span className="text-[#f8a065] font-semibold">{t.landing.exclusiveBenefits.phases.ph2.holdBonus}</span></div>
                  <div><span className="text-[#f8a065] font-medium">Trading:</span> <span className="text-gray-400">{t.landing.exclusiveBenefits.phases.ph2.tradingBenefits}</span></div>
                  <div><span className="text-[#f8a065] font-medium">Crowdfunding:</span> <span className="text-gray-400">{t.landing.exclusiveBenefits.phases.ph2.crowdfunding}</span></div>
                  <div><span className="text-[#f8a065] font-medium">Access:</span> <span className="text-gray-400">{t.landing.exclusiveBenefits.phases.ph2.access}</span></div>
                </div>
              </div>
              
              {/* Desktop Layout */}
              <div className="hidden md:grid md:grid-cols-5 gap-4 p-4">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#f8a065] flex-shrink-0"></div>
                  <div className="font-semibold text-white text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph2.name}</div>
                </div>
                <div className="font-semibold text-[#f8a065] text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph2.holdBonus}</div>
                <div className="text-gray-400 text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph2.tradingBenefits}</div>
                <div className="text-gray-400 text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph2.crowdfunding}</div>
                <div className="text-gray-400 text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph2.access}</div>
              </div>
            </div>

            {/* Phase 3 */}
            <div className="hover:bg-gray-800/20 transition-colors duration-200">
              {/* Mobile Layout */}
              <div className="md:hidden p-4 space-y-3">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#f8a065] flex-shrink-0"></div>
                  <div className="font-semibold text-white text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph3.name}</div>
                </div>
                <div className="grid grid-cols-1 gap-2 text-sm">
                  <div><span className="text-[#f8a065] font-medium">{t.landing.exclusiveBenefits.phases.ph2.holdBonus}:</span> <span className="text-[#f8a065] font-semibold">						{t.landing.exclusiveBenefits.phases.ph3.holdBonus}</span></div>
                  <div><span className="text-[#f8a065] font-medium">{t.landing.exclusiveBenefits.phases.ph2.tradingBenefits}:</span> <span className="text-gray-400">						{t.landing.exclusiveBenefits.phases.ph3.tradingBenefits}</span></div>
                  <div><span className="text-[#f8a065] font-medium">Crowdfunding:</span> <span className="text-gray-400">				{t.landing.exclusiveBenefits.phases.ph3.crowdfunding}</span></div>
                  <div><span className="text-[#f8a065] font-medium">Access:</span> <span className="text-gray-400">					{t.landing.exclusiveBenefits.phases.ph3.access}</span></div>
                </div>
              </div>
              
              {/* Desktop Layout */}
              <div className="hidden md:grid md:grid-cols-5 gap-4 p-4">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#f8a065] flex-shrink-0"></div>
                  <div className="font-semibold text-white text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph3.name}</div>
                </div>
                <div className="font-semibold text-[#f8a065] text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph3.holdBonus}</div>
                <div className="text-gray-400 text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph3.tradingBenefits}</div>
                <div className="text-gray-400 text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph3.crowdfunding}</div>
                <div className="text-gray-400 text-sm font-sans">{t.landing.exclusiveBenefits.phases.ph3.access}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer - Using translation keys */}
      <div className="w-full max-w-5xl mx-auto mt-4 pl-4">
        <p className="text-xs sm:text-sm lg:text-base text-gray-400 font-sans">
          <span className="text-[#f8a065] font-medium">{t.landing.exclusiveBenefits.disclaimername}</span> {t.landing.exclusiveBenefits.disclaimer}
        </p>
      </div>
    </div>
  )
}