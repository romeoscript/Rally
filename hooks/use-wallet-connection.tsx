import { useEffect, useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { updateBalances, updateWalletAddress } from "@/actions/wallet-actions";
import { getWalletBalances } from "@/lib/solana/sol-utils";

export const useWalletConnection = (initialWalletAddress?: string) => {
  const { publicKey, connected, disconnect, connecting, wallet } = useWallet();
  const [isWalletConnected, setIsWalletConnected] =
    useState(!!initialWalletAddress);
  const [walletAddress, setWalletAddress] = useState(
    initialWalletAddress || "",
  );
  const [isWalletSelected, setIsWalletSelected] = useState(!!wallet);
  const [walletBalances, setWalletBalances] = useState<
    { symbol: string; balance: string; value: string }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsWalletSelected(!!wallet);
  }, [wallet]);

  useEffect(() => {
    if (connected && publicKey) {
      const address = publicKey.toBase58();
      setIsLoading(true);
      setError(null);
      updateWalletAddress(address)
        .then((savedWallet) => {
          setIsWalletConnected(true);
          setWalletAddress(address);
          return getWalletBalances(address);
        })
        .then((balances) => {
          setWalletBalances(balances);
          const rptBalance = balances.find((b) => b.symbol === "RPT");
          if (rptBalance) {
            updateBalances(parseFloat(rptBalance.balance)).catch((err) => {
              console.error("Failed to update balances:", err);
              setError("Failed to update balances");
            });
          }
        })
        .catch((error) => {
          console.error("Failed to save wallet or fetch balances:", error);
          setError("Failed to connect wallet or fetch balances");
          setIsWalletConnected(false);
          setWalletAddress("");
          setWalletBalances([]);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsWalletConnected(false);
      setWalletAddress("");
      setWalletBalances([]);
      setIsLoading(false);
      setError(null);
    }
  }, [publicKey, connected]);

  const handleDisconnectWallet = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await disconnect();
      if (publicKey) {
        await updateWalletAddress("");
      }
      setIsWalletConnected(false);
      setWalletAddress("");
      setIsWalletSelected(false);
      setWalletBalances([]);
    } catch (error) {
      console.error("Wallet disconnection error:", error);
      setError("Failed to disconnect wallet");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    isWalletConnected,
    walletAddress,
    connecting,
    isWalletSelected,
    wallet,
    walletBalances,
    isLoading,
    error,
    handleDisconnectWallet,
  };
};
