'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useI18n } from '@/lib/I18nContext';
import { LanguageSelector } from '@/components/common/language-selector';

// Analytics function placeholder
const trackEvent = (event: string, properties?: Record<string, any>) => {
  // Add your analytics tracking here
  console.log('Event:', event, properties);
};

export default function Hero() {
  const { t, isLoading } = useI18n();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCtaClick = (type: 'signin' | 'rules') => {
    if (type === 'signin') {
      trackEvent('cta_click', { button: 'sign_in', location: 'hero' });
      window.location.href = '/auth/sign-in';
    } else if (type === 'rules') {
      trackEvent('cta_click', { button: 'rules', location: 'hero' });
      // Smooth scroll to rules section
      document.getElementById('rules')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!mounted || isLoading) {
    return (
      <section className="min-h-screen bg-black text-white overflow-hidden relative flex flex-col">
        {/* Header Skeleton */}
        <header className="relative z-50 p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gray-800 rounded-full animate-pulse"></div>
            <div className="w-32 h-8 bg-gray-800 rounded animate-pulse"></div>
          </div>
          <div className="w-20 h-10 bg-gray-800 rounded animate-pulse"></div>
        </header>

        {/* Content Skeleton */}
        <div className="relative z-10 py-8 sm:py-12 flex-1 flex items-center">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16 items-center">
              <div className="text-center lg:text-left space-y-4">
                <div className="animate-pulse space-y-4">
                  <div className="h-6 bg-orange-600 rounded-full w-32"></div>
                  <div className="h-16 bg-gray-800 rounded w-full"></div>
                  <div className="h-12 bg-gray-800 rounded-full w-32"></div>
                  <div className="h-12 bg-orange-600 rounded-full w-24"></div>
                </div>
              </div>
              <div className="animate-pulse flex justify-center">
                <div className="w-80 h-80 bg-gray-800 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const hero = t?.hero || {
    title: 'Contest',
    badge: 'Contest',
    subtitle1: 'Share your story',
    subtitle2: 'Win prizes',
    subtitle3: 'Join community',
    ctaSignIn: 'Sign In',
    ctaRules: 'Rules',
    imageAlt: 'Contest',
    statusTimeLeft: 'Days Left',
    highlights: { cashPrizes: '$1000', wordCount: '500-2000 words', worldwide: 'Worldwide' },
    socialProof: { participants: '100+ participants', followTwitter: 'Follow @rallybt', joinTelegram: 'Join Telegram' }
  };

  const timeline = t?.timeline || { rows: [] };

  const primaryCta = {
    label: hero.ctaSignIn,
    href: '/auth/sign-in',
    type: 'signin' as const,
  };

  return (
    <section className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Global Header */}
      <header className="relative z-50 p-4 flex justify-between items-center">
        <Link 
          href="/" 
          className="flex items-center gap-2 hover:opacity-80 transition-opacity duration-200 cursor-pointer"
          aria-label="Return to RallyPoint home page"
        >
          <Image
            src="/rt-logo.svg"
            alt="RallyPoint Logo"
            width={36}
            height={36}
            className="relative z-10"
            priority
            unoptimized
            style={{ width: '36px', height: '36px' }}
          />
          <div className="text-white font-bold text-2xl">RallyPoint</div>
        </Link>
        <LanguageSelector />
      </header>

      {/* Simple background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative z-10 py-8 sm:py-12 flex-1 flex items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center rounded-full bg-orange-500/20 border border-orange-400/40 px-4 py-2 text-sm font-medium text-orange-300 mb-6 backdrop-blur-sm">
                {hero.badge}
              </div>
              
              {/* Main heading */}
              <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl font-syne bg-gradient-to-r from-white via-orange-100 to-orange-300 bg-clip-text text-transparent leading-[1.1] mb-8">
                {hero.title}
              </h1>
              
              {/* Sleeker Three-Part Subtitle */}
              <div className="space-y-3 mb-10 max-w-3xl">
                <p className="text-xl sm:text-2xl font-light text-white/90 font-syne leading-relaxed">
                  {hero.subtitle1}
                </p>
                <p className="text-lg sm:text-xl font-light text-white/70 font-syne leading-relaxed">
                  {hero.subtitle2}
                </p>
                <p className="text-lg sm:text-xl font-medium text-orange-300 font-syne leading-relaxed bg-gradient-to-r from-orange-300 to-orange-200 bg-clip-text text-transparent">
                  {hero.subtitle3}
                </p>
              </div>

              {/* Additional content to make hero less sparse */}
              <div className="mb-8 space-y-4">
                <div className="flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>
                      {timeline?.rows?.[0]?.label ?? 'Opens'}{' '}
                      {timeline?.rows?.[0]?.dateIso
                        ? new Date(timeline.rows[0].dateIso).toLocaleDateString('en-US',{month:'long',day:'numeric'})
                        : ''}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <span>
                      {timeline?.rows?.[1]?.dateIso
                        ? Math.max(0, Math.ceil((new Date(timeline.rows[1].dateIso).getTime() - new Date().getTime()) / (1000*60*60*24)))
                        : 0} {hero.statusTimeLeft || 'Days Left'}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center justify-center lg:justify-start gap-6 text-xs text-gray-500">
                  <span>💰 {hero.highlights?.cashPrizes || '$1000'}</span>
                  <span>📝 {hero.highlights?.wordCount || '500-2000 words'}</span>
                  <span>🗣️ {hero.highlights?.worldwide || 'Worldwide'}</span>
                </div>
              </div>
              
              {/* CTA Buttons with reduced spacing */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <button
                  onClick={() => handleCtaClick(primaryCta.type)}
                  className="group relative overflow-hidden rounded-full bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 text-white font-bold px-8 py-4 shadow-xl shadow-orange-500/30 transition-all duration-300 hover:scale-105 hover:shadow-orange-500/50 font-binance-plex text-lg"
                >
                  <span className="relative z-10">{primaryCta.label}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-700 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
                </button>
                
                <button
                  onClick={() => handleCtaClick('rules')}
                  className="group relative overflow-hidden text-white hover:bg-white/10 px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 border border-white/20 backdrop-blur-sm font-binance-plex text-lg"
                >
                  <span className="relative z-10">{hero.ctaRules}</span>
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
                </button>
              </div>

              {/* Social proof */}
              <div className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-xs text-gray-500">
                <span>{hero.socialProof?.participants || '100+ participants'}</span>
                <span>•</span>
                <span>{hero.socialProof?.followTwitter || 'Follow @rallybt'}</span>
                <span>•</span>
                <span>{hero.socialProof?.joinTelegram || 'Join Telegram'}</span>
              </div>
            </div>
            
            <div className="relative flex items-center justify-center">
              {/* Simple glowing effects */}
              <div className="absolute inset-0 rounded-full bg-orange-500/20 blur-3xl"></div>
              
              {/* Spinning border */}
              <div
                className="absolute inset-0 rounded-full border-[3px] border-transparent animate-spin-slow"
                style={{
                  backgroundImage: "conic-gradient(from 0deg at 50% 50%, #FFD700 0%, #FFA500 20%, transparent 50%, #FFA500 80%, #FFD700 100%)",
                  mask: "radial-gradient(circle at center, transparent 80%, black 80%)",
                  WebkitMask: "radial-gradient(circle at center, transparent 80%, black 80%)",
                }}
              />
              
              {/* Fixed image path - corrected location */}
              <Image
                src="/images/contest/heropic.PNG"
                alt={hero.imageAlt || 'Contest'}
                width={500}
                height={500}
                className="relative rounded-full shadow-2xl shadow-orange-500/20"
                priority
                onError={(e) => {
                  console.error('Image failed to load:', e);
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
