"use client";

import { useI18n } from '@/lib/I18nContext';

export default function Prizes() {
  const { t, isLoading } = useI18n();

  // Handle loading state
  if (isLoading || !t) {
    return (
      <section className="py-16 sm:py-24 bg-gradient-to-br from-neutral-900 via-black to-neutral-900 text-white relative overflow-hidden" id="prizes">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-pulse">
            <div className="h-10 bg-gray-700 rounded w-48 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6 animate-pulse">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-neutral-900 rounded-xl p-6 h-20"></div>
              ))}
            </div>
            <div className="animate-pulse">
              <div className="bg-neutral-900 rounded-xl p-8 h-64"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const prizes = t?.prizes || { 
    title: 'Prizes', 
    tiers: [], 
    criteriaTitle: 'Judging Criteria', 
    criteria: [] 
  };

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-neutral-900 via-black to-neutral-900 text-white relative overflow-hidden" id="prizes">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-yellow-500/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-syne bg-gradient-to-r from-white via-blue-200 to-orange-200 bg-clip-text text-transparent">
            {prizes.title || 'Prizes'}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Prizes */}
          <div className="space-y-6">
            {(prizes.tiers || []).map((tier, index) => (
              <div key={index} className="group relative">
                <div className="bg-gradient-to-br from-neutral-900/90 to-black/95 rounded-xl p-6 shadow-lg flex items-center border border-orange-500/30 group-hover:border-orange-500/50 transition-all duration-300 backdrop-blur-sm group-hover:shadow-xl group-hover:shadow-orange-500/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className={`relative z-10 flex-shrink-0 h-16 w-16 rounded-full flex items-center justify-center border-2 ${
                    index === 0 ? 'bg-gradient-to-br from-yellow-400/20 to-amber-500/20 border-yellow-400/50' : 
                    index === 1 ? 'bg-gradient-to-br from-gray-400/20 to-slate-500/20 border-gray-400/50' : 
                    'bg-gradient-to-br from-orange-400/20 to-red-500/20 border-orange-400/50'
                  }`}>
                    <div className={`text-3xl ${
                      index === 0 ? 'text-yellow-400' : index === 1 ? 'text-gray-400' : 'text-orange-400'
                    }`}>🏆</div>
                  </div>
                  
                  <div className="ml-6 relative z-10">
                    <h3 className="text-lg font-semibold text-white group-hover:text-yellow-100 transition-colors font-syne">{tier.name || ''}</h3>
                    <p className="text-orange-400 font-medium group-hover:text-orange-300 transition-colors font-binance-plex text-lg">{tier.value || ''}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Judging Criteria */}
          <div className="group relative">
            <div className="bg-gradient-to-br from-neutral-900/90 to-black/95 rounded-xl p-8 shadow-lg border border-orange-500/30 group-hover:border-orange-500/50 transition-all duration-300 backdrop-blur-sm group-hover:shadow-xl group-hover:shadow-orange-500/10 h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <h3 className="relative z-10 text-xl font-semibold text-white group-hover:text-yellow-100 transition-colors mb-6 font-syne">
                {prizes.criteriaTitle || 'Judging Criteria'}
              </h3>
              
              <div className="relative z-10 space-y-4">
                {(prizes.criteria || []).map((criterion, index) => (
                  <div key={index} className="flex items-center group/item">
                    <div className="flex-shrink-0 h-3 w-3 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 shadow-lg shadow-orange-500/30"></div>
                    <p className="ml-4 text-gray-300 group-hover/item:text-white transition-colors font-syne">{criterion || ''}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
