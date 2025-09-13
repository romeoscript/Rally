// app/supporters/page.tsx - Rally Champions Page
"use client";

import { useState, useEffect } from 'react';
import { Crown, Heart, Trophy, Star, Zap, Coffee } from 'lucide-react';
import { SUPPORTER_RANKS, getSupporterRank, type DonationRecord } from '@/lib/crypto-donation-config';
import { useLanguage } from '@/contexts/language-context';
import { dashboardTranslations, type DashboardLanguage } from '@/lib/dashboard-translations';

// Mock data - replace with real data from your database
const mockSupporters: DonationRecord[] = [
  { id: '1', amount: 250, currency: 'SOL', donorName: 'CryptoBuilder', isAnonymous: false, timestamp: Date.now() - 86400000, tier: 'docs' },
  { id: '2', amount: 100, currency: 'USDC', donorName: '', isAnonymous: true, timestamp: Date.now() - 172800000, tier: 'docs' },
  { id: '3', amount: 50, currency: 'USDT', donorName: 'RallyFan', isAnonymous: false, timestamp: Date.now() - 259200000, tier: 'love' },
  { id: '4', amount: 50, currency: 'SOL', donorName: 'TokenLover', isAnonymous: false, timestamp: Date.now() - 345600000, tier: 'love' },
  { id: '5', amount: 25, currency: 'USDC', donorName: '', isAnonymous: true, timestamp: Date.now() - 432000000, tier: 'power' },
  { id: '6', amount: 20, currency: 'SOL', donorName: 'EarlySupporter', isAnonymous: false, timestamp: Date.now() - 518400000, tier: 'power' },
  { id: '7', amount: 20, currency: 'USDT', donorName: 'BuilderDao', isAnonymous: false, timestamp: Date.now() - 604800000, tier: 'power' },
  { id: '8', amount: 10, currency: 'SOL', donorName: '', isAnonymous: true, timestamp: Date.now() - 691200000, tier: 'coffee' },
  { id: '9', amount: 5, currency: 'USDC', donorName: 'CoffeeLover', isAnonymous: false, timestamp: Date.now() - 777600000, tier: 'coffee' },
];

export default function SupportersPage() {
  const { locale } = useLanguage();
  const t = dashboardTranslations[locale as DashboardLanguage] || dashboardTranslations.en;
  
  const [supporters, setSupporters] = useState<DonationRecord[]>([]);
  const [totalRaised, setTotalRaised] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setSupporters(mockSupporters);
      setTotalRaised(mockSupporters.reduce((sum, donation) => sum + donation.amount, 0));
      setIsLoading(false);
    }, 1000);
  }, []);

  // Group supporters by rank for display
  const groupedSupporters = supporters.reduce((groups, supporter) => {
    const rank = getSupporterRank(supporter.amount);
    const key = rank.name;
    if (!groups[key]) {
      groups[key] = { rank, supporters: [] };
    }
    groups[key].supporters.push(supporter);
    return groups;
  }, {} as Record<string, { rank: any; supporters: DonationRecord[] }>);

  // Sort groups by minimum amount (highest to lowest)
  const sortedGroups = Object.entries(groupedSupporters).sort(
    ([, a], [, b]) => b.rank.min - a.rank.min
  );

  const formatTimeAgo = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    return `${days} days ago`;
  };

  const getRankIcon = (rankName: string) => {
    const icons = {
      'Rally God': Crown,
      'Rally Titan': Zap,
      'Rally Legend': Trophy,
      'Rally Hero': Star,
      'Rally Champion': Trophy,
      'Rally Advocate': Heart,
      'Rally Supporter': Coffee
    };
    return icons[rankName as keyof typeof icons] || Heart;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-gray-700 rounded-full animate-pulse mx-auto mb-4"></div>
            <div className="h-8 bg-gray-700 rounded animate-pulse mb-4 max-w-md mx-auto"></div>
            <div className="h-4 bg-gray-700 rounded animate-pulse max-w-lg mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900 border-b border-gray-800">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="relative container mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-full mb-6">
            <Crown className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-5xl font-bold font-syne mb-4 bg-gradient-to-r from-orange-400 to-red-600 bg-clip-text text-transparent">
            {t.smartContractPopup.supporters.title}
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            {t.smartContractPopup.supporters.subtitle}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-md mx-auto">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <div className="text-3xl font-bold text-orange-400 mb-2">
                ${totalRaised.toLocaleString()}
              </div>
              <div className="text-gray-400 text-sm font-medium">
                {t.smartContractPopup.supporters.totalRaised}
              </div>
            </div>
            
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <div className="text-3xl font-bold text-orange-400 mb-2">
                {supporters.length}
              </div>
              <div className="text-gray-400 text-sm font-medium">
                {t.smartContractPopup.supporters.supporterCount}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Supporters List */}
      <div className="container mx-auto px-4 py-12">
        <div className="space-y-8">
          {sortedGroups.map(([rankName, { rank, supporters }]) => {
            const IconComponent = getRankIcon(rankName);
            
            return (
              <div key={rankName} className="space-y-4">
                {/* Rank Header */}
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center`}>
                    <IconComponent size={18} className="text-white" />
                  </div>
                  <div>
                    <h2 className={`text-2xl font-bold ${rank.color} font-syne`}>
                      {rank.emoji} {rankName}
                    </h2>
                    <p className="text-gray-400 text-sm">
                      ${rank.min}{rank.max !== Infinity ? ` - $${rank.max}` : '+'} • {supporters.length} champion{supporters.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                {/* Supporters Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {supporters
                    .sort((a, b) => b.amount - a.amount)
                    .map((supporter) => (
                    <div
                      key={supporter.id}
                      className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-orange-500/30 transition-all duration-200 hover:bg-gray-800/50"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-white mb-1">
                            {supporter.isAnonymous 
                              ? t.smartContractPopup.supporters.anonymous
                              : supporter.donorName || 'Anonymous'
                            }
                          </h3>
                          <p className="text-gray-400 text-sm">
                            {formatTimeAgo(supporter.timestamp)}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-orange-400 font-bold text-lg">
                            ${supporter.amount}
                          </div>
                          <div className="text-gray-500 text-xs uppercase">
                            {supporter.currency}
                          </div>
                        </div>
                      </div>
                      
                      {/* Supporter Badge */}
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${rank.color} bg-gray-900 border border-gray-600`}>
                        {rank.emoji} {rankName}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 p-8 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl border border-gray-700">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4 font-syne">
            Join Our Rally Champions
          </h2>
          <p className="text-gray-300 mb-6 max-w-md mx-auto">
            Every contribution, no matter the size, helps us build something amazing for the community.
          </p>
          <button
            onClick={() => window.location.href = '/dashboard'}
            className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 hover:scale-105 shadow-lg"
          >
            Support Rally Today
          </button>
        </div>
      </div>
    </div>
  );
}