// components/solana/solana-provider.tsx - Fixed to prevent chunk errors
"use client";
import { FC, useMemo } from "react";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Simplified imports to prevent chunk loading issues
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import { clusterApiUrl } from "@solana/web3.js";
import "@solana/wallet-adapter-react-ui/styles.css";

// Import wallet adapters directly to prevent chunk loading errors
import { PhantomWalletAdapter } from "@solana/wallet-adapter-phantom";
import { SolflareWalletAdapter } from "@solana/wallet-adapter-solflare";

type Props = {
  children: React.ReactNode;
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export const SolanaProvider: FC<Props> = ({ children }) => {
  const network = process.env.NODE_ENV === 'production' 
    ? WalletAdapterNetwork.Mainnet 
    : WalletAdapterNetwork.Devnet;
  
  const endpoint = useMemo(() => clusterApiUrl(network), [network]);

  // Only include adapters that loaded successfully
  const wallets = useMemo(() => {
    const adapters = [];
    
    if (PhantomWalletAdapter) {
      adapters.push(new PhantomWalletAdapter());
    }
    
    if (SolflareWalletAdapter) {
      adapters.push(new SolflareWalletAdapter());
    }
    
    return adapters;
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ConnectionProvider endpoint={endpoint}>
        <WalletProvider wallets={wallets} autoConnect={false}>
          <WalletModalProvider>
            {children}
          </WalletModalProvider>
        </WalletProvider>
      </ConnectionProvider>
    </QueryClientProvider>
  );
};