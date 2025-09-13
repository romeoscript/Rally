"use client"

import type * as React from "react"
import { useLanguage } from "@/contexts/language-context"

interface AllocationItemProps {
  icon: React.ReactNode
  category: string
  percentage: number
  isLocked?: boolean
  progressBarColor: string
  notes?: string
}

function AllocationItem({
  icon,
  category,
  percentage,
  isLocked = false,
  progressBarColor,
  notes,
}: AllocationItemProps) {
  const { t } = useLanguage()

  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-x-3 sm:gap-x-4 py-2 sm:py-3 md:py-4 border-b border-gray-800/30 last:border-b-0">
      {/* Category */}
      <div className="col-span-1 sm:col-span-4 flex items-center gap-2 sm:gap-3 min-w-0">
        <div className="text-white text-base sm:text-lg md:text-xl flex-shrink-0">{icon}</div>
        <span className="text-[#E5E7EB] text-xs sm:text-sm md:text-base lg:text-lg font-medium font-syne truncate">
          {category}
        </span>
      </div>

      {/* Allocation (%) */}
      <div className="col-span-1 sm:col-span-3 mt-1 sm:mt-0 flex items-center justify-start sm:justify-center">
        <div className="flex items-center gap-1">
          <span className="text-white text-sm sm:text-base md:text-lg font-medium font-syne">
            {percentage}%
          </span>
          {isLocked && (
            <span className="text-[#717171] text-[10px] sm:text-xs md:text-sm font-syne">
              (locked)
            </span>
          )}
        </div>
      </div>

      {/* Notes */}
      <div className="col-span-1 sm:col-span-5 mt-1 sm:mt-0 flex items-center">
        {notes && (
          <p className="text-[#9CA3AF] text-[10px] sm:text-xs md:text-sm font-syne sm:text-right w-full leading-relaxed">
            {notes}
          </p>
        )}
      </div>

      {/* Progress bar (full width) */}
      <div className="col-span-1 sm:col-span-12 mt-2 sm:mt-3">
        <div className="w-full h-1 sm:h-[3px] bg-gray-800/50 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${progressBarColor}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export { AllocationItem }
