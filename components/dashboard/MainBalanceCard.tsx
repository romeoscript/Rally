"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/language-context";
import { useState } from "react";
import BuyModal from "./BuyModal";
import { useUser } from "@/contexts/UserContext";
import { RPT_PRICE_USD } from "@/lib/constants";
import { useWalletConnection } from "@/hooks/use-wallet-connection";
import { toast } from "sonner";

export default function MainBalanceCard() {
  const { t } = useLanguage();
  const { user } = useUser();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { walletBalances } = useWalletConnection(
    user?.walletAddress as string | undefined,
  );

  const rptBalance = parseFloat(
    walletBalances.find((asset) => asset.symbol === "RPT")?.balance || "0",
  );

  if (!user) {
    return null;
  }

  const handleBuyClick = () => {
    setIsModalOpen(true);
  };

  return (
    <Card className="bg-[#1A1D2E] border-[#323232]">
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-gray-400 text-sm mb-1">
              {t.dashboard?.yourBalance || "Your Balance"}
            </h3>
            <p className="text-3xl font-bold text-white">
              {rptBalance.toLocaleString()} RPT
            </p>
            <p className="text-gray-400 text-sm mt-1">
              ${(rptBalance * RPT_PRICE_USD).toFixed(2)} USD
            </p>
          </div>
          <Button
            className="px-6 py-2 font-medium transition-colors bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] text-black hover:opacity-90"
            onClick={handleBuyClick}
          >
            {t.dashboard?.buy || "Buy"}
          </Button>
        </div>
      </CardContent>

      <BuyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </Card>
  );
}
