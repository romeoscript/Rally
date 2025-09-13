'use client';

import { useI18n } from '@/lib/I18nContext';

export default function FooterCta() {
  const { t, language, isLoading } = useI18n(); 

  const handleCtaClick = () => {
    console.log('Footer CTA clicked');
    if (typeof window !== 'undefined') {
      window.location.href = '/auth/sign-in';
    }
  };

  // Handle loading state
  if (isLoading || !t) {
    return (
      <section className="py-16 bg-gradient-to-br from-black via-neutral-900 to-black text-white relative overflow-hidden">
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-64 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-800 rounded w-48 mx-auto mb-8"></div>
            <div className="h-12 bg-orange-600 rounded-full w-32 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }
  
  // Get localized content based on current language
  const getLocalizedContent = () => {
    if (language === 'fr') {
      return {
        title: "Prêt à partager votre histoire ?",
        subtitle: "Rejoignez notre communauté et faites entendre votre voix.",
        ctaLabel: "Se connecter"
      };
    }
    
    // Default English content
    return {
      title: "Ready to share your story?",
      subtitle: "Join our community and let your voice be heard.",
      ctaLabel: "Sign In"
    };
  };

  const content = getLocalizedContent();
  
  const cta = {
    label: t?.ctaSignIn || content.ctaLabel,
    href: '/auth/sign-in',
  };

  return (
    <section className="py-16 bg-gradient-to-br from-black via-neutral-900 to-black text-white relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-radial from-orange-500/20 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-2xl font-bold text-white mb-4 font-syne bg-gradient-to-r from-white via-blue-200 to-orange-200 bg-clip-text text-transparent">
          {content.title}
        </h3>
        <p className="text-gray-400 mb-8 font-syne">
          {content.subtitle}
        </p>
        
        <button
          onClick={handleCtaClick}
          className="group relative overflow-hidden inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-orange-600 via-orange-400 to-orange-800 rounded-full hover:scale-105 transition-all duration-300 shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 font-binance-plex"
        >
          <span className="relative z-10 flex items-center gap-2">
            {cta.label}
            <div className="w-4 h-4 border-r-2 border-t-2 border-white transform rotate-45 group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-orange-700 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
        </button>
      </div>
    </section>
  );
}
