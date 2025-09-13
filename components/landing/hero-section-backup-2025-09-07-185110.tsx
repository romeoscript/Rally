"use client"

import { useEffect, useMemo, useState } from "react"
import { PieChart, Gift, HelpCircle, Anchor, Key } from "lucide-react"
import { Home, Info, Workflow, TrendingUp, BookOpen, Users, Hourglass, Coins, UserPlus, Wallet, Banknote, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import Image from "next/image"
import { LanguageSelector } from "@/components/common/language-selector"
import { Logo } from "@/components/common/logo"
import { useLanguage } from "@/contexts/language-context"

// Helpers
function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max)
}
function addMonths(date: Date, months: number) {
  const d = new Date(date)
  const day = d.getDate()
  d.setMonth(d.getMonth() + months)
  if (d.getDate() < day) d.setDate(0)
  return d
}
function formatRemaining(ms: number) {
  if (ms <= 0) return "0d 0h 0m"
  const totalMinutes = Math.floor(ms / (1000 * 60))
  const days = Math.floor(totalMinutes / (60 * 24))
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60)
  const minutes = totalMinutes % 60
  return `${days}d ${hours}h ${minutes}m`
}
const nf = new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 })
function formatShort(n: number) {
  const abs = Math.abs(n)
  if (abs >= 1e9) return `${(n / 1e9).toFixed(1).replace(/\.0$/, "")}B`
  if (abs >= 1e6) return `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M`
  if (abs >= 1e3) return `${(n / 1e3).toFixed(1).replace(/\.0$/, "")}K`
  return nf.format(n)
}
function formatTranslatedString(template: string, values: { [key: string]: string | number }) {
  return template.replace(/{(\w+)}/g, (_, key) => values[key]?.toString() || "")
}

// deterministic decoration
function pseudoRandom(i: number, seed = 1337) {
  const x = Math.sin(i * 9301 + seed * 49297) * 233280
  return x - Math.floor(x)
}

type HeroSectionProps = {
  initialTokensSold?: number
  tokenTarget?: number
  saleStartDate?: string
  monthsDuration?: number
}

