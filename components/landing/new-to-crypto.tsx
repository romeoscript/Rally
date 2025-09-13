"use client"
import React, { useState, useEffect } from 'react';
import { ChevronRight, Shield, Wallet, CreditCard, Gift, Check, Sparkles } from 'lucide-react';
import { useLanguage } from "@/contexts/language-context";

export function NewToCrypto() {
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredStep, setHoveredStep] = useState(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const newToCrypto = t.landing.newToCrypto;

  const steps = [
    {
      number: "01",
      title: newToCrypto.step1.title,
      description: newToCrypto.step1.description,
      icon: Shield,
    },
    {
      number: "02", 
      title: newToCrypto.step2.title,
      description: newToCrypto.step2.description,
      icon: Wallet,
    },
    {
      number: "03",
      title: newToCrypto.step3.title,
      description: newToCrypto.step3.description,
      icon: CreditCard,
    },
    {
      number: "04",
      title: newToCrypto.step4.title,
      description: newToCrypto.step4.description,
      icon: Gift,
    }
  ];

  const toggleStepComplete = (stepIndex) => {
    const newCompleted = new Set(completedSteps);
    if (newCompleted.has(stepIndex)) {
      newCompleted.delete(stepIndex);
    } else {
      newCompleted.add(stepIndex);
    }
    setCompletedSteps(newCompleted);
    
    // Check if all steps completed
    if (newCompleted.size === 4 && completedSteps.size === 3) {
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 3000);
    }
  };

  return (
    <section 
      className="bg-black text-white py-16 px-4 sm:px-6 lg:px-8"
      aria-label="New to Crypto Guide"
    >
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        {/* Header Section - Centered */}
        <div className="w-full max-w-4xl mx-auto mb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full text-xs sm:text-sm md:text-base font-sans px-3.5 py-1.5 bg-[#1A1A1A] text-[#FA9B51] ring-1 ring-inset ring-[#3a3a3a] focus:outline-none focus:ring-2 focus:ring-[#FA9B51]/60 mb-4">
            {newToCrypto.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-sans mb-4 text-white">
            {newToCrypto.title}
          </h1>
          <p className="text-sm sm:text-base lg:text-lg xl:text-xl font-sans text-gray-400">
            {newToCrypto.subtitle}
          </p>
        </div>

        {/* Progress Bar - Centered */}
        <div className="w-full max-w-4xl mx-auto mb-12">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs sm:text-sm lg:text-base font-sans text-gray-400">
              {newToCrypto.progressLabel}
            </span>
            <span className="text-xs sm:text-sm lg:text-base font-sans text-gray-400">
              {completedSteps.size}/4 {newToCrypto.stepsLabel}
            </span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#FA9B51] to-[#FF9853] transition-all duration-500 ease-out"
              style={{ width: `${(completedSteps.size / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Interactive Instructions */}
        <div className="w-full max-w-4xl mx-auto mb-8 text-center">
          <p className="text-sm sm:text-base font-sans text-gray-400">
            {newToCrypto.instructionText}
          </p>
        </div>

        {/* Steps Section - Centered */}
        <div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = completedSteps.has(index);
            const isHovered = hoveredStep === index;
            
            return (
              <div 
                key={index}
                className={`group relative transition-all duration-300 h-full ${
                  isHovered ? 'scale-[1.02]' : ''
                } ${!isCompleted ? 'animate-pulse-subtle' : ''}`}
                onMouseEnter={() => setHoveredStep(index)}
                onMouseLeave={() => setHoveredStep(null)}
                style={{
                  animation: !isCompleted ? 'pulse-subtle 3s ease-in-out infinite' : 'none'
                }}
              >
                <div 
                  className={`relative h-full p-6 sm:p-8 rounded-2xl border transition-all duration-300 backdrop-blur-md overflow-hidden cursor-pointer flex flex-col ${
                    isCompleted 
                      ? 'bg-gradient-to-br from-[#FA9B51]/10 to-[#FF9853]/5 border-[#FA9B51]/50 shadow-lg shadow-[#FA9B51]/20' 
                      : 'bg-gradient-to-br from-neutral-900/90 to-black/95 border-neutral-700/50 hover:border-[#FA9B51]/40 hover:bg-gradient-to-br hover:from-neutral-800/90 hover:to-black/95'
                  }`}
                  onClick={() => toggleStepComplete(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && toggleStepComplete(index)}
                  aria-label={`Step ${step.number}: ${step.title}`}
                >
                  {/* Hover interaction hint - Inside the card, top right */}
                  {isHovered && !isCompleted && (
                    <div className="absolute top-3 right-3 bg-[#FA9B51] text-white text-xs font-sans px-3 py-1.5 rounded-full border border-[#FA9B51] z-20 whitespace-nowrap shadow-lg">
                      {newToCrypto.markComplete}
                    </div>
                  )}
                  
                  {/* Content */}
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Step header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className={`text-3xl sm:text-4xl md:text-5xl font-bold font-sans transition-colors duration-300 ${
                          isCompleted ? 'text-[#FA9B51]' : 'text-white group-hover:text-[#FA9B51]'
                        }`}>
                          {step.number}
                        </div>
                        <div className={`p-3 rounded-xl transition-all duration-300 ${
                          isCompleted 
                            ? 'bg-[#FA9B51]/20 text-[#FA9B51] scale-110' 
                            : 'bg-neutral-800/50 text-gray-300 group-hover:bg-[#FA9B51]/20 group-hover:text-[#FA9B51]'
                        }`}>
                          {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                        </div>
                      </div>
                      
                      {/* Completion checkbox */}
                      <div className={`w-6 h-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center flex-shrink-0 ${
                        isCompleted 
                          ? 'bg-[#FA9B51] border-[#FA9B51] scale-110' 
                          : 'border-gray-600 group-hover:border-[#FA9B51] group-hover:scale-105'
                      }`}>
                        {isCompleted && <Check className="w-3 h-3 text-white" />}
                      </div>
                    </div>

                    {/* Step content */}
                    <div className="flex-grow">
                      <h3 className={`text-lg sm:text-xl lg:text-2xl font-semibold font-sans mb-3 transition-colors duration-300 ${
                        isCompleted ? 'text-white' : 'text-white group-hover:text-white'
                      }`}>
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base lg:text-lg font-sans text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                        {step.description}
                      </p>
                    </div>

                    {/* Completion indicator */}
                    {isCompleted && (
                      <div className="mt-4 flex items-center gap-2 text-[#FA9B51]">
                        <Check className="w-4 h-4" />
                        <span className="text-xs sm:text-sm font-sans">{newToCrypto.completedLabel}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Completion Celebration */}
        {completedSteps.size === 4 && (
          <div className={`w-full max-w-4xl mx-auto mb-8 text-center transform transition-all duration-500 ${
            showCelebration ? 'scale-105' : 'scale-100'
          }`}>
            <div className="bg-gradient-to-r from-[#FA9B51]/10 to-[#FF9853]/10 border border-[#FA9B51]/30 rounded-2xl p-6 mb-6">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-[#FA9B51]" />
                <span className="text-lg sm:text-xl font-bold font-sans text-white">{newToCrypto.completionTitle}</span>
                <Sparkles className="w-5 h-5 text-[#FA9B51]" />
              </div>
              <p className="text-sm sm:text-base font-sans text-gray-400">
                {newToCrypto.completionMessage}
              </p>
            </div>
          </div>
        )}

        {/* Call to Action - Updated with Buy RPT Button styling */}
        <div className="text-center w-full max-w-4xl mx-auto mb-8">
          <button 
            className={`group relative overflow-hidden px-8 sm:px-10 lg:px-12 py-4 rounded-full bg-gradient-to-r from-[#ff6b35] via-[#f8a065] to-[#ff8c42] text-white font-bold shadow-xl shadow-orange-500/40 transition-all duration-300 hover:scale-105 hover:shadow-orange-500/60 font-binance-plex text-sm sm:text-base lg:text-lg ${
              completedSteps.size === 4 ? 'scale-105' : ''
            }`}
            onClick={() => (window.location.href = "/auth/sign-up")}
            aria-label="Get started with your crypto journey"
          >
            <span className="relative z-10 flex items-center gap-2">
              {completedSteps.size === 4 ? (
                <>
                  <Check className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  {newToCrypto.getStartedNow}
                </>
              ) : (
                <>
                  {newToCrypto.getStarted}
                  <div className="w-4 h-4 border-r-2 border-t-2 border-white transform rotate-45 group-hover:translate-x-1 transition-transform duration-200" />
                </>
              )}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#ff5722] to-[#ff7043] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </button>
        </div>

        {/* Trust indicators - Centered and closer to button - Made brighter */}
        <div className="flex justify-center w-full">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-gray-300">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span className="text-xs sm:text-sm lg:text-base font-sans">
                {newToCrypto.trustIndicators?.secure}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              <span className="text-xs sm:text-sm lg:text-base font-sans">
                {newToCrypto.trustIndicators?.simple}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4" />
              <span className="text-xs sm:text-sm lg:text-base font-sans">
                {newToCrypto.trustIndicators?.beginnerFriendly}
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}

export default NewToCrypto;
