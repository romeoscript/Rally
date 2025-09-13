"use client"

import Image from "next/image"
import { AllocationItem } from "@/components/landing/allocation-item"
import { useLanguage } from "@/contexts/language-context"

export default function AllocationBreakdown() {
  const { t } = useLanguage()
  const notesHeading = t.landing.allocation.notesHeading ?? "Notes"

  const allocationData = [
    {
      icon: <Image src="/icons/public.svg" alt="Public Sale Icon" width={20} height={20} className="w-5 h-5" />,
      category: t.landing.allocation.publicSale,
      percentage: 30,
      isLocked: false,
      progressBarColor: "bg-white",
      notes: t.landing.allocation.publicSaleNote 
    },
    {
      icon: <Image src="/icons/communityicon.svg" alt="Community Icon" width={20} height={20} className="w-5 h-5" />,
      category: t.landing.allocation.communityGrowth,
      percentage: 20,
      isLocked: false,
      progressBarColor: "bg-[#fa9b51]",
      notes: t.landing.allocation.communityGrowthNote,
    },
    {
      icon: <Image src="/icons/treasury.svg" alt="Treasury Icon" width={20} height={20} className="w-5 h-5" />,
      category: t.landing.allocation.treasury,
      percentage: 30,
      isLocked: true,
      progressBarColor: "bg-[#00BFA6]",
      notes: t.landing.allocation.treasuryNote, 
    },
    {
      icon: <Image src="/icons/Team.svg" alt="Team Icon" width={20} height={20} className="w-5 h-5" />,
      category: t.landing.allocation.team,
      percentage: 10,
      isLocked: true,
      progressBarColor: "bg-white",
      notes: t.landing.allocation.teamNote,
    },
    {
      icon: (
        <Image
          src="/icons/earlycontributor.svg"
          alt="Early Contributor Icon"
          width={20}
          height={20}
          className="w-5 h-5"
        />
      ),
      category: t.landing.allocation.earlyContributor,
      percentage: 5,
      isLocked: true,
      progressBarColor: "bg-[#fa9b51]",
      notes: t.landing.allocation.earlyContributorNote,
    },
    {
      icon: <Image src="/icons/liquidity.svg" alt="Liquidity Icon" width={20} height={20} className="w-5 h-5" />,
      category: t.landing.allocation.liquidityProvision,
      percentage: 5,
      isLocked: true,
      progressBarColor: "bg-[#00BFA6]",
      notes: t.landing.allocation.liquidityProvisionNote,
    },
  ]

  return (
    <div className="flex justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl">
        {/* Header - CENTERED globally */}
        <div className="mb-4 sm:mb-6 text-center">
          <div className="mb-4 sm:mb-6">
            <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 font-syne">
              {t.landing.allocation.category}
            </h2>
            <p className="text-gray-400 text-sm sm:text-base lg:text-lg xl:text-xl font-syne">
              {t.landing.allocation.categoryDescription}
            </p>
          </div>

          {/* Column headers – match the grid in rows */}
          <div className="hidden sm:grid grid-cols-12 gap-x-4 text-[#FF9853] text-xs sm:text-sm md:text-base font-bold font-syne uppercase tracking-wide mb-4">
            <div className="col-span-4 text-left">{t.landing.allocation.categoryHeader}</div>
            <div className="col-span-3 text-center">{t.landing.allocation.allocationHeader}</div>
            <div className="col-span-5 text-right">{notesHeading}</div>
          </div>
        </div>

        {/* Rows */}
        <div className="space-y-2 sm:space-y-3">
          {allocationData.map((item, index) => (
            <AllocationItem
              key={index}
              icon={item.icon}
              category={item.category}
              percentage={item.percentage}
              isLocked={item.isLocked}
              progressBarColor={item.progressBarColor}
              notes={item.notes}
            />
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-800/30">
          <p className="text-[#9CA3AF] text-[10px] sm:text-xs md:text-sm font-syne text-left leading-relaxed">
            <span className="text-[#f8a065] font-semibold">{t.landing.allocation.disclaimername}</span> {t.landing.allocation.disclaimer}
          </p>
        </div>
      </div>
    </div>
  )
}