export function HeroSection({
  initialTokensSold = 125_000_000,
  tokenTarget = 300_000_000,
  saleStartDate,
  monthsDuration = 9,
}: HeroSectionProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMobileNavVisible, setIsMobileNavVisible] = useState(false)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)
  const { t, language } = useLanguage()

  // Resolve language robustly (context -> <html lang> -> navigator)
  const resolvedLang = useMemo(() => {
    const fromCtx = (language || (t as any)?.lang || "").toString()
    const fromHtml = typeof document !== "undefined" ? document.documentElement.lang : ""
    const fromNav = typeof navigator !== "undefined" ? navigator.language : ""
    const raw = (fromCtx || fromHtml || fromNav || "en").toLowerCase()
    // normalize like "fr-fr" => "fr"
    if (raw.startsWith("fr")) return "fr"
    if (raw.startsWith("ar")) return "ar"
    return "en"
  }, [language, t])

  const isFrench = resolvedLang === "fr"

  // Timing
  const startDate = useMemo(() => (saleStartDate ? new Date(saleStartDate) : new Date()), [saleStartDate])
  const endDate = useMemo(() => addMonths(startDate, monthsDuration), [startDate, monthsDuration])

  const [timeRemaining, setTimeRemaining] = useState<string>("--d --h --m")
  const [timeProgressPct, setTimeProgressPct] = useState<number>(0)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const totalMs = endDate.getTime() - startDate.getTime()
      const elapsedMs = now.getTime() - startDate.getTime()
      const remainingMs = endDate.getTime() - now.getTime()
      setTimeRemaining(formatRemaining(remainingMs))
      setTimeProgressPct(clamp((elapsedMs / totalMs) * 100, 0, 100))
    }
    updateTime()
    const id = setInterval(updateTime, 1000)
    return () => clearInterval(id)
  }, [startDate, endDate])

  const tokensPct = clamp((initialTokensSold / tokenTarget) * 100, 0, 100)

  // deterministic bubbles
  const bubbles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => {
      const r1 = pseudoRandom(i, 101)
      const r2 = pseudoRandom(i, 202)
      const r3 = pseudoRandom(i, 303)
      const r4 = pseudoRandom(i, 404)
      return {
        left: `${(r1 * 100).toFixed(6)}%`,
        top: `${(r2 * 100).toFixed(6)}%`,
        animationDelay: `${(r3 * 8).toFixed(3)}s`,
        animationDuration: `${(r4 * 16 + 12).toFixed(3)}s`,
      }
    })
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setMousePosition({ x: e.clientX, y: e.clientY })
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Handle swipe gestures for mobile navigation - UPDATED FOR LEFT SIDE
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      setTouchEnd(null)
      setTouchStart(e.targetTouches[0].clientX)
    }

    const handleTouchMove = (e: TouchEvent) => {
      setTouchEnd(e.targetTouches[0].clientX)
    }

    const handleTouchEnd = () => {
      if (!touchStart || !touchEnd) return
      
      const distance = touchStart - touchEnd
      const isLeftSwipe = distance > 50
      const isRightSwipe = distance < -50
      const startFromEdge = touchStart < 30 // Started from left edge
      const startFromNavArea = touchStart < 100 && isMobileNavVisible // Started from nav area when visible

      // Show nav: swipe right from left edge
      if (isRightSwipe && startFromEdge && !isMobileNavVisible) {
        setIsMobileNavVisible(true)
      }
      // Hide nav: swipe left when nav is visible
      else if (isLeftSwipe && (isMobileNavVisible || startFromNavArea)) {
        setIsMobileNavVisible(false)
      }
    }

    window.addEventListener("touchstart", handleTouchStart)
    window.addEventListener("touchmove", handleTouchMove)
    window.addEventListener("touchend", handleTouchEnd)

    return () => {
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchmove", handleTouchMove)
      window.removeEventListener("touchend", handleTouchEnd)
    }
  }, [touchStart, touchEnd, isMobileNavVisible])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) element.scrollIntoView({ behavior: "smooth" })
  }

  // ✅ Robust whitepaper opener
  const handleWhitePaperClick = () => {
    // Map of available PDFs in /public (adjust if you add more)
    const pdfByLang: Record<string, string> = {
      fr: "/RPTwhitepaper-fr.pdf",
      // ar: "/RPTwhitepaper-ar.pdf", // add this file under /public if/when you have it
      en: "/RPTwhitepaper.pdf",
    }
    const url = pdfByLang[resolvedLang] || pdfByLang.en
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <div
      id="hero-section"
      className="min-h-screen bg-black text-white overflow-hidden relative flex flex-col"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-yellow-500/20 via-orange-500/10 to-transparent rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-radial from-blue-500/15 via-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        /> */}
        {bubbles.map((b, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-bounce opacity-60"
            style={{
              left: b.left,
              top: b.top,
              animationDelay: b.animationDelay,
              animationDuration: b.animationDuration,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="relative flex justify-center items-center z-50 animate-fade-in">
        <Image
          alt="Star"
          width={200}
          height={200}
          className="absolute  select-none pointer-events-none top-0 mix-blend-screen bg-blend-screen w-full opacity-60"
          src={"/star.png"}
        />
        {/* Desktop Header */}
        <div className="hidden md:grid grid-cols-[1fr_auto_1fr] items-center gap-4 p-6 pt-8">
          <div className="relative flex items-center gap-2">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-lg opacity-50" />
              <Image
                src="/rt-logo.svg"
                alt={t.hero.rallyPointLogo}
                width={36}
                height={36}
                className="relative z-10"
                priority
              />
            </div>
            <div className="text-2xl font-bold font-syne relative z-10 bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
              {t.landing.cycleContent.rallyPoint}
            </div>
          </div>

          {/* Status */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 rounded-full bg-black/40 border border-white/20 backdrop-blur-xl px-6 py-3 shadow-xl">
              <div className="flex items-center gap-2">
                <Hourglass className="w-4 h-4 text-[#f28f4d]" />
                <span className="text-xs sm:text-sm md:text-base text-white/90 font-medium font-syne">
                  {t.hero.timeEnds} {timeRemaining}
                </span>
                <div className="w-24">
                  <Progress
                    value={timeProgressPct}
                    className="h-2 bg-white/10 [&>div]:bg-gradient-to-r [&>div]:from-[#f28f4d] [&>div]:to-[#f28f4d]"
                  />
                </div>
              </div>

              <span className="h-4 w-px bg-white/20" />

              <div className="flex items-center gap-2">
                <Coins className="w-4 h-4 text-[#f28f4d]" />
                <span className="text-xs sm:text-sm md:text-base text-white/90 font-medium font-syne">
                  {formatTranslatedString(t.hero.tokenProgress, {
                    tokensSold: formatShort(initialTokensSold),
                    tokenTarget: formatShort(tokenTarget),
                    percentage: tokensPct.toFixed(0),
                  })}
                </span>
                <div className="w-24">
                  <Progress
                    value={tokensPct}
                    className="h-2 bg-white/10 [&>div]:bg-gradient-to-r [&>div]:from-[#f28f4d] [&>div]:to-[#f28f4d]"
                  />
                </div>
              </div>
            </div>

            <div className="text-[8px] sm:text-[9px] text-gray-400 text-center max-w-lg font-syne whitespace-nowrap">
              {formatTranslatedString(t.hero.publicTokenSale, {
                tokenTarget: formatShort(tokenTarget),
                monthsDuration: monthsDuration.toString(),
              })}{" "}
              {t.hero.whicheverComesFirst && `(${t.hero.whicheverComesFirst})`}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-neutral-800/80 border border-white/20 rounded-full px-4 py-2 text-xs sm:text-sm text-white backdrop-blur-sm">
                <span className="font-syne">
                  {t.hero.contractLabel}: 0x…A3F9
                </span>
                <button
                  onClick={() =>
                    navigator.clipboard.writeText("0x...YOUR_CONTRACT_ADDRESS")
                  }
                  className="text-[#f28f4d] hover:text-amber-300 transition-colors font-syne"
                >
                  {t.hero.contractCopy}
                </button>
              </div>
              <div className="flex items-center gap-2 bg-neutral-800/80 border border-white/20 rounded-full px-4 py-2 text-xs sm:text-sm backdrop-blur-sm">
                <span className="text-white font-syne">
                  {t.hero.auditLabel}:
                </span>
                <span className="text-[#f28f4d] font-syne">
                  {t.hero.auditPending}
                </span>
              </div>
            </div>
          </div>

          {/* CTA + Language */}
          <div className="flex items-center gap-3 justify-self-end">
            <Button
              size="lg"
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-[#ff6b35] via-[#f8a065] to-[#ff8c42] text-white font-bold px-4 py-2 shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-105 hover:shadow-orange-500/50 font-binance-plex text-sm whitespace-nowrap"
              onClick={() => (window.location.href = "/auth/sign-up")}
            >
              <span className="relative z-10">{t.hero.signUp}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#ff5722] to-[#ff7043] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Button>
            <LanguageSelector />
          </div>
        </div>

        {/* Mobile header */}
        <div className="md:hidden">
          {/* <Image
            alt="Star"
            width={150}
            height={150}
            className="absolute select-none pointer-events-none top-0 mix-blend-screen bg-blend-screen w-full opacity-60"
            src={"/star.png"}
          /> */}
          <div className="flex items-center justify-between gap-3 p-4 md:p-6">
            <div className="relative flex items-center gap-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-lg opacity-50" />
                <Image
                  src="/rt-logo.svg"
                  alt={t.hero.rallyPointLogo}
                  width={36}
                  height={36}
                  className="relative z-10"
                  priority
                />
              </div>
              <div className="text-2xl font-bold font-syne bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
                {t.landing.cycleContent.rallyPoint}
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <Button
                size="sm"
                className="group relative overflow-hidden rounded-full bg-gradient-to-r from-[#ff6b35] via-[#f8a065] to-[#ff8c42] text-white font-bold px-3 py-1.5 md:px-4 md:py-2 shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-105 hover:shadow-orange-500/50 font-binance-plex text-xs md:text-sm whitespace-nowrap"
                onClick={() => (window.location.href = "/auth/sign-up")}
              >
                <span className="relative z-10">{t.hero.signUp}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff5722] to-[#ff7043] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
              <LanguageSelector />
            </div>
          </div>

          {/* Mobile status */}
          <div className="px-3 -mt-2">
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2 rounded-full bg-black/40 border border-white/20 backdrop-blur-xl px-4 py-2">
                <div className="flex items-center gap-1.5">
                  <Hourglass className="w-3 h-3 text-[#f28f4d]" />
                  <span className="text-xs text-white font-medium font-syne">
                    {timeRemaining}
                  </span>
                  <div className="w-16">
                    <Progress
                      value={timeProgressPct}
                      className="h-1.5 bg-white/10 [&>div]:bg-gradient-to-r [&>div]:from-[#f28f4d] [&>div]:to-[#f28f4d]"
                    />
                  </div>
                </div>

                <span className="h-3 w-px bg-white/15" />

                <div className="flex items-center gap-1.5">
                  <Coins className="w-3 h-3 text-[#f28f4d]" />
                  <span className="text-xs text-white font-medium font-syne">
                    {formatTranslatedString(t.hero.tokenProgress, {
                      tokensSold: formatShort(initialTokensSold),
                      tokenTarget: formatShort(tokenTarget),
                      percentage: tokensPct.toFixed(0),
                    })}
                  </span>
                  <div className="w-16">
                    <Progress
                      value={tokensPct}
                      className="h-1.5 bg-white/10 [&>div]:bg-gradient-to-r [&>div]:from-[#f28f4d] [&>div]:to-[#f28f4d]"
                    />
                  </div>
                </div>
              </div>

              <div className="text-[8px] sm:text-[10px] text-gray-400 text-center px-2 mt-1 font-syne whitespace-nowrap overflow-hidden">
                <div className="inline-block">
                  {formatTranslatedString(t.hero.mobileTokenSale, {
                    tokenTarget: formatShort(tokenTarget),
                    monthsDuration: monthsDuration.toString(),
                  })}{" "}
                  {t.hero.whicheverComesFirst &&
                    `(${t.hero.whicheverComesFirst})`}
                </div>
              </div>

              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1.5 bg-neutral-800/80 border border-white/20 rounded-full px-3 py-1 text-[10px] text-white backdrop-blur-sm">
                  <span className="font-syne">
                    {t.hero.contractLabel}: 0x…A3F9
                  </span>
                  <button
                    onClick={() =>
                      navigator.clipboard.writeText(
                        "0x...YOUR_CONTRACT_ADDRESS"
                      )
                    }
                    className="text-[#f28f4d] font-syne"
                  >
                    {t.hero.contractCopy}
                  </button>
                </div>
                <div className="flex items-center gap-1.5 bg-neutral-800/80 border border-white/20 rounded-full px-3 py-1 text-[10px] backdrop-blur-sm">
                  <span className="text-white font-syne">
                    {t.hero.auditLabel}:
                  </span>
                  <span className="text-[#f28f4d] font-syne">
                    {t.hero.auditPending}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Side nav - LEFT with responsive sizing */}
      <nav className="hidden md:block fixed left-2 lg:left-4 top-1/2 transform -translate-y-1/2 z-20">
        <div className="flex flex-col space-y-1.5 lg:space-y-2 bg-black/40 backdrop-blur-xl rounded-xl lg:rounded-2xl p-1.5 lg:p-2 border border-white/20 shadow-xl">
          {[
            { Icon: Home, label: t.hero.home, sectionId: "hero-section" },
            {
              Icon: PieChart,
              label: "Token Allocation",
              sectionId: "allocation-section",
            },
            { Icon: Key, label: t.hero.whyRPT, sectionId: "why-rpt" },
            { Icon: Gift, label: "Benefits", sectionId: "exclusive-section" },
            {
              Icon: TrendingUp,
              label: "Token Sale Progress",
              sectionId: "token-sale-phases",
            },
            { Icon: Users, label: "Referral Program", sectionId: "Referral" },
            {
              Icon: BookOpen,
              label: t.hero.newToCrypto,
              sectionId: "new-to-crypto",
            },
            { Icon: Anchor, label: "Footer", sectionId: "footer" },
          ].map(({ Icon, label, sectionId }, index) => (
            <button
              key={index}
              className="relative p-2 lg:p-2.5 rounded-lg lg:rounded-xl bg-white/5 hover:bg-gradient-to-r hover:from-yellow-400/20 hover:to-orange-400/20 transition-all duration-300 group hover:scale-110"
              onClick={() => scrollToSection(sectionId)}
            >
              <Icon className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-white/70 group-hover:text-[#f28f4d] transition-colors" />
              <span className="absolute left-full ml-2 lg:ml-3 top-1/2 -translate-y-1/2 text-xs lg:text-sm text-white opacity-0 group-hover:opacity-100 transition-all bg-black/90 px-2 lg:px-3 py-1 lg:py-2 rounded-md lg:rounded-lg border border-white/20 whitespace-nowrap font-syne pointer-events-none">
                {label}
              </span>
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Side nav - BOTTOM RIGHT */}
      <div className="md:hidden">
        {/* Backdrop */}
        {isMobileNavVisible && (
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-300"
            onClick={() => setIsMobileNavVisible(false)}
          />
        )}

        {/* Mobile nav - BOTTOM RIGHT with responsive sizing */}
        <nav
          className={`fixed bottom-4 right-4 z-50 transition-all duration-300 ease-out ${
            isMobileNavVisible
              ? "opacity-100 scale-100"
              : "opacity-0 scale-95 pointer-events-none"
          }`}
        >
          <div className="bg-black/90 backdrop-blur-xl rounded-2xl p-2 border border-white/20 shadow-2xl max-h-[70vh] overflow-y-auto">
            {/* Grid layout for mobile - responsive */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xs:grid-cols-2">
              {[
                { Icon: Home, label: t.hero.home, sectionId: "hero-section" },
                {
                  Icon: PieChart,
                  label: "Allocation",
                  sectionId: "allocation-section",
                },
                { Icon: Key, label: "Why RPT", sectionId: "why-rpt" },
                {
                  Icon: Gift,
                  label: "Benefits",
                  sectionId: "exclusive-section",
                },
                {
                  Icon: TrendingUp,
                  label: "Progress",
                  sectionId: "token-sale-phases",
                },
                { Icon: Users, label: "Referral", sectionId: "Referral" },
                {
                  Icon: BookOpen,
                  label: "Crypto 101",
                  sectionId: "new-to-crypto",
                },
                { Icon: Anchor, label: "Footer", sectionId: "footer" },
              ].map(({ Icon, label, sectionId }, index) => (
                <button
                  key={index}
                  className="relative p-3 rounded-xl bg-white/5 active:bg-gradient-to-r active:from-yellow-400/20 active:to-orange-400/20 transition-all duration-200 active:scale-95 flex flex-col items-center space-y-1 min-h-[60px] justify-center"
                  onClick={() => {
                    scrollToSection(sectionId);
                    setIsMobileNavVisible(false);
                  }}
                >
                  <Icon className="w-4 h-4 text-white/70 flex-shrink-0" />
                  <span className="text-xs text-white font-syne text-center leading-tight">
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Mobile nav toggle button - BOTTOM RIGHT */}
        <button
          onClick={() => setIsMobileNavVisible(!isMobileNavVisible)}
          className={`md:hidden fixed bottom-4 right-4 z-50 p-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30 transition-all duration-200 hover:scale-105 ${
            isMobileNavVisible ? "rotate-45" : ""
          }`}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMobileNavVisible ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Main */}
      <main className="flex flex-col items-center justify-center flex-grow relative z-10 p-4 md:p-8">
        {/* <div className="absolute top-0 w-40 h-80 bg-gradient-to-b from-white/50 to-transparent opacity-70 blur-xl transform rotate-[10deg] origin-bottom pointer-events-none -translate-y-1/2" /> */}

        {/* Desktop: coin + tagline */}
        <div className="hidden lg:block w-full max-w-none mx-auto">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-8">
            <div className="relative w-[350px] h-[350px] mx-auto flex items-center justify-center lg:col-start-2">
              <div className="absolute inset-0 rounded-full bg-gradient-radial from-blue-500/30 via-transparent to-transparent opacity-60 blur-3xl"></div>
              <div className="absolute inset-0 rounded-full bg-gradient-radial from-white/20 via-transparent to-transparent opacity-50 blur-2xl"></div>
              <div className="absolute inset-0 rounded-full bg-gradient-radial from-orange-500/20 via-transparent to-transparent opacity-45 blur-xl"></div>
              <div className="absolute inset-0 rounded-full bg-gradient-radial from-red-500/10 via-transparent to-transparent opacity-30 blur-lg"></div>
              <div
                className="absolute inset-0 rounded-full border-[3px] border-transparent animate-spin-slow"
                style={{
                  backgroundImage:
                    "conic-gradient(from 0deg at 50% 50%, #FFD700 0%, #FFA500 20%, transparent 50%, #FFA500 80%, #FFD700 100%)",
                  mask: "radial-gradient(circle at center, transparent 80%, black 80%)",
                  WebkitMask:
                    "radial-gradient(circle at center, transparent 80%, black 80%)",
                }}
              />
              <div className="relative  bg-transparent min-w-[600px] min-h-[600px] flex items-center justify-center">
                <Image
                  alt="coinbg"
                  width={300}
                  height={300}
                  className="absolute  w-full h-full object-cover"
                  style={{ zIndex: -2, mixBlendMode: "screen" }}
                  src={"bg.png"}
                />
                <video
                  src={"/PinDown.io_1753714523.mp4"}
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{
                    zIndex: -1,
                    scale: 1.1,
                    mixBlendMode: "screen",
                    backgroundBlendMode: "screen",
                  }}
                  className="absolute w-full h-full opacity-80 "
                />
                <Image
                  src="/images/mainlogo.png"
                  alt={t.hero.rallyPointCoinLogo}
                  width={280}
                  height={280}
                  className="rounded-full shadow-2xl shadow-[0_0_80px_rgba(255,215,0,0.35)]"
                  priority
                />
              </div>
            </div>

            {/* Tagline */}
            <div className="text-right lg:col-start-3 w-full lg:pr-16 xl:pr-20">
              <h2
                className={`font-bold font-syne bg-gradient-to-r from-white via-blue-200 to-orange-200 bg-clip-text text-transparent mb-4 ${
                  isFrench
                    ? "text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-relaxed"
                    : "text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight"
                }`}
              >
                {isFrench ? (
                  <>
                    {t.hero.thisTime === "Cette Fois," ? (
                      <>
                        {t.hero.thisTime}
                        <br />
                        {"C'est Nous"}
                      </>
                    ) : (
                      <>
                        {t.hero.thisTime}
                        <br />
                        {t.hero.itsUs}
                      </>
                    )}
                  </>
                ) : (
                  <>
                    {t.hero.thisTime}
                    <br />
                    {t.hero.itsUs}
                  </>
                )}
              </h2>
              <p
                className={`text-gray-400 font-syne mb-2 ${
                  isFrench
                    ? "text-[10px] sm:text-xs lg:text-sm xl:text-base leading-relaxed"
                    : "text-sm sm:text-base lg:text-lg xl:text-xl"
                }`}
              >
                <span className="block whitespace-nowrap">
                  {t.hero.lowerFees}
                </span>
                <span className="block whitespace-nowrap">
                  {t.hero.realAccess}
                </span>
              </p>
              <p
                className={`text-gray-400 font-syne ${
                  isFrench
                    ? "text-xs sm:text-sm lg:text-base xl:text-lg"
                    : "text-sm sm:text-base lg:text-lg xl:text-xl"
                }`}
              >
                {t.hero.yourPurchase}
              </p>
            </div>
          </div>

          {/* Desktop CTAs */}
          <div className="flex flex-col items-center gap-4 mt-8">
            <div className="px-4 py-2 rounded-full bg-gradient-to-r from-[#ff6b35]/20 via-[#f8a065]/20 to-[#ff8c42]/20 border border-[#f8a065]/40 text-xs sm:text-sm lg:text-base text-white backdrop-blur-sm flex items-center gap-2 animate-pulse font-syne shadow-lg shadow-orange-500/20">
              <span>⏳</span>
              <span>{t.hero.urgencyLine}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                className="group relative overflow-hidden rounded-full bg-gradient-to-r from-[#ff6b35] via-[#f8a065] to-[#ff8c42] text-white font-bold px-6 sm:px-8 lg:px-10 py-3 shadow-lg shadow-orange-500/30 transition-transform duration-300 hover:scale-105 hover:shadow-orange-500/50 font-binance-plex text-sm sm:text-base lg:text-lg"
                onClick={() => (window.location.href = "/auth/sign-up")}
              >
                <span className="relative z-10">{t.hero.participateNow}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff5722] to-[#ff7043] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
              <Button
                onClick={handleWhitePaperClick}
                variant="ghost"
                size="lg"
                className="group relative overflow-hidden text-white hover:bg-white hover:text-black px-6 sm:px-8 lg:px-10 py-3 rounded-full transition-all duration-300 hover:scale-105 border border-white/20 font-binance-plex text-sm sm:text-base lg:text-lg"
              >
                <span className="relative z-10">{t.hero.readWhitepaper}</span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile: centered */}
        <div className="lg:hidden flex flex-col items-center">
          <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] mx-auto flex items-center justify-center mb-8">
            <div className="absolute inset-0 rounded-full bg-gradient-radial from-blue-500/30 via-transparent to-transparent opacity-60 blur-3xl"></div>
            <div className="absolute inset-0 rounded-full bg-gradient-radial from-white/20 via-transparent to-transparent opacity-50 blur-2xl"></div>
            <div
              className="absolute inset-0 rounded-full border-[3px] border-transparent animate-spin-slow"
              style={{
                backgroundImage:
                  "conic-gradient(from 0deg at 50% 50%, #FFD700 0%, #FFA500 20%, transparent 50%, #FFA500 80%, #FFD700 100%)",
                mask: "radial-gradient(circle at center, transparent 80%, black 80%)",
                WebkitMask:
                  "radial-gradient(circle at center, transparent 80%, black 80%)",
              }}
            />
            <div className="relative  bg-transparent min-w-[500px] min-h-[500px] flex items-center justify-center">
              <Image
                alt="coinbg"
                width={200}
                height={200}
                className="absolute  w-full h-full object-cover"
                style={{ zIndex: -2, mixBlendMode: "screen" }}
                src={"bg.png"}
              />
              <video
                src={"/PinDown.io_1753714523.mp4"}
                autoPlay
                loop
                muted
                playsInline
                style={{
                  zIndex: -1,
                  scale: 1.1,
                  mixBlendMode: "screen",
                  backgroundBlendMode: "screen",
                }}
                className="absolute w-full h-full opacity-80 "
              />
              <Image
                src="/images/mainlogo.png"
                alt={t.hero.rallyPointCoinLogo}
                width={240}
                height={240}
                className="rounded-full shadow-2xl shadow-[0_0_80px_rgba(255,215,0,0.35)]"
                priority
              />
            </div>
          </div>

          <div className="text-center mb-8 px-4">
            <h2
              className={`font-bold font-syne mb-4 bg-gradient-to-r from-white via-blue-200 to-orange-200 bg-clip-text text-transparent ${
                isFrench
                  ? "text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-relaxed"
                  : "text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight"
              }`}
            >
              {isFrench ? (
                <>
                  {t.hero.thisTime === "Cette Fois," ? (
                    <>
                      {t.hero.thisTime}
                      <br />
                      {"C'est Nous"}
                    </>
                  ) : (
                    <>
                      {t.hero.thisTime}
                      <br />
                      {t.hero.itsUs}
                    </>
                  )}
                </>
              ) : (
                <>
                  {t.hero.thisTime}
                  <br />
                  {t.hero.itsUs}
                </>
              )}
            </h2>
            <p
              className={`text-gray-400 font-syne mb-2 max-w-md mx-auto ${
                isFrench
                  ? "text-[10px] sm:text-xs lg:text-sm xl:text-base leading-relaxed"
                  : "text-sm sm:text-base lg:text-lg xl:text-xl"
              }`}
            >
              <span className="block whitespace-nowrap">
                {t.hero.lowerFees}
              </span>
              <span className="block whitespace-nowrap">
                {t.hero.realAccess}
              </span>
            </p>
            <p
              className={`text-gray-400 font-syne max-w-md mx-auto ${
                isFrench
                  ? "text-xs sm:text-sm lg:text-base xl:text-lg"
                  : "text-sm sm:text-base lg:text-lg xl:text-xl"
              }`}
            >
              {t.hero.yourPurchase}
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 px-4 w-full max-w-sm">
            <div className="px-3 py-2 rounded-full bg-gradient-to-r from-[#ff6b35]/20 via-[#f8a065]/20 to-[#ff8c42]/20 border border-[#f8a065]/40 text-xs sm:text-sm text-[#ffa07a] backdrop-blur-sm flex items-center gap-2 animate-pulse shadow-lg font-syne">
              <span>⏳</span>
              <span>{t.hero.urgencyLine}</span>
            </div>

            <div className="flex flex-col gap-3 w-full">
              <Button
                size="lg"
                className="group relative overflow-hidden rounded-full bg-gradient-to-r from-[#ff6b35] via-[#f8a065] to-[#ff8c42] text-white font-bold px-6 sm:px-8 py-3 shadow-xl shadow-orange-500/30 transition-all duration-300 hover:scale-105 hover:shadow-orange-500/50 w-full text-sm sm:text-base md:text-lg font-binance-plex"
                onClick={() => (window.location.href = "/auth/sign-up")}
              >
                <span className="relative z-10">{t.hero.participateNow}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff5722] to-[#ff7043] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
              <Button
                onClick={handleWhitePaperClick}
                variant="ghost"
                size="lg"
                className="group relative overflow-hidden text-white hover:bg-white/10 px-6 sm:px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 w-full border border-white/20 backdrop-blur-sm text-sm sm:text-base md:text-lg font-binance-plex"
              >
                <span className="relative z-10">{t.hero.readWhitepaper}</span>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
            </div>
          </div>
        </div>

        {/* 4-Step flow */}
        <div className="mt-8 md:mt-12 max-w-6xl mx-auto px-4 flex flex-col items-center">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4 text-white leading-tight font-syne">
              {t.hero.getStarted}
            </h2>
            <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-gray-400 font-syne hidden lg:block">
              {t.hero.followSteps}
            </p>
            <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-gray-400 font-syne lg:hidden">
              {t.hero.followStepsMobile}
            </p>
          </div>

          {/* Desktop 4 cards */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-6 mb-12 w-full max-w-7xl">
            {[
              { icon: UserPlus, ...t.hero.steps[0] },
              { icon: Wallet, ...t.hero.steps[1] },
              { icon: Banknote, ...t.hero.steps[2] },
              { icon: ShoppingCart, ...t.hero.steps[3] },
            ].map((step, index) => (
              <div key={index} className="group relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-black font-bold text-sm">
                    {index + 1}
                  </span>
                </div>

                <div className="relative bg-gradient-to-br from-neutral-900/90 to-black/95 backdrop-blur-sm rounded-xl border border-[#f28f4d] group-hover:border-orange-500/50 transition-all duration-300 p-6 pt-8 shadow-lg group-hover:scale-105 group-hover:translate-y-[-4px] h-[240px] flex flex-col group-hover:shadow-xl group-hover:shadow-orange-500/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="flex justify-center mb-4 relative">
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 border border-yellow-400/30 rounded-xl flex items-center justify-center group-hover:border-yellow-400/50 transition-all duration-300 group-hover:from-orange-800/30 group-hover:to-amber-800/30">
                      <step.icon className="w-6 h-6 text-[#f28f4d] group-hover:text-orange-400 transition-colors" />
                    </div>
                  </div>

                  <div className="text-center flex-grow flex flex-col justify-center relative">
                    <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-yellow-100 transition-colors font-syne">
                      {(step as any).title}
                    </h3>
                    <p className="text-gray-400 group-hover:text-neutral-300 transition-colors text-sm sm:text-base font-syne leading-relaxed">
                      {(step as any).description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile stacked */}
          <div className="lg:hidden grid grid-cols-1 gap-6 mb-12 w-full max-w-md">
            {[
              { icon: UserPlus, ...t.hero.steps[0] },
              { icon: Wallet, ...t.hero.steps[1] },
              { icon: Banknote, ...t.hero.steps[2] },
              { icon: ShoppingCart, ...t.hero.steps[3] },
            ].map((step, index) => (
              <div key={index} className="group relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-black font-bold text-sm">
                    {index + 1}
                  </span>
                </div>

                <div className="relative bg-gradient-to-br from-neutral-900/90 to-black/95 backdrop-blur-sm rounded-xl border border-[#f28f4d] group-hover:border-orange-500/50 transition-all duration-300 p-5 pt-7 shadow-lg group-hover:translate-y-[-4px] h-[180px] flex flex-col group-hover:shadow-xl group-hover:shadow-orange-500/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="flex justify-center mb-3 relative">
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 border border-yellow-400/30 rounded-xl flex items-center justify-center group-hover:border-yellow-400/50 transition-all duration-300 group-hover:from-orange-800/30 group-hover:to-amber-800/30">
                      <step.icon className="w-6 h-6 text-[#f28f4d] group-hover:text-orange-400 transition-colors" />
                    </div>
                  </div>

                  <div className="text-center flex-grow flex flex-col justify-center relative">
                    <h3 className="text-base font-semibold text-white mb-2 group-hover:text-yellow-100 transition-colors font-syne">
                      {(step as any).title}
                    </h3>
                    <p className="text-gray-400 group-hover:text-neutral-300 transition-colors text-xs sm:text-sm font-syne leading-relaxed">
                      {(step as any).description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="group relative overflow-hidden bg-gradient-to-r from-[#ff6b35] via-[#f8a065] to-[#ff8c42] text-white font-bold px-8 sm:px-10 lg:px-12 py-4 rounded-full shadow-xl shadow-orange-500/40 hover:shadow-orange-500/60 transition-all duration-300 hover:scale-105 text-base sm:text-lg lg:text-xl font-binance-plex"
              onClick={() => (window.location.href = "/auth/sign-up")}
            >
              <span className="relative z-10 flex items-center gap-2">
                {t.hero.finalCta}
                <div className="w-4 h-4 border-r-2 border-t-2 border-white transform rotate-45 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#ff5722] to-[#ff7043] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
            </Button>
            <p className="text-gray-400 text-xs sm:text-sm lg:text-base mt-4 font-light font-syne">
              {t.hero.rulesLine}
            </p>
          </div>
        </div>
      </main>

      {/* Mouse follow */}
      <div
        className="fixed w-6 h-6 bg-gradient-radial from-yellow-400/50 to-transparent rounded-full pointer-events-none z-50 blur-sm transition-all duration-100 ease-out"
        style={{ left: mousePosition.x - 12, top: mousePosition.y - 12 }}
      />
      <div
        className="fixed w-3 h-3 bg-yellow-400/80 rounded-full pointer-events-none z-50 transition-all duration-75 ease-out"
        style={{ left: mousePosition.x - 6, top: mousePosition.y - 6 }}
      />
    </div>
  );
}