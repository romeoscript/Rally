"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/contexts/language-context";
import Link from "next/link";
import { useDashboardStore } from "@/lib/stores/dashboard.store";
import { useWalletConnection } from "@/hooks/use-wallet-connection";

export default function ReferralBonusCard() {
  const { t } = useLanguage();
  const { isWalletConnected, isLoading: isWalletLoading } = useWalletConnection();
  const { dashboardData, isLoading: isDashboardLoading } = useDashboardStore();

  if (isWalletLoading || isDashboardLoading) {
    return (
      <Card className="bg-[#1A1D2E] border-[#323232]">
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-gray-400 text-sm mb-1">
                {t.dashboard.referralBonus}
              </h3>
              <Skeleton className="h-9 w-32 bg-gray-700 mb-1" />
              <Skeleton className="h-4 w-48 bg-gray-700 mt-2" />
            </div>
            <Button
              className="px-6 py-2 font-medium transition-colors bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] text-white hover:from-[#FF8A3D] hover:to-[#FA9B51]"
              asChild
            >
              <Link href="/dashboard/referrals">
                {t.dashboard.invite}
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const referralBonus = dashboardData?.balances.BONUS || "0";

  return (
    <Card className="bg-[#1A1D2E] border-[#323232]">
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-gray-400 text-sm mb-1">
              {t.dashboard.referralBonus}
            </h3>
            <p className="text-3xl font-bold text-[#FA9B51]">
              {isWalletConnected ? `${referralBonus} RPT` : "-- RPT"}
            </p>
            <p className="text-gray-400 text-xs mt-2">
              {t.dashboard.distributedAfterSale || "Distributed after Phase 3 completion"}
            </p>
          </div>
          {/* REMOVED WALLET CONNECTION REQUIREMENT - INVITE ALWAYS WORKS */}
          <Button
            className="px-6 py-2 font-medium transition-colors bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] text-white hover:from-[#FF8A3D] hover:to-[#FA9B51]"
            asChild
          >
            <Link href="/dashboard/referrals">
              {t.dashboard.invite}
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}