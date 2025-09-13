// lib/crypto-donation-config.ts

import { PublicKey } from '@solana/web3.js';

// 🚀 SOLANA-ONLY CRYPTO DONATION SETUP
// Replace with your actual Solana wallet address

// Solana wallet address (supports SOL, USDC, USDT)
export const DONATION_WALLET = process.env.NEXT_PUBLIC_DONATION_SOL_ADDRESS || "YourSolanaAddressHere";

// Token addresses on Solana for verification
export const TOKEN_ADDRESSES = {
  USDC: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", // USDC on Solana
  USDT: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB", // USDT on Solana
  // RPT will be added when your token is deployed
};

// Donation options with different purposes
export const DONATION_TIERS = [
  {
    id: 'coffee',
    amount: 5,
    label: 'Buy us a coffee',
    emoji: '☕',
    color: 'from-amber-500 to-orange-600',
    description: 'Keep the team caffeinated'
  },
  {
    id: 'lunch',
    amount: 20,
    label: 'Get us lunch',
    emoji: '🍲',
    color: 'from-blue-500 to-purple-600',
    description: 'Help cover a meal while we build'
  },
  {
    id: 'data',
    amount: 50,
    label: 'Top up our data',
    emoji: '📱',
    color: 'from-pink-500 to-rose-600',
    description: 'Keep us online and connected'
  },
  {
    id: 'transport',
    amount: 100,
    label: 'Cover our transport',
    emoji: '🚐',
    color: 'from-green-500 to-emerald-600',
    description: 'Support our movement on the ground'
  }
];

// Solana network information
export const SOLANA_NETWORK = {
  name: 'Solana',
  color: 'text-purple-400',
  tokens: ['SOL', 'USDC', 'USDT'],
  explorerUrl: 'https://solscan.io/account/',
  rpcUrl: process.env.NODE_ENV === 'production' 
    ? 'https://api.mainnet-beta.solana.com'
    : 'https://api.devnet.solana.com'
};

// Supporter ranks for donors
export const SUPPORTER_RANKS = {
  1: { min: 1, max: 9, name: 'Rally Supporter', emoji: '🌟', color: 'text-gray-300' },
  2: { min: 10, max: 24, name: 'Rally Advocate', emoji: '⭐', color: 'text-blue-400' },
  3: { min: 25, max: 49, name: 'Rally Champion', emoji: '🏆', color: 'text-purple-400' },
  4: { min: 50, max: 99, name: 'Rally Hero', emoji: '🚀', color: 'text-orange-400' },
  5: { min: 100, max: 249, name: 'Rally Legend', emoji: '🦄', color: 'text-pink-400' },
  6: { min: 250, max: 999, name: 'Rally Titan', emoji: '⚡', color: 'text-yellow-400' },
  7: { min: 1000, max: Infinity, name: 'Rally God', emoji: '👑', color: 'text-red-400' }
};

// Solana-only donation tracking interface
export interface DonationRecord {
  id: string;
  amount: number;
  currency: 'SOL' | 'USDC' | 'USDT';
  txHash?: string;
  donorName?: string;
  isAnonymous: boolean;
  timestamp: number;
  tier: string;
  walletAddress: string;
}

// Helper function to get supporter rank
export function getSupporterRank(totalDonated: number) {
  for (const [key, rank] of Object.entries(SUPPORTER_RANKS)) {
    if (totalDonated >= rank.min && totalDonated <= rank.max) {
      return rank;
    }
  }
  return SUPPORTER_RANKS[1]; // Default to lowest rank
}

// Generate Solana Pay URI for donations
export function generateSolanaPayURI(
  amount: number,
  currency: 'SOL' | 'USDC' | 'USDT',
  memo?: string
): string {
  const baseUri = `solana:${DONATION_WALLET}`;
  const params = new URLSearchParams();
  
  if (currency === 'SOL') {
    params.set('amount', amount.toString());
  } else {
    // For SPL tokens, we need to specify the token mint and amount
    const tokenMint = currency === 'USDC' ? TOKEN_ADDRESSES.USDC.toString() : TOKEN_ADDRESSES.USDT.toString();
    params.set('token', tokenMint);
    params.set('amount', amount.toString());
  }
  
  if (memo) {
    params.set('memo', memo);
  }
  
  params.set('label', 'RallyPoint Donation');
  
  return `${baseUri}?${params.toString()}`;
}

// Validation helpers for Solana
export function isValidSolanaAddress(address: string): boolean {
  try {
    new PublicKey(address);
    return true;
  } catch {
    return false;
  }
}

export function validateDonationAmount(amount: number): { valid: boolean; error?: string } {
  if (!amount || amount <= 0) {
    return { valid: false, error: 'Amount must be greater than 0' };
  }
  
  if (amount < 1) {
    return { valid: false, error: 'Minimum donation is $1' };
  }
  
  if (amount > 10000) {
    return { valid: false, error: 'Maximum donation is $10,000' };
  }
  
  return { valid: true };
}

// Get Solana explorer URL for a transaction
export function getSolanaExplorerUrl(txHash: string): string {
  return `${SOLANA_NETWORK.explorerUrl}${txHash}`;
}

// Get token info for display
export function getTokenInfo(currency: 'SOL' | 'USDC' | 'USDT') {
  const tokenInfo = {
    SOL: {
      name: 'Solana',
      symbol: 'SOL',
      decimals: 9,
      mint: 'So11111111111111111111111111111111111111112', // Wrapped SOL
      icon: '◎'
    },
    USDC: {
      name: 'USD Coin',
      symbol: 'USDC',
      decimals: 6,
      mint: TOKEN_ADDRESSES.USDC,
      icon: '💵'
    },
    USDT: {
      name: 'Tether USD',
      symbol: 'USDT',
      decimals: 6,
      mint: TOKEN_ADDRESSES.USDT,
      icon: '💵'
    }
  };
  
  return tokenInfo[currency];
}