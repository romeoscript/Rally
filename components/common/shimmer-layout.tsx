import { ShimmerCard, Shimmer } from "./shimmer"

// Dashboard shimmer layout
export function DashboardShimmer() {
  return (
    <div className="p-6 space-y-8">
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <Shimmer className="h-8 w-40 rounded" />
          <Shimmer className="h-4 w-60 rounded mt-2" />
        </div>
        <Shimmer className="h-10 w-36 rounded-lg" />
      </div>

      {/* Main Balance & Referral Bonus Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ShimmerCard>
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <Shimmer className="h-4 w-24 rounded" />
              <Shimmer className="h-8 w-32 rounded" />
              <Shimmer className="h-4 w-20 rounded" />
            </div>
            <Shimmer className="w-12 h-12 rounded-full" />
          </div>
        </ShimmerCard>
        <ShimmerCard>
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <Shimmer className="h-4 w-24 rounded" />
              <Shimmer className="h-8 w-32 rounded" />
              <Shimmer className="h-4 w-20 rounded" />
            </div>
            <Shimmer className="w-12 h-12 rounded-full" />
          </div>
        </ShimmerCard>
      </div>

      {/* Wallet Assets Table */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Shimmer className="h-6 w-48 rounded" />
          <Shimmer className="h-6 w-20 rounded" />
        </div>
        <div className="bg-[#1A1D2E] rounded-lg border border-[#323232] overflow-hidden">
          <div className="p-4 bg-[#000000] grid grid-cols-3 gap-4">
            <Shimmer className="h-4 w-20 rounded" />
            <Shimmer className="h-4 w-20 rounded" />
            <Shimmer className="h-4 w-20 rounded" />
          </div>
          <div className="divide-y divide-[#323232]">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="grid grid-cols-3 gap-4 p-4">
                <div className="flex items-center space-x-3">
                  <Shimmer className="w-8 h-8 rounded-full" />
                  <Shimmer className="h-4 w-24 rounded" />
                </div>
                <Shimmer className="h-4 w-16 rounded" />
                <Shimmer className="h-4 w-20 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Purchases */}
      <div className="space-y-4">
        <Shimmer className="h-6 w-48 rounded" />
        <ShimmerCard className="p-0">
          <div className="divide-y divide-[#323232]">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between p-4">
                <div className="flex items-center space-x-3">
                  <Shimmer className="w-10 h-10 rounded-full" />
                  <div className="space-y-1">
                    <Shimmer className="h-4 w-32 rounded" />
                    <Shimmer className="h-3 w-24 rounded" />
                  </div>
                </div>
                <div className="space-y-1 text-right">
                  <Shimmer className="h-4 w-16 rounded" />
                  <Shimmer className="h-3 w-12 rounded" />
                </div>
              </div>
            ))}
          </div>
        </ShimmerCard>
      </div>

      {/* Transaction History */}
      <div className="space-y-4">
        <Shimmer className="h-6 w-48 rounded" />
        <ShimmerCard className="p-0">
          <div className="divide-y divide-[#323232]">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between p-4">
                <div className="flex items-center space-x-3">
                  <Shimmer className="w-10 h-10 rounded-full" />
                  <div className="space-y-1">
                    <Shimmer className="h-4 w-32 rounded" />
                    <Shimmer className="h-3 w-24 rounded" />
                  </div>
                </div>
                <div className="space-y-1 text-right">
                  <Shimmer className="h-4 w-16 rounded" />
                  <Shimmer className="h-3 w-12 rounded" />
                </div>
              </div>
            ))}
          </div>
        </ShimmerCard>
      </div>
    </div>
  )
}

