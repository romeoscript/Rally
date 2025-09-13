"use client"

import { Button } from "@/components/ui/button"
import { Check, Clock, Lock, UserCheck, Trophy, Play, User, Zap, Flag, RefreshCw } from "lucide-react"
import { useState, useEffect, useRef, useCallback } from "react"
import { useLanguage } from "@/contexts/language-context"
import { useTokenSaleData } from "@/hooks/use-token-sale-data"

// Utility function to format translated strings with placeholders
function formatTranslatedString(template: string, values: { [key: string]: string | number }) {
  return template.replace(/{(\w+)}/g, (_, key) => values[key]?.toString() || '')
}

// Helper function to format target amounts
function formatTarget(amount: number) {
  if (amount >= 1000000) {
    const millions = amount / 1000000
    if (millions % 1 === 0) {
      return `${millions}M`
    } else {
      return `${millions.toFixed(2).replace(/\.?0+$/, '')}M`
    }
  } else if (amount >= 1000) {
    const thousands = amount / 1000
    if (thousands % 1 === 0) {
      return `${thousands}K`
    } else {
      return `${thousands.toFixed(1).replace(/\.0$/, '')}K`
    }
  } else {
    return `${amount}`
  }
}

// Clean Animated Runner Component with proper direction
function CleanRunner({ position, phase, isActive, direction = 'right' }: { 
  position: { x: number, y: number }, 
  phase: any,
  isActive: boolean,
  direction?: 'left' | 'right'
}) {
  const [animationState, setAnimationState] = useState('running');
  
  useEffect(() => {
    if (phase?.isCompleted) {
      setAnimationState('celebrating');
    } else if (isActive) {
      setAnimationState('running');
    } else {
      setAnimationState('running');
    }
  }, [phase, isActive]);

  const runnerStates = {
    running: { 
      color: 'rgba(26, 26, 26, 0.95)',
      animation: 'animate-bounce',
      content: direction === 'left' ? 
        <div className="text-2xl animate-pulse" style={{ transform: 'scaleX(-1)' }}>🏃🏿‍♂️</div> :
        <div className="text-2xl animate-pulse">🏃🏿‍♂️</div>
    },
    celebrating: { 
      color: 'rgba(26, 26, 26, 0.95)',
      animation: 'animate-pulse',
      content: <div className="text-2xl">🏆</div>
    }
  };

  const currentState = runnerStates[animationState as keyof typeof runnerStates] || runnerStates.running;

  return (
    <div 
      className={`absolute w-12 h-12 rounded-full border-2 border-[#f8a065] shadow-xl flex items-center justify-center transition-all duration-1000 ${currentState.animation} z-50`}
      style={{ 
        backgroundColor: currentState.color,
        left: `${position.x}px`, 
        top: `${position.y}px`,
        transform: 'translate(-50%, -50%)',
        boxShadow: '0 6px 24px rgba(0, 0, 0, 0.4), 0 0 0 3px rgba(248, 160, 101, 0.3)'
      }}
    >
      {currentState.content}
    </div>
  );
}

