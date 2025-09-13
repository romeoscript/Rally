"use client"

import { useLanguage } from "@/contexts/language-context"
import { Settings, TrendingUp, Globe2, Rocket } from "lucide-react"

// Primary component
function WhyRPT() {
  const { t } = useLanguage()

  return (
    <section className="bg-black relative overflow-hidden mt-6 md:mt-8 mb-6 md:mb-8 px-4 sm:px-6 lg:px-8">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-900/10 via-transparent to-amber-900/10"></div>

      <div className="container-responsive relative z-10">
        {/* Header and Cards Container - centered globally */}
        <div className="max-w-5xl mx-auto">
          {/* Header - centered */}
          <div className="mb-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full text-sm px-3.5 py-1.5 bg-[#1A1A1A] text-[#f8a065] ring-1 ring-inset ring-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-[#f8a065]/60 mb-4 font-syne">
              {t.landing.whyRPT.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-syne text-white mb-4 leading-tight">
              {t.landing.whyRPT.title}
            </h2>
            {t.landing.whyRPT.subtitle ? (
              <p className="text-sm sm:text-base lg:text-lg xl:text-xl font-syne text-gray-400">{t.landing.whyRPT.subtitle}</p>
            ) : null}
          </div>

          {/* Cards - centered with minimal spacing */}
          <div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Card 1 */}
            <div className="group relative bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center border border-gray-800/50 hover:border-[#f8a065]/50 transition-all duration-500 hover:transform hover:scale-[1.02] hover:shadow-xl hover:shadow-[#f8a065]/10 w-full max-w-sm">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#f8a065]/5 to-[#f8a065]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative flex items-center justify-center mb-6 p-4 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl group-hover:from-orange-800/30 group-hover:to-amber-800/30 transition-all duration-500">
                <Settings size={32} className="text-gray-300 group-hover:text-[#f8a065] transition-colors duration-500" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold font-syne text-white mb-4">
                {t.landing.whyRPT.fundInfrastructure.title}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed font-syne">
                {t.landing.whyRPT.fundInfrastructure.description}
              </p>
            </div>

            {/* Card 2 */}
            <div className="group relative bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center border border-gray-800/50 hover:border-[#f8a065]/50 transition-all duration-500 hover:transform hover:scale-[1.02] hover:shadow-xl hover:shadow-[#f8a065]/10 w-full max-w-sm">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#f8a065]/5 to-[#f8a065]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative flex items-center justify-center mb-6 p-4 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl group-hover:from-orange-800/30 group-hover:to-amber-800/30 transition-all duration-500">
                <TrendingUp size={32} className="text-gray-300 group-hover:text-[#f8a065] transition-colors duration-500" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold font-syne text-white mb-4">
                {t.landing.whyRPT.unlockBenefits.title}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed font-syne">
                {t.landing.whyRPT.unlockBenefits.description}
              </p>
            </div>

            {/* Card 3 */}
            <div className="group relative bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center border border-gray-800/50 hover:border-[#f8a065]/50 transition-all duration-500 hover:transform hover:scale-[1.02] hover:shadow-xl hover:shadow-[#f8a065]/10 w-full max-w-sm">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#f8a065]/5 to-[#f8a065]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative flex items-center justify-center mb-6 p-4 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl group-hover:from-orange-800/30 group-hover:to-amber-800/30 transition-all duration-500">
                <Globe2 size={32} className="text-gray-300 group-hover:text-[#f8a065] transition-colors duration-500" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold font-syne text-white mb-4">
                {t.landing.whyRPT.driveInclusion.title}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed font-syne">
                {t.landing.whyRPT.driveInclusion.description}
              </p>
            </div>

            {/* Card 4 */}
            <div className="group relative bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center border border-gray-800/50 hover:border-[#f8a065]/50 transition-all duration-500 hover:transform hover:scale-[1.02] hover:shadow-xl hover:shadow-[#f8a065]/10 w-full max-w-sm">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#f8a065]/5 to-[#f8a065]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative flex items-center justify-center mb-6 p-4 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl group-hover:from-orange-800/30 group-hover:to-amber-800/30 transition-all duration-500">
                <Rocket size={32} className="text-gray-300 group-hover:text-[#f8a065] transition-colors duration-500" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold font-syne text-white mb-4">
                {t.landing.whyRPT.entrepreneurs.title}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed font-syne">
                {t.landing.whyRPT.entrepreneurs.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyRPT
export { WhyRPT }
export const whyRPT = WhyRPT
