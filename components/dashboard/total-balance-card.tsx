"use client";

import { useLanguage } from "@/contexts/language-context";
import { useDashboardStore } from "@/lib/stores/dashboard.store";
import { useUser } from "@/contexts/UserContext";
import { useWalletConnection } from "@/hooks/use-wallet-connection";

export default function TotalBalanceCard() {
  const { t } = useLanguage();
  const { user } = useUser();
  const { dashboardData } = useDashboardStore();
  const { walletBalances } = useWalletConnection(
    user?.walletAddress as string | undefined,
  );

  const boughtRpt = parseFloat(
    walletBalances.find((asset) => asset.symbol === "RPT")?.balance || "0",
  );
  const referralRpt = parseFloat(dashboardData?.referralBonus || "0");
  const communityRpt = parseFloat(dashboardData?.communityRewards || "0");
  
  const totalRpt = boughtRpt + referralRpt + communityRpt;

  if (!user) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-[#FA9B51]/10 to-[#FF8A3D]/10 border border-[#FA9B51]/30 rounded-lg p-6">
      <div className="text-center">
        <h3 className="text-[#FA9B51] text-xl font-semibold mb-2">
          Total RPT Holdings
        </h3>
        <p className="text-4xl font-bold text-white mb-4">{totalRpt.toLocaleString()} RPT</p>
        
        {/* Breakdown */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Bought RPT:</span>
            <span className="text-white">{boughtRpt.toLocaleString()} RPT</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Referral RPT:</span>
            <span className="text-yellow-400">{referralRpt.toLocaleString()} RPT</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Community RPT:</span>
            <span className="text-green-400">{communityRpt.toLocaleString()} RPT</span>
          </div>
        </div>
        
        {referralRpt > 0 && (
          <div className="mt-3">
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-yellow-500/20 text-yellow-400">
              Total (Estimated)
            </span>
          </div>
        )}
      </div>
    </div>
  );
}