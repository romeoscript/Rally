// lib/services/price-service.ts 
"use server";

import { Connection, PublicKey } from "@solana/web3.js";
import { getAllTokenPrices, getCryptoPricesOnly, isPurchaseEnabled } from "@/actions/livePriceAction";

// Phase configuration for RPT pricing - based on TOKEN ALLOCATION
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

// Setup connection and program (READY FOR WHEN CONTRACT IS DEPLOYED)
const connection = new Connection("https://api.devnet.solana.com", "confirmed");
const PROGRAM_ID = new PublicKey("66ERK8YFS1WFuVnr3WgoGWVUvfQ4qWXy1GVcF3TiExtC");

/* ===== UNCOMMENT WHEN SMART CONTRACT IS DEPLOYED =====
// Create a dummy wallet for read-only operations
const dummyKeypair = Keypair.generate();
const wallet = new Wallet(dummyKeypair);
const provider = new AnchorProvider(connection, wallet, {});
const program = new Program(idl as any, PROGRAM_ID, provider);

// Derive PDA addresses for sale config accounts
function getSaleConfigPDA(phase: number): PublicKey {
  const [pda] = PublicKey.findProgramAddressSync(
    [Buffer.from("sale_config"), Buffer.from([phase])],
    PROGRAM_ID
  );
  return pda;
}

function getGlobalStatePDA(): PublicKey {
  const [pda] = PublicKey.findProgramAddressSync(
    [Buffer.from("global_state")],
    PROGRAM_ID
  );
  return pda;
}
===== END COMMENT BLOCK ===== */

// Function to determine current phase based on TOKENS SOLD 
async function getCurrentPhase(): Promise<{ phase: number; tokensSold: number; tokensRemaining: number }> {
  try {
    /* ===== UNCOMMENT WHEN SMART CONTRACT IS DEPLOYED =====
    // Get all phase sale configs
    const phaseAccounts = await Promise.all([
      program.account.saleConfig.fetch(getSaleConfigPDA(1)),
      program.account.saleConfig.fetch(getSaleConfigPDA(2)),
      program.account.saleConfig.fetch(getSaleConfigPDA(3)),
    ]);
    
    const contractTokensSold = {
      1: Number(phaseAccounts[0].tokensSold) || 0,
      2: Number(phaseAccounts[1].tokensSold) || 0,
      3: Number(phaseAccounts[2].tokensSold) || 0,
    };
    ===== END COMMENT BLOCK ===== */
    
    // MOCK DATA - Replace with real contract data above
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
    // END MOCK DATA

  } catch (error) {
    console.error("Failed to determine current phase:", error);
    
    /* ===== UNCOMMENT WHEN SMART CONTRACT IS DEPLOYED =====
    // Fallback: try to get global state as backup
    try {
      const globalStatePDA = getGlobalStatePDA();
      const globalState = await program.account.globalState.fetch(globalStatePDA);
      
      // Use global state data if available
      return {
        phase: Number(globalState.currentPhase) || 1,
        tokensSold: Number(globalState.totalTokensSold) || 0,
        tokensRemaining: 300000000 - (Number(globalState.totalTokensSold) || 0)
      };
    } catch (globalError) {
      console.error("Failed to fetch global state as fallback:", globalError);
    }
    ===== END COMMENT BLOCK ===== */
    
    // Final fallback
    return {
      phase: 1,
      tokensSold: 0,
      tokensRemaining: 300000000 // 300M total tokens
    };
  }
}

// UPDATED: Main function to get all token prices - NO SOL FALLBACKS
export async function getAllTokenPrices(): Promise<TokenPrices> {
  try {
    // Use the updated getAllTokenPrices from actions
    return await getAllTokenPrices();
  } catch (error) {
    console.error("Failed to fetch token prices:", error);
    
    // CRITICAL: DO NOT return fallback SOL prices
    // Instead, throw the error to disable purchases
    throw new Error("Token prices temporarily unavailable. SOL price feeds are down.");
  }
}

// UPDATED: Helper function to get just the RPT price for current phase
export async function getRPTPrice(): Promise<{ price: number; phase: number; tokensSold: number }> {
  const { phase, tokensSold } = await getCurrentPhase();
  const phaseConfig = PHASE_CONFIG.find(config => config.phase === phase) || PHASE_CONFIG[0];
  
  return {
    price: phaseConfig.price,
    phase: phase,
    tokensSold,
  };
}

// UPDATED: Helper function to get live crypto prices - NO SOL FALLBACKS
export async function getCryptoPricesOnly(): Promise<Omit<TokenPrices, 'RPT' | 'currentPhase' | 'tokensSold' | 'tokensRemaining'> | null> {
  try {
    // Use the updated function from actions that calls premium API
    return await getCryptoPricesOnly();
  } catch (error) {
    console.error("Failed to fetch crypto prices:", error);
    
    // CRITICAL: Return null instead of fallback SOL prices
    // This will disable purchases when SOL prices unavailable
    return null;
  }
}

// NEW: Function to check purchase availability
export async function checkPurchaseAvailability(): Promise<{
  available: boolean;
  reason?: string;
  priceQuality?: string;
  solPrice?: number;
}> {
  try {
    const purchaseStatus = await isPurchaseEnabled();
    
    if (!purchaseStatus.enabled) {
      return {
        available: false,
        reason: purchaseStatus.reason || "Purchases temporarily unavailable"
      };
    }
    
    // Get current prices to include SOL price
    const prices = await getCryptoPricesOnly();
    
    return {
      available: true,
      priceQuality: purchaseStatus.priceQuality,
      solPrice: prices?.SOL
    };
    
  } catch (error) {
    console.error("Error checking purchase availability:", error);
    return {
      available: false,
      reason: "Service temporarily unavailable"
    };
  }
}

// Helper function to get phase details by phase number
export function getPhaseConfig(phase: number) {
  return PHASE_CONFIG.find(config => config.phase === phase) || PHASE_CONFIG[0];
}

// Helper function to get all phase configurations
export function getAllPhaseConfigs() {
  return PHASE_CONFIG;
}

// Export connection and program for other files to use
export { connection, PROGRAM_ID };
/* ===== UNCOMMENT WHEN SMART CONTRACT IS DEPLOYED =====
export { connection, program, PROGRAM_ID };
===== END COMMENT BLOCK ===== */