// START Card Component
function StartCard({ totalRaised, totalTarget, currentPhase, overallProgress, refetch }: {
  totalRaised: number,
  totalTarget: number,
  currentPhase: any,
  overallProgress: number,
  refetch: () => void
}) {
  const { t } = useLanguage()
  
  // Helper function to get the correct phases ahead text
  const getPhasesAheadText = () => {
    if (!currentPhase) {
      return t.landing?.tokenSalePhases?.phasesAhead?.["3phases"] || 'Token Sale Progress'
    }
    
    const phaseNumber = currentPhase.phase
    if (phaseNumber === 1) {
      return t.landing?.tokenSalePhases?.phasesAhead?.["3phases"] || 'Token Sale Progress'
    } else if (phaseNumber === 2) {
      return t.landing?.tokenSalePhases?.phasesAhead?.["2phases"] || 'Token Sale Progress'
    } else if (phaseNumber === 3) {
      return t.landing?.tokenSalePhases?.phasesAhead?.["1phase"] || 'Token Sale Progress'
    } else {
      return t.landing?.tokenSalePhases?.phasesAhead?.["allComplete"] || 'Token Sale Complete'
    }
  }
  
  const getCurrentPhaseText = () => {
    if (!currentPhase) {
      return t.landing?.tokenSalePhases?.none || 'None'
    }
    return `${t.landing?.tokenSalePhases?.phase || 'Phase'} ${currentPhase.phase}`
  }
  
  return (
    <div className="w-full max-w-[300px] sm:max-w-[320px] lg:max-w-[350px] rounded-lg p-3 sm:p-4 lg:p-6 text-white bg-black backdrop-blur-sm border border-slate-600/30">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <span className="inline-flex items-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm md:text-base font-syne font-semibold bg-gradient-to-r from-blue-600/20 to-cyan-500/20 border border-blue-400/30 text-blue-200 backdrop-blur-sm transition-all duration-300 shadow-lg">
          <Flag className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
          {t.landing?.tokenSalePhases?.start || 'START'}
        </span>
        <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700 text-xs px-1.5 py-1" onClick={refetch}>
          <RefreshCw className="w-3 h-3" />
        </Button>
      </div>
      
      <div className="flex justify-center mb-3 sm:mb-4">
        <div className="text-center">
          <div className="text-xs sm:text-sm font-syne text-gray-400">{t.landing?.tokenSalePhases?.totalRaised || 'Total Raised'}</div>
          <div className="text-xs sm:text-sm lg:text-base font-syne font-bold text-white">${(totalRaised / 1000000).toFixed(1)}M</div>
        </div>
      </div>
      
      <h2 className="mb-3 sm:mb-6 text-2xl sm:text-3xl md:text-4xl font-bold font-syne text-white leading-tight">
        <span className="sm:hidden">{t.landing?.tokenSalePhases?.launchTitle?.split(' ').slice(0, 2).join(' ') || 'Token Sale'}</span>
        <span className="hidden sm:inline">{t.landing?.tokenSalePhases?.launchTitle || 'Token Sale Launch'}</span>
      </h2>
      
      <div className="mb-3 sm:mb-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-gray-400 text-xs sm:text-sm lg:text-base font-syne">{t.landing?.tokenSalePhases?.overallProgress || 'Overall Progress'}</p>
          <p className="text-gray-400 text-xs sm:text-sm lg:text-base font-syne">
            ${totalRaised.toLocaleString()} / ${totalTarget.toLocaleString()}
          </p>
        </div>
        <div className="h-2 w-full rounded-full bg-gray-700">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#f8a065] to-[#ff9853] transition-all duration-500"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
        <div className="text-right mt-1">
          <span className="text-xs sm:text-sm lg:text-base font-syne font-bold text-white">{Math.round(overallProgress)}%</span>
        </div>
      </div>
      
      <div className="mb-4 sm:mb-6 text-gray-400 text-xs sm:text-sm lg:text-base font-syne bg-slate-800/50 rounded-lg px-2 sm:px-3 py-2">
        <span className="sm:hidden">{getCurrentPhaseText()}{currentPhase?.isActive ? ` (${t.landing?.tokenSalePhases?.active || 'Active'})` : ''}</span>
        <span className="hidden sm:inline">{getPhasesAheadText()} • Current: {getCurrentPhaseText()}{currentPhase?.isActive ? ` (${t.landing?.tokenSalePhases?.active || 'Active'})` : ''}</span>
      </div>
      
      <h3 className="mb-2 sm:mb-3 text-sm sm:text-base lg:text-lg font-syne font-semibold text-white">
        {t.landing?.tokenSalePhases?.launchOverview || 'Launch Overview:'}
      </h3>
      <ul className="space-y-1.5 sm:space-y-2">
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 shrink-0 rounded-full bg-blue-400" />
          <span className="text-gray-400 text-xs sm:text-sm lg:text-base font-syne">
            {t.landing?.tokenSalePhases?.foundationPhase || 'Foundation Phase'} ({t.landing?.tokenSalePhases?.phase1?.price || '$0.08'})
          </span>
        </li>
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 shrink-0 rounded-full bg-[#f28f4d]" />
          <span className="text-gray-400 text-xs sm:text-sm lg:text-base font-syne">
            {t.landing?.tokenSalePhases?.expansionPhase || 'Expansion Phase'} ({t.landing?.tokenSalePhases?.phase2?.price || '$0.12'})
          </span>
        </li>
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 shrink-0 rounded-full bg-purple-400" />
          <span className="text-gray-400 text-xs sm:text-sm lg:text-base font-syne">
            {t.landing?.tokenSalePhases?.launchPhase || 'Launch Phase'} ({t.landing?.tokenSalePhases?.phase3?.price || '$0.15'})
          </span>
        </li>
      </ul>
    </div>
  )
}

// PhaseCard Component with dropdown arrows
function PhaseCard({ phase }: { phase: any }) {
  const { t } = useLanguage()
  
  if (!phase) {
    return null
  }

  const getStatusIcon = () => {
    if (phase?.isCompleted) return <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
    if (phase?.isActive) return <Play className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
    return <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
  }

  const getStatusColor = () => {
    if (phase?.isCompleted) return 'from-green-600/20 to-green-500/20 border-green-400/30'
    if (phase?.isActive) return 'from-blue-600/20 to-blue-500/20 border-blue-400/30'
    return 'from-slate-600/20 to-slate-500/20 border-slate-400/30'
  }

  return (
    <div className="w-full max-w-[300px] sm:max-w-[320px] lg:max-w-[350px] rounded-lg p-3 sm:p-4 lg:p-6 text-white bg-black backdrop-blur-sm border border-slate-600/30">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <span className={`inline-flex items-center gap-1 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm md:text-base font-syne font-semibold bg-gradient-to-r ${getStatusColor()} backdrop-blur-sm transition-all duration-300 shadow-lg`}>
          {getStatusIcon()}
          {t.landing?.tokenSalePhases?.phase || 'Phase'} {phase?.phase || 1}
        </span>
        <div className="text-right">
          <div className="text-xs sm:text-sm font-syne text-gray-400">{t.landing?.tokenSalePhases?.totalTarget || 'Target'}</div>
          <div className="text-sm sm:text-base lg:text-lg font-syne font-bold text-white">{formatTarget(phase?.target || 0)}</div>
        </div>
      </div>

      <h2 className="mb-3 sm:mb-4 text-base sm:text-lg lg:text-xl xl:text-2xl font-semibold font-syne text-white leading-tight">
        {phase?.title || `${t.landing?.tokenSalePhases?.phase || 'Phase'} ${phase?.phase || 1} - ${phase?.name || 'Unknown'}`}
      </h2>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-slate-800/50 rounded-lg p-3">
          <div className="text-xs text-gray-400 font-syne mb-1">Price</div>
          <div className="text-sm lg:text-base font-syne font-bold text-white">{phase?.price || '$0.00'}</div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-3">
          <div className="text-xs text-gray-400 font-syne mb-1">Tokens</div>
          <div className="text-sm lg:text-base font-syne font-bold text-white">{phase?.tokens || '0 RPT'}</div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-gray-400 text-xs sm:text-sm lg:text-base font-syne">{t.landing?.tokenSalePhases?.progress || 'Progress'}</p>
          <p className="text-gray-400 text-xs sm:text-sm lg:text-base font-syne">
            ${((phase?.raised || 0) / 1000000).toFixed(1)}M / ${((phase?.target || 0) / 1000000).toFixed(1)}M
          </p>
        </div>
        <div className="h-2 w-full rounded-full bg-gray-700">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#f8a065] to-[#ff9853] transition-all duration-500"
            style={{ width: `${phase?.percentage || 0}%` }}
          />
        </div>
        <div className="text-right mt-1">
          <span className="text-xs sm:text-sm lg:text-base font-syne font-bold text-white">{Math.round(phase?.percentage || 0)}%</span>
        </div>
      </div>

      <div className="space-y-3">
        <details className="group">
          <summary className="cursor-pointer text-sm font-syne font-semibold text-gray-400 hover:text-white flex items-center justify-between p-2 bg-slate-800/30 rounded">
            {t.landing?.tokenSalePhases?.useOfFundsHeading || 'Use of Funds'}
            <span className="group-open:rotate-180 transition-transform">▼</span>
          </summary>
          <div className="mt-2 p-3 bg-slate-800/20 rounded text-xs font-syne text-gray-400">
            <ul className="space-y-1">
              {phase?.useOfFunds?.map((item: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-slate-400 mt-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </details>

        <details className="group">
          <summary className="cursor-pointer text-sm font-syne font-semibold text-gray-400 hover:text-white flex items-center justify-between p-2 bg-slate-800/30 rounded">
            {t.landing?.tokenSalePhases?.milestonesHeading || 'Milestones'}
            <span className="group-open:rotate-180 transition-transform">▼</span>
          </summary>
          <div className="mt-2 p-3 bg-slate-800/20 rounded text-xs font-syne text-gray-400">
            <ul className="space-y-1">
              {phase?.milestones?.map((item: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-slate-400 mt-2 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </details>
      </div>
    </div>
  )
}

// Main component
export default function TokenSalePhases() {
  const { t } = useLanguage()
  const { phases, totalRaised, totalTarget, runnerPosition, loading, refetch } = useTokenSaleData()
  
  const desktopContainerRef = useRef<HTMLDivElement>(null)
  const startRef = useRef<HTMLDivElement>(null)
  const phase1Ref = useRef<HTMLDivElement>(null)
  const phase2Ref = useRef<HTMLDivElement>(null)
  const phase3Ref = useRef<HTMLDivElement>(null)

  const [trackPath, setTrackPath] = useState("")
  const [svgDimensions, setSvgDimensions] = useState({ width: 0, height: 0 })
  const [runnerPos, setRunnerPos] = useState({ x: 0, y: 0 })

  const overallProgress = (totalRaised / totalTarget) * 100
  const currentPhase = phases?.find(p => p.isActive)

  const calculateTrackPath = useCallback(() => {
    if (!desktopContainerRef.current || !startRef.current || !phase1Ref.current || 
        !phase2Ref.current || !phase3Ref.current) {
      return
    }

    const containerRect = desktopContainerRef.current.getBoundingClientRect()
    const startRect = startRef.current.getBoundingClientRect()
    const phase1Rect = phase1Ref.current.getBoundingClientRect()
    const phase2Rect = phase2Ref.current.getBoundingClientRect()
    const phase3Rect = phase3Ref.current.getBoundingClientRect()

    const dotOffsetFromCardRight = 0
    const dotOffsetFromCardLeft = 0
    const dotOffsetFromCardTop = 200

    // Calculate line endpoints to connect cleanly to card edges
    const start_x = startRect.left + startRect.width - containerRect.left
    const start_y = startRect.top + dotOffsetFromCardTop - containerRect.top

    const p1_x = phase1Rect.left - containerRect.left
    const p1_y = phase1Rect.top + dotOffsetFromCardTop - containerRect.top

    const p1_out_x = phase1Rect.left + phase1Rect.width - containerRect.left
    const p1_out_y = phase1Rect.top + dotOffsetFromCardTop - containerRect.top

    const p2_x = phase2Rect.left - containerRect.left
    const p2_y = phase2Rect.top + dotOffsetFromCardTop - containerRect.top

    const p2_out_x = phase2Rect.left + phase2Rect.width - containerRect.left
    const p2_out_y = phase2Rect.top + dotOffsetFromCardTop - containerRect.top

    const p3_x = phase3Rect.left - containerRect.left
    const p3_y = phase3Rect.top + dotOffsetFromCardTop - containerRect.top

    // Create clean straight lines
    setTrackPath(`M ${start_x} ${start_y} L ${p1_x} ${p1_y} M ${p1_out_x} ${p1_out_y} L ${p2_x} ${p2_y} M ${p2_out_x} ${p2_out_y} L ${p3_x} ${p3_y}`)
    setSvgDimensions({
      width: containerRect.width,
      height: containerRect.height,
    })

    if (currentPhase) {
      const phaseProgress = currentPhase.percentage / 100
      let runnerX, runnerY

      if (currentPhase.phase === 1) {
        // START to Phase 1 (moving right)
        runnerX = start_x + (p1_x - start_x) * phaseProgress
        runnerY = start_y + (p1_y - start_y) * phaseProgress - 5
      } else if (currentPhase.phase === 2) {
        // Phase 1 to Phase 2 (moving left)
        runnerX = p1_out_x + (p2_x - p1_out_x) * phaseProgress
        runnerY = p1_out_y + (p2_y - p1_out_y) * phaseProgress - 5
      } else if (currentPhase.phase === 3) {
        // Phase 2 to Phase 3 (moving right)
        runnerX = p2_out_x + (p3_x - p2_out_x) * phaseProgress
        runnerY = p2_out_y + (p3_y - p2_out_y) * phaseProgress - 5
      }

      if (runnerX !== undefined && runnerY !== undefined) {
        setRunnerPos({ x: runnerX, y: runnerY })
      }
    }
  }, [currentPhase])

  useEffect(() => {
    calculateTrackPath()
    window.addEventListener("resize", calculateTrackPath)
    const observer = new MutationObserver(calculateTrackPath)
    if (desktopContainerRef.current) {
      observer.observe(desktopContainerRef.current, {
        childList: true,
        subtree: true,
        attributes: true,
      })
    }
    return () => {
      window.removeEventListener("resize", calculateTrackPath)
      observer.disconnect()
    }
  }, [calculateTrackPath])

  // Get runner direction based on current phase movement - face where you're going!
  const getRunnerDirection = () => {
    if (!currentPhase) return 'right'
    // Face the direction you're running TO (like running to the finish line)
    if (currentPhase.phase === 1) return 'right' // Running TO Phase 1 (which is on the right) - face right
    if (currentPhase.phase === 2) return 'right' // Running TO Phase 2 (which is on the left) - face right (FLIPPED)
    if (currentPhase.phase === 3) return 'right' // Running TO Phase 3 (which is on the right) - face right
    return 'right'
  }

  // Helper function to format target amounts
  const formatTarget = (amount: number) => {
    if (amount >= 1000000) {
      const millions = amount / 1000000
      if (millions % 1 === 0) {
        return `${millions}M`
      } else {
        return `${millions.toFixed(2).replace(/\.?0+$/, '')}M`
      }
    } else if (amount >= 1000) {
      const thousands = amount / 1000
      if (thousands % 1 === 0) {
        return `${thousands}K`
      } else {
        return `${thousands.toFixed(1).replace(/\.0$/, '')}K`
      }
    } else {
      return `${amount}`
    }
  }

  return (
    <div className="min-h-screen bg-black py-6 sm:py-8 lg:py-12">
      <div className="max-w-7xl mx-auto p-4 md:p-8 lg:p-12">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 lg:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full text-xs sm:text-sm px-3 sm:px-3.5 py-1 sm:py-1.5 bg-[#1A1A1A] text-[#FF9853] ring-1 ring-inset ring-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-[#FF9853]/60 mb-3 sm:mb-4">
            {t.landing?.tokenSalePhases?.badge}
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold font-syne text-white mb-3 sm:mb-4">
            {t.landing?.tokenSalePhases?.title}
          </h1>
          <p className="text-base sm:text-lg lg:text-xl font-syne text-gray-400">
            {t.landing?.tokenSalePhases?.subtitle }
          </p>
        </div>

        {/* Mobile Layout */}
        <div className="block lg:hidden space-y-4 sm:space-y-8">
          <div className="flex justify-center">
            <StartCard 
              totalRaised={totalRaised} 
              totalTarget={totalTarget} 
              currentPhase={currentPhase}
              overallProgress={overallProgress}
              refetch={refetch}
            />
          </div>
          
          {phases?.map((phase: any, index: number) => (
            <div key={phase?.phase || index} className="relative">
              <div className="flex justify-center">
                <PhaseCard phase={phase} />
              </div>
              {index < phases.length - 1 && (
                <div className="flex justify-center my-4 sm:my-6">
                  <div className="w-px h-8 sm:h-12 bg-gradient-to-b from-slate-600 to-slate-400" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop Layout */}
        <div ref={desktopContainerRef} className="relative hidden h-[1200px] sm:h-[1300px] lg:h-[1400px] w-full lg:block">
          {/* Track Lines */}
          <svg 
            className="absolute inset-0 w-full h-full z-10" 
            width={svgDimensions.width} 
            height={svgDimensions.height}
            viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
            preserveAspectRatio="xMidYMid meet"
          >
            <path
              d={trackPath}
              stroke="#64748b"
              strokeWidth="3"
              fill="none"
              strokeDasharray="10,5"
              className="opacity-80"
            />
          </svg>

          {/* Runner */}
          {currentPhase && (
            <CleanRunner 
              position={runnerPos} 
              phase={currentPhase}
              isActive={true}
              direction={getRunnerDirection()}
            />
          )}

          {/* Cards Container */}
          <div className="relative w-full h-full">
            {/* START Card */}
            <div ref={startRef} className="absolute left-16 top-0 z-20">
              <StartCard 
                totalRaised={totalRaised} 
                totalTarget={totalTarget} 
                currentPhase={currentPhase}
                overallProgress={overallProgress}
                refetch={refetch}
              />
            </div>

            {/* Phase 1 */}
            <div ref={phase1Ref} className="absolute right-0 top-[50px] sm:top-[70px] lg:top-[90px] z-20">
              <PhaseCard phase={phases?.[0]} />
            </div>

            {/* Phase 2 */}
            <div ref={phase2Ref} className="absolute left-16 top-[500px] sm:top-[560px] lg:top-[600px] z-20">
              <PhaseCard phase={phases?.[1]} />
            </div>

            {/* Phase 3 */}
            <div ref={phase3Ref} className="absolute right-0 top-[650px] sm:top-[720px] lg:top-[780px] z-20">
              <PhaseCard phase={phases?.[2]} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}