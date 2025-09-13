// lib/constants.ts (FIXED - NO EXTRA FEES)
// import { getCurrentPhase } from "@/actions/livePriceAction"; // UNCOMMENT WHEN CONTRACT IS DEPLOYED

export const cryptoIcons = {
  SOL: "/icons/solana.svg",
  USDC: "/icons/usdc.svg",
  USDT: "/icons/usdt.svg",
  RPT: "/rt-logo.svg",
};

// Fixed RPT prices per phase - these never change within a phase
export const RPT_PHASE_PRICES = {
  1: 0.01,  // Phase 1: $0.01
  2: 0.05,  // Phase 2: $0.05  
  3: 0.13,  // Phase 3: $0.13
};

// Phase configuration that the helper functions need
const PHASE_CONFIG = [
  {
    phase: 1,
    price: 0.01,
    tokenAllocation: 25000000,
  },
  {
    phase: 2,
    price: 0.05,
    tokenAllocation: 75000000,
  },
  {
    phase: 3,
    price: 0.13,
    tokenAllocation: 200000000,
  }
];

// PURCHASE LIMITS - Based on current mock phase (Phase 2 = $0.05)
const CURRENT_RPT_PRICE = 0.05; // Phase 2 price from mock data
export const RPT_PRICE_USD = CURRENT_RPT_PRICE; // Used by existing components

// Purchase limits for token sale
export const MIN_PURCHASE_USD = 20;     // $20 minimum purchase
export const MAX_PURCHASE_USD = 5000;   // $5000 maximum purchase
export const MIN_RPT = MIN_PURCHASE_USD / CURRENT_RPT_PRICE;   // Min RPT tokens for $20
export const MAX_RPT = MAX_PURCHASE_USD / CURRENT_RPT_PRICE;   // Max RPT tokens for $5000

// Helper function to get phase details by phase number
export function getPhaseConfig(phase: number) {
  return PHASE_CONFIG.find(config => config.phase === phase) || PHASE_CONFIG[0];
}

// Helper function to get all phase configurations
export function getAllPhaseConfigs() {
  return PHASE_CONFIG;
}

// Helper function to get current RPT price based on active phase
export async function getCurrentRPTPrice(): Promise<number> {
  /* ===== UNCOMMENT WHEN SMART CONTRACT IS DEPLOYED =====
  const { phase } = await getCurrentPhase();
  return RPT_PHASE_PRICES[phase as keyof typeof RPT_PHASE_PRICES];
  ===== END COMMENT BLOCK ===== */
  
  // MOCK PHASE - DELETE WHEN SMART CONTRACT IS DEPLOYED
  const mockCurrentPhase = 2; // Phase 2 active based on mock data
  return RPT_PHASE_PRICES[mockCurrentPhase as keyof typeof RPT_PHASE_PRICES];
  // END MOCK PHASE
}

// Helper function to calculate purchase limits based on current phase price
export async function getRPTLimits(): Promise<{ MIN_RPT: number; MAX_RPT: number }> {
  const currentRPTPrice = await getCurrentRPTPrice();
  return {
    MIN_RPT: MIN_PURCHASE_USD / currentRPTPrice,    // $20 minimum / current RPT price
    MAX_RPT: MAX_PURCHASE_USD / currentRPTPrice,    // $5000 maximum / current RPT price
  };
}
