"use client"
import { useLanguage } from "@/contexts/language-context"
import { useDashboardStore } from "@/lib/stores/dashboard.store"
import { useUser } from "@/contexts/UserContext"
import { useWalletConnection } from "@/hooks/use-wallet-connection"

export default function CommunityRewardCard() {
  const { t } = useLanguage()
  const { user } = useUser()
  const { dashboardData } = useDashboardStore()
  const { isWalletConnected } = useWalletConnection()
  
  const communityRpt = dashboardData?.communityRewards || "0"

  if (!user) {
    return null;
  }

  return (
    <div className="bg-[#1A1D2E] rounded-lg p-6 border border-[#323232]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-400 text-sm">Community RPT</h3>
        <div className="w-8 h-8 rounded-full bg-[#FA9B51]/10 flex items-center justify-center">
          <span className="text-[#FA9B51] text-sm font-bold">CR</span>
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-3xl font-bold text-[#FA9B51]">
          {isWalletConnected ? `${communityRpt} RPT` : "--"}
        </p>
        <p className="text-gray-400 text-xs">
          Rewards earned through community activities
        </p>
      </div>
    </div>
  )
}