"use client";

import { useI18n } from '@/lib/I18nContext';

export default function Rules() {
  const { t, isLoading } = useI18n();

  // Handle loading state
  if (isLoading || !t) {
    return (
      <section className="py-12 sm:py-16 bg-black text-white relative" id="rules">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-pulse">
            <div className="h-10 bg-gray-700 rounded w-48 mx-auto"></div>
          </div>
          <div className="bg-neutral-900 rounded-2xl p-8 animate-pulse">
            <div className="space-y-6">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="flex items-start">
                  <div className="h-3 w-3 bg-orange-500 rounded-full mt-2 mr-4"></div>
                  <div className="h-4 bg-gray-700 rounded flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const rules = t?.rules || { 
    title: 'Contest Rules', 
    bullets: [], 
    ageGeo: '' 
  };
  
  return (
    <section className="py-12 sm:py-16 bg-black text-white relative" id="rules">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-syne bg-gradient-to-r from-white via-blue-200 to-orange-200 bg-clip-text text-transparent">
            {rules.title || 'Contest Rules'}
          </h2>
        </div>
        
        <div className="bg-neutral-900/90 rounded-2xl p-8 shadow-2xl border border-orange-500/30">
          <div className="space-y-6 mb-8">
            {(rules.bullets || []).map((bullet, index) => (
              <div key={index} className="flex items-start group">
                <div className="flex-shrink-0 mt-2">
                  <div className="h-3 w-3 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500"></div>
                </div>
                <p className="ml-4 text-gray-300 group-hover:text-white transition-colors font-syne leading-relaxed">{bullet || ''}</p>
              </div>
            ))}
          </div>
          
          {rules.ageGeo && (
            <div className="border-t border-orange-500/20 pt-6">
              <p className="text-sm text-gray-400 italic font-syne">
                {rules.ageGeo}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
