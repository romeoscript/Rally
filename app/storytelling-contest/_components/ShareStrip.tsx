'use client';

import { useI18n } from '@/lib/I18nContext';
import { useState } from 'react';

export default function ShareStrip() {
  const { t, isLoading } = useI18n();
  const [copied, setCopied] = useState(false);
  
  const contestUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'https://www.rallypointtoken.com'}`;
 
    const handleShare = async (platform: 'twitter' | 'telegram' | 'copy') => {
    const share = t?.share || {
      twitterText: 'Check out this storytelling contest!',
      telegramText: 'Enter Rally’s storytelling contest.',
    };
    
    switch (platform) {
      case 'twitter': {
        const twitterText = encodeURIComponent(share.twitterText || 'Check out this storytelling contest!');
        if (typeof window !== 'undefined') {
          window.open(`https://x.com/intent/tweet?text=${twitterText}&url=${encodeURIComponent(contestUrl)}`);
        }
        break;
      }
        
      case 'telegram': {
        // Do NOT append the URL into the text, since Telegram renders ?url= separately.
        const telegramText = encodeURIComponent(share.telegramText || 'Enter Rally’s storytelling contest.');
        if (typeof window !== 'undefined') {
          window.open(`https://t.me/share/url?url=${encodeURIComponent(contestUrl)}&text=${telegramText}`);
        }
        break;
      }
        
      case 'copy': {
        try {
          if (navigator && navigator.clipboard) {
            await navigator.clipboard.writeText(contestUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = contestUrl;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }
        } catch (err) {
          console.error('Failed to copy link:', err);
        }
        break;
      }
    }
  };

  // Handle loading state
  if (isLoading || !t) {
    return (
      <section className="py-12 bg-gradient-to-br from-orange-600/10 via-black to-orange-800/10 text-white relative overflow-hidden" id="share">
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 animate-pulse">
            <div className="h-6 bg-gray-700 rounded w-48 mx-auto mb-2"></div>
            <div className="h-4 bg-gray-800 rounded w-64 mx-auto"></div>
          </div>
          <div className="flex gap-4 justify-center animate-pulse">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-12 bg-gray-700 rounded-full w-32"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const share = t?.share || {
    title: 'Share the Contest',
    subtitle: 'Help spread the word about this amazing opportunity',
    shareTwitter: 'Share on Twitter',
    shareTelegram: 'Share on Telegram',
    copyLink: 'Copy Link',
    linkCopied: 'Copied!'
  };

  return (
    <section className="py-12 bg-gradient-to-br from-orange-600/10 via-black to-orange-800/10 text-white relative overflow-hidden" id="share">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-radial from-orange-500/15 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h3 className="text-lg font-semibold text-white mb-2 font-syne bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
            {share.title}
          </h3>
          <p className="text-gray-400 font-syne">
            {share.subtitle}
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => handleShare('twitter')}
            className="group relative overflow-hidden inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 transition-all duration-300 hover:scale-105 shadow-lg shadow-blue-500/20 font-binance-plex"
          >
            <span className="relative z-10">{share.shareTwitter}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </button>
          
          <button
            onClick={() => handleShare('telegram')}
            className="group relative overflow-hidden inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 hover:scale-105 shadow-lg shadow-cyan-500/20 font-binance-plex"
          >
            <span className="relative z-10">{share.shareTelegram}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </button>
          
          <button
            onClick={() => handleShare('copy')}
            className="group relative overflow-hidden inline-flex items-center justify-center px-6 py-3 border border-white/20 text-base font-medium rounded-full text-white bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105 backdrop-blur-sm font-binance-plex"
          >
            <span className="relative z-10">{copied ? share.linkCopied : share.copyLink}</span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </button>
        </div>
      </div>
    </section>
  );
}