// Leaderboard shimmer layout
export function LeaderboardShimmer() {
  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="mb-8">
        <Shimmer className="h-8 w-48 rounded" />
        <Shimmer className="h-4 w-64 rounded mt-2" />
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[1, 0, 2].map((order, i) => (
          <ShimmerCard key={i} className="text-center" style={{ order: order === 0 ? 2 : order === 1 ? 1 : 3 }}>
            <div className="space-y-4">
              <div className="flex justify-center mb-4">
                <Shimmer className="w-16 h-16 rounded-full" />
              </div>
              <Shimmer className="h-6 w-20 rounded mx-auto" />
              <Shimmer className="h-5 w-24 rounded mx-auto" />
              <Shimmer className="h-4 w-16 rounded mx-auto" />
            </div>
          </ShimmerCard>
        ))}
      </div>

      {/* Full Leaderboard Table */}
      <div className="bg-gradient-to-br from-[#1A1D2E]/80 to-[#000000]/80 backdrop-blur-md border border-[#323232]/50 rounded-lg overflow-hidden">
        <div className="p-6 border-b border-[#323232]/50 bg-gradient-to-r from-[#FA9B51]/10 to-[#3B82F6]/10 flex items-center justify-between">
          <Shimmer className="h-6 w-48 rounded" />
          <Shimmer className="h-4 w-24 rounded" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-[#171616]/80 to-[#1A1D2E]/80">
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  <Shimmer className="h-4 w-12 rounded" />
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  <Shimmer className="h-4 w-20 rounded" />
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  <Shimmer className="h-4 w-24 rounded" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#323232]/50">
              {Array.from({ length: 8 }).map((_, i) => (
                <tr key={i} className="hover:bg-[#171616]/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Shimmer className="w-10 h-10 rounded-full" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Shimmer className="w-10 h-10 rounded-full mr-3" />
                      <Shimmer className="h-4 w-32 rounded" />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Shimmer className="h-4 w-24 rounded" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// Referrals shimmer layout
export function ReferralsShimmer() {
  return (
    <div className="p-4 sm:p-6 space-y-8">
      {/* Header Section */}
      <div className="mb-6 sm:mb-8">
        <Shimmer className="h-8 w-48 rounded" />
        <Shimmer className="h-4 w-64 rounded mt-2" />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <ShimmerCard key={i}>
            <div className="flex items-center justify-between">
              <div>
                <Shimmer className="h-4 w-24 rounded" />
                <Shimmer className="h-8 w-16 rounded mt-2" />
              </div>
              <Shimmer className="w-8 h-8 rounded-full" />
            </div>
          </ShimmerCard>
        ))}
      </div>

      {/* Referral Link Card */}
      <ShimmerCard>
        <div className="flex flex-row items-center p-0">
          <Shimmer className="w-6 h-6 rounded-full mr-3" />
          <Shimmer className="h-6 w-40 rounded" />
        </div>
        <div className="space-y-4 pt-4">
          <div className="flex flex-col sm:flex-row">
            <Shimmer className="flex-1 h-10 rounded-md sm:rounded-l-md sm:rounded-r-none mb-2 sm:mb-0" />
            <div className="flex">
              <Shimmer className="h-10 w-24 rounded-l-md sm:rounded-l-none rounded-r-none" />
              <Shimmer className="h-10 w-10 rounded-l-none rounded-r-md" />
            </div>
          </div>
          <Shimmer className="h-4 w-full rounded" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Shimmer key={i} className="h-10 rounded-md" />
            ))}
          </div>
        </div>
      </ShimmerCard>

      {/* How It Works Card */}
      <ShimmerCard>
        <div className="flex flex-row items-center p-0">
          <Shimmer className="w-6 h-6 rounded-full mr-3" />
          <Shimmer className="h-6 w-32 rounded" />
        </div>
        <div className="space-y-6 pt-4">
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-start space-x-3">
                <Shimmer className="w-8 h-8 rounded-full flex-shrink-0" />
                <div className="min-w-0 space-y-1">
                  <Shimmer className="h-4 w-40 rounded" />
                  <Shimmer className="h-3 w-56 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </ShimmerCard>

      {/* Referral History Table */}
      <ShimmerCard className="p-0">
        <div className="p-4 sm:p-6 border-b border-[#323232]/50 bg-gradient-to-r from-[#FA9B51]/10 to-[#3B82F6]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <Shimmer className="h-6 w-48 rounded" />
          <Shimmer className="h-4 w-24 rounded" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-[#171616]/80 to-[#1A1D2E]/80 border-none">
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  <Shimmer className="h-4 w-4 rounded" />
                </th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  <Shimmer className="h-4 w-20 rounded" />
                </th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  <Shimmer className="h-4 w-16 rounded" />
                </th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  <Shimmer className="h-4 w-16 rounded" />
                </th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  <Shimmer className="h-4 w-16 rounded" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#323232]/50">
              {Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="hover:bg-[#171616]/50 transition-colors border-[#323232]/50">
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                    <Shimmer className="h-4 w-4 rounded" />
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Shimmer className="w-8 h-8 rounded-full mr-2 sm:mr-3 flex-shrink-0" />
                      <Shimmer className="h-4 w-24 rounded" />
                    </div>
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                    <Shimmer className="h-4 w-16 rounded" />
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                    <Shimmer className="h-4 w-20 rounded" />
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                    <Shimmer className="h-6 w-20 rounded" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ShimmerCard>
    </div>
  )
}

