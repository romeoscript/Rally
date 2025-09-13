"use client"
import React from 'react';
import { Share2 } from 'lucide-react';
import { useLanguage } from "@/contexts/language-context";

export default function Referral() {
  const { t } = useLanguage();
  const referral = t.landing.referral;

  const handleClaimLink = () => {
    window.location.href = "/auth/sign-up";
  };

  return (
    <section className="bg-black relative overflow-hidden py-8 px-4 sm:px-6 lg:px-8">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-900/10 via-transparent to-amber-900/10"></div>
      
      {/* Animated background particles */}
      <div className="absolute top-20 left-[15%] w-0.5 h-0.5 bg-gradient-to-r from-[#f8a065] to-[#ff6b35] rounded-full animate-pulse"></div>
      <div className="absolute top-60 left-[80%] w-0.5 h-0.5 bg-gradient-to-r from-[#ff6b35] to-[#f8a065] rounded-full animate-pulse" style={{animationDelay: '3s'}}></div>
      <div className="absolute top-40 left-[30%] w-0.5 h-0.5 bg-gradient-to-r from-[#f8a065] to-[#ff6b35] rounded-full animate-pulse" style={{animationDelay: '6s'}}></div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        {/* Header section */}
        <div className="w-full max-w-4xl mx-auto mb-8 text-center">
          <div className="px-4 py-2 rounded-full bg-gradient-to-r from-[#ff6b35]/20 via-[#f8a065]/20 to-[#ff8c42]/20 border border-[#f8a065]/40 text-sm text-[#f8a065] backdrop-blur-sm flex items-center justify-center gap-2 font-syne shadow-lg shadow-orange-500/20 mb-4 w-fit mx-auto">
            {referral.badge}
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-syne mb-4 text-white leading-tight px-4">
            {referral.title}
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl font-syne text-gray-400 px-4">
            {referral.earlyReferrersDescription}
          </p>
        </div>

        {/* Main content grid */}
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-8">
          {/* Referral link card */}
          <div className="group relative bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] rounded-2xl p-6 sm:p-8 border border-gray-800/50 hover:border-[#f8a065]/50 transition-all duration-500 hover:transform hover:scale-[1.02] hover:shadow-xl hover:shadow-[#f8a065]/10">
            {/* Hover glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#f8a065]/5 to-[#f8a065]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold font-syne text-white mb-3">
                  Your Referral Gateway
                </h3>
                <p className="text-gray-400 text-sm sm:text-base font-syne">
                  Share this link and earn RPT for every successful purchase
                </p>
              </div>

              {/* Referral link input and button */}
              <div className="bg-black/40 border border-white/10 rounded-xl p-6 mb-6">
                <div className="font-mono text-xs sm:text-sm text-[#f8a065] break-all mb-4 p-3 bg-[#f8a065]/10 border border-[#f8a065]/20 rounded-lg overflow-hidden">
                  https://rallypointtoken.com/ref/YOUR_UNIQUE_CODE
                </div>
                <button 
                  className="group relative overflow-hidden w-full px-8 py-4 rounded-full bg-gradient-to-r from-[#ff6b35] via-[#f8a065] to-[#ff8c42] text-white font-bold shadow-2xl shadow-orange-500/40 transition-all duration-300 hover:scale-105 hover:shadow-orange-500/60 font-binance-plex text-sm sm:text-base lg:text-lg"
                  onClick={handleClaimLink}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <Share2 className="w-4 h-4" />
                    {referral.claimLink}
                  </span>
                  {/* Button hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#ff5722] to-[#ff7043] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
                </button>
              </div>

              {/* Max reward display */}
              <div className="bg-gradient-to-r from-[#f8a065]/10 to-[#ff6b35]/5 border border-[#f8a065]/20 rounded-xl p-5 text-center">
                <div className="text-2xl font-bold text-[#f8a065] mb-2 font-syne">35,000</div>
                <div className="text-sm text-gray-400 font-syne">{referral.maxTier} Reward</div>
              </div>
            </div>
          </div>

          {/* Reward tiers grid */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-8 font-syne">
              {referral.rewardTiers}
            </h2>
            
            {/* 2x3 grid for 6 tiers */}
            <div className="grid grid-cols-2 gap-4">
              {referral.tiers.map((tier, index) => (
                <div 
                  key={index}
                  className={`group relative bg-gradient-to-br from-[#0A0A0A] to-[#1A1A1A] rounded-xl p-4 sm:p-6 border transition-all duration-500 hover:transform hover:scale-[1.02] hover:shadow-xl hover:shadow-[#f8a065]/10 ${
                    tier.tier === "Max Tier" || tier.tier === referral.maxTier
                      ? "border-[#f8a065]/40 bg-gradient-to-br from-[#f8a065]/15 to-[#ff6b35]/10" 
                      : "border-gray-800/50 hover:border-[#f8a065]/30"
                  }`}
                >
                  {/* Tier card hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#f8a065]/5 to-[#f8a065]/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className="text-lg sm:text-xl font-bold text-[#f8a065] mb-3 font-syne">
                      {tier.referrals}
                    </div>
                    <div className="text-base sm:text-lg font-semibold text-white mb-2 flex items-center justify-center gap-2 font-syne">
                      {tier.reward}
                    </div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider font-syne">
                      {tier.tier}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to action section */}
        <div className="text-center w-full max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-[#f8a065]/10 to-[#ff6b35]/5 border border-[#f8a065]/20 rounded-2xl p-6 sm:p-8 mb-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-radial-gradient opacity-50"></div>
            <div className="relative z-10">
              {/* Stats display */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-center max-w-4xl mx-auto">
                <div className="space-y-3">
                  <div className="text-xl sm:text-2xl font-bold text-white font-syne">{referral.maxRPT}</div>
                  <div className="text-sm text-gray-400 font-syne leading-relaxed px-2">{referral.maxRptReward}</div>
                </div>
                <div className="space-y-3">
                  <div className="text-xl sm:text-2xl font-bold text-white font-syne">{referral.minimumamount}</div>
                  <div className="text-sm text-gray-400 font-syne leading-relaxed px-2">{referral.minPurchase}</div>
                </div>
              </div>
            </div>
          </div>
          <p className="text-gray-400 text-sm font-syne">
            {referral.networkAsset}
          </p>
        </div>
      </div>
    </section>
  );
}

export { Referral as Referral };
