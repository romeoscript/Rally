"use client";

import dynamic from "next/dynamic";
import { useLanguage } from "@/contexts/language-context";
import { useWalletConnection } from "@/hooks/use-wallet-connection";
import { useWalletStore } from "@/lib/stores/wallet.store";
import { useEffect } from "react";

const WalletMultiButton = dynamic(
  () =>
    import("@solana/wallet-adapter-react-ui").then(
      (mod) => mod.WalletMultiButton,
    ),
  {
    ssr: false,
    loading: () => (
      <div
        className="bg-[#FA9B51] rounded-lg animate-pulse flex items-center justify-center"
        style={{ width: "150px", height: "40px", color: "#000000" }}
      >
        <div className="h-4 w-20 bg-white/20 rounded-sm"></div>
      </div>
    ),
  },
);

interface WalletButtonProps {
  text?: string;
  className?: string;
}

export default function WalletButton({ text, className }: WalletButtonProps) {
  const { t } = useLanguage();
  const {
    isWalletConnected,
    walletAddress,
    connecting,
    isLoading,
    error,
    walletBalances,
  } = useWalletConnection();
  const { setWalletConnection } = useWalletStore();

  useEffect(() => {
    setWalletConnection({
      wallet: walletAddress
        ? {
            id: walletAddress,
            address: walletAddress,
            network: "solana",
            isPrimary: true,
            status: "CONNECTED",
          }
        : null,
      balances: walletBalances,
      isConnected: isWalletConnected,
      isLoading,
      error,
    });
  }, [
    isWalletConnected,
    walletAddress,
    walletBalances,
    isLoading,
    error,
    setWalletConnection,
  ]);

  // Ensure modal appears on top by adding click handler
  const handleClick = (event: React.MouseEvent) => {
    // Ensure the modal will appear on top
    setTimeout(() => {
      const modalWrapper = document.querySelector('.wallet-adapter-modal-wrapper');
      if (modalWrapper) {
        (modalWrapper as HTMLElement).style.zIndex = '9999';
      }
      const modalOverlay = document.querySelector('.wallet-adapter-modal-overlay');
      if (modalOverlay) {
        (modalOverlay as HTMLElement).style.zIndex = '9998';
      }
      const modal = document.querySelector('.wallet-adapter-modal');
      if (modal) {
        (modal as HTMLElement).style.zIndex = '9999';
      }
    }, 100);
  };

  const buttonText = text || t.dashboard.connectWallet;

  return (
    <div onClick={handleClick}>
      <WalletMultiButton
        style={{ 
          backgroundColor: "#FA9B51", 
          color: "white",
          zIndex: 1000
        }}
        className={`bg-[#FA9B51] text-white font-bold font-plex px-6 py-2 rounded-lg hover:scale-105 transition-transform flex items-center gap-2 shadow-lg shadow-[#FA9B51]/25 ${className || ""}`}
        startIcon={
          isWalletConnected && walletAddress ? (
            <img src="/placeholder.svg?height=20&width=20" alt="Wallet icon" className="w-5 h-5" />
          ) : undefined
        }
      >
        {isLoading || connecting ? t.dashboard.connectingWallet : buttonText}
      </WalletMultiButton>
    </div>
  );
}