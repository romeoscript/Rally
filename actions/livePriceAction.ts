"use server";

// Phase configuration for RPT pricing - based on TOKEN ALLOCATION, not dollar targets
const PHASE_CONFIG = [
  {
    phase: 1,
    price: 0.01,                // $0.01 per token
    tokenAllocation: 25000000,  // 25M tokens
  },
  {
    phase: 2,
    price: 0.05,                // $0.05 per token
    tokenAllocation: 75000000,  // 75M tokens
  },
  {
    phase: 3,
    price: 0.13,                // $0.13 per token
    tokenAllocation: 200000000, // 200M tokens
  }
];

export type TokenPrices = {
  SOL: number;
  USDC: number;
  USDT: number;
  RPT: number;
  lastUpdated: number;
  currentPhase: number;
  tokensSold: number;
  tokensRemaining: number;
  purchaseEnabled: boolean;
  priceQuality?: 'high' | 'medium' | 'low';
};

// Updated type for crypto-only prices
type CryptoOnly = {
  SOL: number;
  USDC: number;
  USDT: number;
  lastUpdated: number;
  purchaseEnabled: boolean;
  priceQuality?: 'high' | 'medium' | 'low';
  status: string;
};

// UPDATED: Use new premium price API instead of direct CoinGecko
export async function getCryptoPrices(): Promise<CryptoOnly | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/live-prices`, { 
      cache: "no-store" 
    });
    
    if (!res.ok) {
      // API returned error - prices unavailable
      console.warn("Premium price API unavailable:", res.status);
      return null;
    }
    
    const data = await res.json();
    
    // Check if purchase is enabled (SOL price available)
    if (!data.purchaseEnabled) {
      console.warn("SOL price unavailable, purchases disabled");
      return null;
    }
    
    return {
      SOL: Number(data.SOL),
      USDC: Number(data.USDC), 
      USDT: Number(data.USDT),
      lastUpdated: data.lastUpdated,
      purchaseEnabled: data.purchaseEnabled,
      priceQuality: data.priceQuality,
      status: data.status
    };
    
  } catch (error) {
    console.error("Failed to fetch premium crypto prices:", error);
    return null;
  }
}

// Function to determine current phase based on TOKENS SOLD 
async function getCurrentPhase(): Promise<{ phase: number; tokensSold: number; tokensRemaining: number }> {
  try {
    /* ===== UNCOMMENT WHEN SMART CONTRACT IS DEPLOYED =====
    const connection = new Connection("https://api.devnet.solana.com", "confirmed");
    const programId = new PublicKey("66ERK8YFS1WFuVnr3WgoGWVUvfQ4qWXy1GVcF3TiExtC");
    
    // Fetch tokens sold from your smart contract
    const saleData = await program.account.tokenSale.fetch(saleAccountPubkey);
    const contractTokensSold = {
      1: saleData.phase1TokensSold || 0,
      2: saleData.phase2TokensSold || 0, 
      3: saleData.phase3TokensSold || 0,
    };
    ===== END COMMENT BLOCK ===== */

    // MOCK DATA - Replace with real contract data that tracks TOKENS SOLD
    const mockTokensSold = {
      1: 25000000,  // Phase 1: 25M tokens sold (100% complete)
      2: 30000000,  // Phase 2: 30M tokens sold (40% of 75M allocation)
      3: 0          // Phase 3: 0 tokens sold (0% complete)
    };

    // Calculate total tokens sold across all phases
    let totalTokensSold = 0;
    let currentPhase = 1;
    
    // Find the current active phase
    for (let phase = 1; phase <= 3; phase++) {
      const config = PHASE_CONFIG[phase - 1];
      const tokensSoldInPhase = mockTokensSold[phase as keyof typeof mockTokensSold] || 0;
      totalTokensSold += tokensSoldInPhase;
      
      // If this phase is not fully sold out, it's the current phase
      if (tokensSoldInPhase < config.tokenAllocation) {
        currentPhase = phase;
        break;
      }
      
      // If we've completed all phases
      if (phase === 3 && tokensSoldInPhase >= config.tokenAllocation) {
        currentPhase = 3; // Stay at phase 3 pricing even when complete
      }
    }

    // Calculate total tokens remaining
    const totalTokensForSale = PHASE_CONFIG.reduce((sum, config) => sum + config.tokenAllocation, 0);
    const tokensRemaining = totalTokensForSale - totalTokensSold;

    return {
      phase: currentPhase,
      tokensSold: totalTokensSold,
      tokensRemaining: Math.max(0, tokensRemaining)
    };
    
  } catch (error) {
    console.error("Failed to determine current phase:", error);
    // Don't return fallback data - let it throw
    throw new Error("Unable to determine current phase");
  }
}

// UPDATED: Main function with proper error handling - NO FALLBACK SOL PRICES
export async function getAllTokenPrices(): Promise<TokenPrices> {
  // Get live crypto prices - this returns null if SOL price unavailable
  const cryptoPrices = await getCryptoPrices();
  
  // CRITICAL: If SOL prices unavailable, throw error (no fallbacks!)
  if (!cryptoPrices) {
    throw new Error("SOL price temporarily unavailable. Purchases disabled for your protection.");
  }
  
  // Get current phase based on tokens sold
  const { phase, tokensSold, tokensRemaining } = await getCurrentPhase();
  const phaseConfig = PHASE_CONFIG.find(config => config.phase === phase) || PHASE_CONFIG[0];
  
  return {
    SOL: cryptoPrices.SOL,
    USDC: cryptoPrices.USDC,
    USDT: cryptoPrices.USDT,
    RPT: phaseConfig.price,
    lastUpdated: cryptoPrices.lastUpdated,
    currentPhase: phase,
    tokensSold,
    tokensRemaining,
    purchaseEnabled: cryptoPrices.purchaseEnabled,
    priceQuality: cryptoPrices.priceQuality
  };
}

// UPDATED: Helper function for RPT price only
export async function getRPTPrice(): Promise<{ price: number; phase: number; tokensSold: number }> {
  const { phase, tokensSold } = await getCurrentPhase();
  const phaseConfig = PHASE_CONFIG.find(config => config.phase === phase) || PHASE_CONFIG[0];
  
  return {
    price: phaseConfig.price,
    phase: phase,
    tokensSold,
  };
}

// UPDATED: Crypto prices only - NO FALLBACK SOL PRICES
export async function getCryptoPricesOnly(): Promise<Omit<TokenPrices, 'RPT' | 'currentPhase' | 'tokensSold' | 'tokensRemaining'> | null> {
  const cryptoPrices = await getCryptoPrices();
  
  // Return null if SOL prices unavailable - NO FALLBACKS
  if (!cryptoPrices) {
    return null;
  }
  
  return {
    SOL: cryptoPrices.SOL,
    USDC: cryptoPrices.USDC,
    USDT: cryptoPrices.USDT,
    lastUpdated: cryptoPrices.lastUpdated,
    purchaseEnabled: cryptoPrices.purchaseEnabled,
    priceQuality: cryptoPrices.priceQuality
  };
}

// Helper function to check if purchases are currently enabled
export async function isPurchaseEnabled(): Promise<{ enabled: boolean; reason?: string; priceQuality?: string }> {
  try {
    const cryptoPrices = await getCryptoPrices();
    
    if (!cryptoPrices) {
      return {
        enabled: false,
        reason: "SOL price feeds are currently unavailable"
      };
    }
    
    return {
      enabled: cryptoPrices.purchaseEnabled,
      priceQuality: cryptoPrices.priceQuality
    };
    
  } catch (error) {
    return {
      enabled: false,
      reason: "Price service temporarily unavailable"
    };
  }
}