'use client';

import { useI18n } from '@/lib/I18nContext';

export default function Timeline() {
  const { t, isLoading } = useI18n();

  const formatDate = (dateIso: string) => {
    try {
      const date = new Date(dateIso);
      const now = new Date();
      const diffTime = date.getTime() - now.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      const formatted = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      
      if (diffDays > 0) {
        return `${formatted} (in ${diffDays} days)`;
      } else if (diffDays === 0) {
        return `${formatted} (today)`;
      } else {
        return formatted;
      }
    } catch (error) {
      // Return the original string if date parsing fails
      return dateIso;
    }
  };

  // Handle loading state
  if (isLoading || !t) {
    return (
      <section className="py-16 sm:py-24 bg-black text-white relative overflow-hidden" id="timeline">
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-pulse">
            <div className="h-10 bg-gray-700 rounded w-48 mx-auto"></div>
          </div>
          <div className="space-y-6 animate-pulse">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-neutral-900 rounded-xl p-6 h-16"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const timeline = t?.timeline || { title: 'Timeline', rows: [] };

  return (
    <section className="py-16 sm:py-24 bg-black text-white relative overflow-hidden" id="timeline">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-gradient-radial from-blue-500/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-syne bg-gradient-to-r from-white via-blue-200 to-orange-200 bg-clip-text text-transparent">
            {timeline.title || 'Timeline'}
          </h2>
        </div>
        
        <div className="space-y-6">
          {(timeline.rows || []).map((row, index) => (
            <div key={index} className="group relative">
              <div className="bg-gradient-to-br from-neutral-900/90 to-black/95 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between border border-orange-500/30 group-hover:border-orange-500/50 transition-all duration-300 backdrop-blur-sm shadow-lg group-hover:shadow-xl group-hover:shadow-orange-500/10">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-amber-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="mb-2 sm:mb-0 relative z-10">
                  <h3 className="text-lg font-semibold text-white group-hover:text-yellow-100 transition-colors font-syne">{row.label || ''}</h3>
                </div>
                <div className="text-orange-400 font-medium group-hover:text-orange-300 transition-colors font-binance-plex relative z-10">
                  {formatDate(row.dateIso || '')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}