// Settings shimmer layout
export function SettingsShimmer() {
  return (
    <div className="p-6 space-y-8">
      {/* Header section */}
      <div className="mb-8">
        <Shimmer className="h-8 w-48 rounded" />
        <Shimmer className="h-4 w-64 rounded mt-2" />
      </div>

      {/* Account Settings Card */}
      <ShimmerCard>
        <div className="flex items-center border-b border-[#323232]/50 bg-gradient-to-r from-[#FA9B51]/10 to-[#3B82F6]/10 p-6 -m-6 mb-6">
          <Shimmer className="w-6 h-6 rounded-full mr-3" />
          <Shimmer className="h-6 w-48 rounded" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email Field */}
          <div>
            <Shimmer className="h-4 w-16 rounded mb-2" />
            <Shimmer className="h-12 w-full rounded-md" />
          </div>
          {/* Name Field */}
          <div>
            <Shimmer className="h-4 w-16 rounded mb-2" />
            <Shimmer className="h-12 w-full rounded-md" />
          </div>
          {/* Phone Field */}
          <div>
            <Shimmer className="h-4 w-16 rounded mb-2" />
            <Shimmer className="h-12 w-full rounded-md" />
          </div>
          {/* Language Selector */}
          <div>
            <Shimmer className="h-4 w-24 rounded mb-2" />
            <Shimmer className="h-12 w-full rounded-md" />
          </div>
        </div>
        {/* Referral Section */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Shimmer className="h-4 w-24 rounded mb-2" />
            <Shimmer className="h-12 w-full rounded-md" />
          </div>
          <div>
            <Shimmer className="h-4 w-24 rounded mb-2" />
            <div className="flex">
              <Shimmer className="flex-1 h-12 rounded-l-md" />
              <Shimmer className="h-12 w-12 rounded-r-md ml-1" />
            </div>
          </div>
        </div>
        {/* Save Button */}
        <div className="mt-8">
          <Shimmer className="h-12 w-40 rounded-md" />
        </div>
      </ShimmerCard>

      {/* Wallet Connection Card */}
      <ShimmerCard>
        <div className="flex items-center border-b border-[#323232]/50 bg-gradient-to-r from-[#3B82F6]/10 to-[#10B981]/10 p-6 -m-6 mb-6">
          <Shimmer className="w-6 h-6 rounded-full mr-3" />
          <Shimmer className="h-6 w-32 rounded" />
        </div>
        <div className="text-center py-12">
          <Shimmer className="w-16 h-16 rounded-full mx-auto mb-4" />
          <Shimmer className="h-6 w-48 rounded mx-auto mb-6" />
          <Shimmer className="h-12 w-40 rounded-md mx-auto" />
        </div>
      </ShimmerCard>
    </div>
  )
}
