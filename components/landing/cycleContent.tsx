"use client"

import { useRef, useEffect } from "react"
import { useLanguage } from "@/contexts/language-context"
import { useTokenSaleData } from '@/hooks/use-token-sale-data'

const Ccontent = () => {
  const { t } = useLanguage()
  const { tokensSold, tokensLeft } = useTokenSaleData()

  // Create dynamic item with token sale data
  const dynamicItem = `RPT ● ${tokensSold} Sold. ${tokensLeft} Left.`

  const items: string[] =
    Array.isArray(t.landing?.cycleContent?.tickerItems) &&
    (t.landing.cycleContent.tickerItems as string[]).length
      ? [...(t.landing.cycleContent.tickerItems as string[]), dynamicItem]
      : [t.landing.cycleContent.tagline as string, dynamicItem]

  const dot = ["bg-blue-500", "bg-orange-500", "bg-white"]

  return (
    <div className="flex flex-shrink-0">
      {items.map((item, i) => (
        <span key={i} className="inline-block mx-6 sm:mx-8 lg:mx-12">
          <span className="font-bold text-white font-plex">
            {t.landing.cycleContent.rallyPoint}
          </span>
          <span
            className={`inline-block w-2 h-2 rounded-full mx-2 ${dot[i % dot.length]}`}
          />
          <span className="font-plex">{item}</span>
        </span>
      ))}
    </div>
  )
}

export default function CycleContent() {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let animationFrame: number
    let scrollAmount = 0

    const scroll = () => {
      scrollAmount += 0.8

      const singleContentWidth = scrollContainer.scrollWidth / 2
      scrollAmount %= singleContentWidth
      scrollContainer.scrollLeft = scrollAmount

      animationFrame = requestAnimationFrame(scroll)
    }

    animationFrame = requestAnimationFrame(scroll)

    return () => cancelAnimationFrame(animationFrame)
  }, [])

  return (
    <div className="my-8 sm:my-12 lg:my-16">
      <div
        className="relative w-full overflow-hidden py-4 sm:py-6 bg-[#121212] border-t border-b border-gray-800"
        style={{ transform: "rotate(-8deg)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#121212] via-transparent to-[#121212] z-10 pointer-events-none"></div>
        <div
          ref={scrollRef}
          className="whitespace-nowrap text-gray-400 text-base sm:text-lg lg:text-xl font-semibold flex overflow-x-hidden font-plex"
          style={{ scrollBehavior: "auto" }}
        >
          <Ccontent />
          <Ccontent />
        </div>
      </div>
    </div>
  )
}
