'use client';

import React from 'react';
import { useI18n } from '@/lib/I18nContext';

export default function Faq() {
  const { t, isLoading } = useI18n();
  
  // Handle loading state
  if (isLoading || !t) {
    return (
      <section className="py-16 sm:py-24 bg-black text-white relative overflow-hidden" id="faq">
        <div className="container relative mx-auto px-4">
          <div className="text-center mb-12">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-700 rounded w-64 mx-auto mb-4"></div>
            </div>
          </div>
          <div className="mx-auto max-w-3xl">
            <div className="animate-pulse space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-16 bg-gray-800 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Safely access nested properties with fallbacks
  const faq = t?.faq || { title: 'Frequently Asked Questions', items: [] };
  const faqItems = Array.isArray(faq.items) ? faq.items : [];

  return (
    <section className="py-16 sm:py-24 bg-black text-white relative overflow-hidden" id="faq">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/2 w-64 h-64 bg-gradient-radial from-purple-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-radial from-orange-500/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-syne bg-gradient-to-r from-white via-blue-200 to-orange-200 bg-clip-text text-transparent">
            {faq.title || 'Frequently Asked Questions'}
          </h2>
        </div>

        <div className="mx-auto max-w-3xl divide-y divide-white/10 rounded-2xl bg-white/5 backdrop-blur p-6 sm:p-8">
          {faqItems.length > 0 ? (
            faqItems.map((item, idx) => (
              <details key={idx} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between text-left text-base font-medium leading-7 text-white select-none">
                  <span>{item?.q || ''}</span>
                  <span className="ml-6 shrink-0">
                    <svg className="h-5 w-5 transition-transform duration-200 group-open:rotate-180" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M10 3a1 1 0 01.832.445l5 7a1 1 0 11-1.664 1.11L10 5.882 5.832 11.555a1 1 0 11-1.664-1.11l5-7A1 1 0 0110 3z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </summary>
                <div className="mt-3 text-sm leading-6 text-gray-300">
                  <p>{item?.a || ''}</p>
                </div>
              </details>
            ))
          ) : (
            <div className="py-8 text-center text-gray-400">
              No FAQ items available
            </div>
          )}
        </div>
      </div>
    </section>
  );
}