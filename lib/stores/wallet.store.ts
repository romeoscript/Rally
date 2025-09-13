"use client";

import { create } from "zustand";
import { ConnectedWallet } from "@/types/wallet";

type WalletStore = {
  wallet: ConnectedWallet | null;
  balances: { symbol: string; balance: string; value: string }[];
  isConnected: boolean;
  isLoading: boolean;
  error: string | null;
  setWalletConnection: (connection: {
    wallet: ConnectedWallet | null;
    balances: { symbol: string; balance: string; value: string }[];
    isConnected: boolean;
    isLoading: boolean;
    error: string | null;
  }) => void;
  disconnectWallet: () => void;
};

export const useWalletStore = create<WalletStore>((set) => ({
  wallet: null,
  balances: [],
  isConnected: false,
  isLoading: false,
  error: null,
  setWalletConnection: ({ wallet, balances, isConnected, isLoading, error }) =>
    set({ wallet, balances, isConnected, isLoading, error }),
  disconnectWallet: () =>
    set({
      wallet: null,
      balances: [],
      isConnected: false,
      isLoading: false,
      error: null,
    }),
}));
