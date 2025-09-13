'use client';

import { useEffect } from 'react';

export default function AnalyticsTracker() {
  useEffect(() => {
    // Track page view on mount
    const trackPageView = () => {
      // Track contest page view
      if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'page_view', {
          page_title: 'Storytelling Contest',
          page_location: window.location.href,
          event_category: 'contest',
          event_label: 'public_view'
        });
      }
      
      // Track with custom analytics if available
      if (typeof window !== 'undefined' && (window as any).analytics) {
        (window as any).analytics.track('contest_public_view', {
          timestamp: new Date().toISOString(),
          page: 'storytelling-contest',
          user_agent: navigator.userAgent,
          referrer: document.referrer
        });
      }
      
      // Console log for development
      console.log('Contest page view tracked');
    };

    trackPageView();
  }, []);

  return null;
} 
