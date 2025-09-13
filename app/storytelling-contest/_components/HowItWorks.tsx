'use client';

import React from 'react';
import { useI18n } from '@/lib/I18nContext';
import { Twitter, Send } from 'lucide-react';

export default function HowItWorks() {
  const { t, isLoading } = useI18n();

  const handleNavigation = (url: string) => {
    if (typeof window !== 'undefined') {
      window.location.href = url;
    }
  };

  // skeleton while loading
  if (isLoading || !t) {
    return (
      <section className="py-12 sm:py-16 bg-black text-white relative overflow-hidden" id="how-it-works">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-pulse">
            <div className="h-6 bg-orange-600 rounded-full w-32 mx-auto mb-6"></div>
            <div className="h-12 bg-gray-700 rounded w-64 mx-auto mb-6"></div>
            <div className="h-6 bg-gray-800 rounded w-96 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 animate-pulse">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-neutral-900 rounded-2xl p-8 pt-12 min-h-[280px]">
                <div className="w-12 h-12 bg-orange-500 rounded-full mx-auto mb-6"></div>
                <div className="h-6 bg-gray-700 rounded mb-4"></div>
                <div className="h-4 bg-gray-800 rounded mb-2"></div>
                <div className="h-4 bg-gray-800 rounded w-3/4"></div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16 animate-pulse">
            <div className="h-6 bg-orange-600 rounded-full w-48 mx-auto mb-8"></div>
            <div className="h-12 bg-orange-600 rounded-full w-40 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  // safe accessors with fallbacks
  const how = t?.how || {
    title: 'How it works',
    subtitle: 'Simple process',
    steps: [],
    links: { twitterUrl: '', telegramUrl: '', announcementUrl: '' },
  };

  const followText = t?.hero?.socialProof?.followTwitter || 'Follow @rallybt';
  const joinText = t?.hero?.socialProof?.joinTelegram || 'Join Telegram';
  const retweetText = how?.steps?.[2]?.title || 'Retweet announcement';

  const ctaLead = t?.hero?.ctaLead || 'Ready to start? It only takes 5 minutes!';
  const ctaPrimary = t?.hero?.ctaPrimary || 'Get Started Now';

  return (
    <section className="py-12 sm:py-16 bg-black text-white relative overflow-hidden" id="how-it-works">
      {/* background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center rounded-full bg-orange-500/20 border border-orange-400/40 px-4 py-2 text-sm font-medium text-orange-300 mb-6 backdrop-blur-sm">
            {/* use the localized subtitle as the chip label */}
            {how.subtitle || 'Simple process'}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight font-syne bg-gradient-to-r from-white via-blue-200 to-orange-200 bg-clip-text text-transparent mb-6">
            {how.title || 'How it works'}
          </h2>
          <p className="text-xl text-gray-400 font-syne max-w-2xl mx-auto">
            {how.subtitle || 'Join the contest in 4 easy steps and share your story.'}
          </p>
        </div>

        {/* desktop steps */}
        <div className="hidden lg:block relative">
          <div className="absolute top-20 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-orange-400/50 to-transparent"></div>

          <div className="grid grid-cols-4 gap-8">
            {(how.steps || []).map((step: any, index: number) => (
              <div key={index} className="group relative">
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-lg opacity-60"></div>
                    <div className="relative w-12 h-12 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-2xl border-2 border-white/20">
                      <span className="text-black font-bold text-lg">{index + 1}</span>
                    </div>
                  </div>
                </div>

                <div className="relative bg-neutral-900/90 backdrop-blur-xl rounded-2xl border border-orange-500/30 group-hover:border-orange-500/60 transition-all duration-500 p-8 pt-12 shadow-2xl group-hover:scale-105 group-hover:translate-y-[-8px] min-h-[280px] flex flex-col">
                  <div className="absolute inset-0 bg-orange-500/5 group-hover:bg-orange-500/10 rounded-2xl transition-all duration-700"></div>

                  <div className="relative z-10 text-center flex-grow flex flex-col">
                    <div className="flex justify-center mb-6">
                      <div className="relative w-16 h-16 bg-orange-500/10 border border-yellow-400/30 group-hover:border-yellow-400/60 rounded-2xl flex items-center justify-center backdrop-blur-sm transition-all duration-500 group-hover:scale-110">
                        {index === 0 && <span className="text-3xl">👤</span>}
                        {index === 1 && <span className="text-3xl">🔗</span>}
                        {index === 2 && <span className="text-3xl">🔄</span>}
                        {index === 3 && <span className="text-3xl">📝</span>}
                      </div>
                    </div>

                    <div className="flex-grow flex flex-col justify-center">
                      <h3 className="text-xl font-bold text-white mb-4 group-hover:text-yellow-100 transition-colors font-syne">
                        {step?.title || ''}
                      </h3>

                      <p className="text-gray-400 group-hover:text-neutral-300 transition-colors font-syne leading-relaxed mb-6 flex-grow">
                        {step?.desc || ''}
                      </p>

                      {index === 1 && how.links && (
                        <div className="flex flex-col gap-2 mt-auto">
                          <a
                            href={how.links.twitterUrl || '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-orange-300 hover:text-orange-200 transition-colors font-syne bg-orange-500/10 hover:bg-orange-500/20 rounded-lg py-2 px-3 border border-orange-400/20 flex items-center justify-center gap-2"
                          >
                            <Twitter size={14} />
                            {followText}
                          </a>
                          <a
                            href={how.links.telegramUrl || '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-orange-300 hover:text-orange-200 transition-colors font-syne bg-orange-500/10 hover:bg-orange-500/20 rounded-lg py-2 px-3 border border-orange-400/20 flex items-center justify-center gap-2"
                          >
                            <Send size={14} />
                            {joinText}
                          </a>
                        </div>
                      )}

                      {index === 2 && how.links && (
                        <a
                          href={how.links.announcementUrl || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-orange-300 hover:text-orange-200 transition-colors font-syne bg-orange-500/10 hover:bg-orange-500/20 rounded-lg py-2 px-3 border border-orange-400/20 mt-auto"
                        >
                          🔄 {retweetText}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {index < (how.steps?.length || 0) - 1 && (
                  <div className="absolute top-16 left-full transform -translate-y-1/2 z-30 hidden lg:block">
                    <div className="flex items-center">
                      <div className="w-8 h-0.5 bg-gradient-to-r from-orange-400 to-yellow-400"></div>
                      <div className="w-0 h-0 border-l-8 border-l-orange-400 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* mobile steps */}
        <div className="lg:hidden space-y-8">
          {(how.steps || []).map((step: any, index: number) => (
            <div key={index} className="group relative flex items-start">
              <div className="relative flex-shrink-0 mr-6">
                <div className="relative w-16 h-16 bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-xl border-2 border-white/20">
                  <span className="text-black font-bold text-xl">{index + 1}</span>
                </div>
              </div>

              <div className="flex-1 bg-neutral-900/90 rounded-xl border border-orange-500/30 group-hover:border-orange-500/60 transition-all duration-500 p-6 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-yellow-100 transition-colors font-syne">
                  {step?.title || ''}
                </h3>

                <p className="text-gray-400 group-hover:text-neutral-300 transition-colors font-syne leading-relaxed mb-4">
                  {step?.desc || ''}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center rounded-full bg-orange-500/20 border border-orange-400/40 px-6 py-3 text-sm font-medium text-orange-300 mb-8 backdrop-blur-sm">
            <span className="mr-2">⚡</span>
            {ctaLead}
          </div>

          <button
            onClick={() => handleNavigation('/auth/sign-up')}
            className="group relative overflow-hidden bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-500 text-white font-bold px-10 py-4 rounded-full shadow-xl shadow-orange-500/40 hover:shadow-orange-500/60 transition-all duration-300 hover:scale-105 text-lg"
          >
            <span className="relative z-10 flex items-center gap-3">
              {ctaPrimary}
              <div className="w-5 h-5 border-r-2 border-t-2 border-white transform rotate-45 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-700 to-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </button>
        </div>
      </div>
    </section>
  );
}
