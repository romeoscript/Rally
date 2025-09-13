// hooks/use-token-sale-data.ts (READY FOR SMART CONTRACT INTEGRATION)
import { useState, useEffect, useCallback } from 'react';
import { PublicKey } from '@solana/web3.js';
import { useLanguage } from '@/contexts/language-context';
import { connection, PROGRAM_ID } from '@/actions/livePriceAction';
// import { program } from '@/actions/livePriceAction'; // UNCOMMENT WHEN CONTRACT IS DEPLOYED

// Types for our data
interface PhaseData {
  phase: number;
  name: string;
  title: string;
  price: string;
  tokensSold: number;      // Track tokens sold 
  tokenAllocation: number; // Token allocation for this phase
  percentage: number;      // Calculated: (tokensSold/tokenAllocation)*100
  tokens: string;          // From translations
  milestones: string[];    // From translations
  useOfFunds: string[];    // From translations
  isActive: boolean;       // Calculated based on current phase
  isCompleted: boolean;    // Calculated: percentage >= 100
  // Keep raised for display purposes (calculated from tokens sold * price)
  raised: number;
  target: number;
}

interface TokenSaleData {
  phases: PhaseData[];
  totalTokensSold: number;    // Total tokens sold across all phases
  totalTokensForSale: number; // Total tokens available (300M)
  totalRaised: number;        // Calculated from tokens sold
  totalTarget: number;        // Calculated target 
  currentPhase: number;
  runnerPosition: number;     // 0-100 percentage along the track
  loading: boolean;
  error: string | null;
  tokensSold: string;         // Formatted for ticker display
  tokensLeft: string;         // Formatted for ticker display
}

// Static phase configuration - emphasizes token allocation
const PHASE_CONFIG = [
  {
    phase: 1,
    tokenAllocation: 25000000,  // 25M tokens
    price: 0.01,                // $0.01 per token
    target: 250000,             // $250K target (for display)
  },
  {
    phase: 2,
    tokenAllocation: 75000000,  // 75M tokens  
    price: 0.05,                // $0.05 per token
    target: 3750000,            // $3.75M target (for display)
  },
  {
    phase: 3,
    tokenAllocation: 200000000, // 200M tokens
    price: 0.13,                // $0.13 per token
    target: 26000000,           // $26M target (for display)
  }
];

/* ===== UNCOMMENT WHEN SMART CONTRACT IS DEPLOYED =====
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

export const useTokenSaleData = () => {
  const { t } = useLanguage();
  
  const [data, setData] = useState<TokenSaleData>({
    phases: [],
    totalTokensSold: 0,
    totalTokensForSale: 300000000,
    totalRaised: 0,
    totalTarget: 0,
    currentPhase: 1,
    runnerPosition: 0,
    loading: true,
    error: null,
    tokensSold: "0M",
    tokensLeft: "300M"
  });

  const fetchContractData = useCallback(async () => {
    try {
      
      /* ===== UNCOMMENT WHEN SMART CONTRACT IS DEPLOYED =====
      // Fetch REAL tokens sold data from smart contract
      const contractTokensSold: { [key: number]: number } = {};
      
      for (let phase = 1; phase <= 3; phase++) {
        try {
          const saleConfigPDA = getSaleConfigPDA(phase);
          const saleConfigAccount = await program.account.saleConfig.fetch(saleConfigPDA);
          
          // Extract tokens sold from the account
          // NOTE: Adjust this field name based on your actual IDL structure
          contractTokensSold[phase] = Number(saleConfigAccount.tokensSold) || 0;
          
        } catch (error) {
          console.warn(`Phase ${phase} sale config not found or not initialized:`, error);
          contractTokensSold[phase] = 0;
        }
      }

      return contractTokensSold;
      ===== END COMMENT BLOCK ===== */

      // MOCK DATA - DELETE WHEN SMART CONTRACT IS DEPLOYED
      const mockTokensSoldData = {
        1: 25000000,  // Phase 1: 25M tokens sold (100% complete)
        2: 30000000,  // Phase 2: 30M tokens sold (40% of 75M allocation)
        3: 0          // Phase 3: 0 tokens sold (0% complete)
      };

      return mockTokensSoldData;
      // END MOCK DATA
      
    } catch (error) {
      console.error('Error fetching contract data:', error);
      
      /* ===== UNCOMMENT WHEN SMART CONTRACT IS DEPLOYED =====
      // Try to fetch from global state as backup
      try {
        const globalStatePDA = getGlobalStatePDA();
        const globalState = await program.account.globalState.fetch(globalStatePDA);
        
        // If global state has phase breakdown, use it
        // Otherwise, distribute total tokens across phases proportionally
        const totalSold = Number(globalState.totalTokensSold) || 0;
        
        return {
          1: Math.min(totalSold, 25000000),
          2: Math.min(Math.max(0, totalSold - 25000000), 75000000),
          3: Math.max(0, totalSold - 100000000)
        };
      } catch (globalError) {
        console.error('Failed to fetch global state as backup:', globalError);
        throw error;
      }
      ===== END COMMENT BLOCK ===== */
      
      throw error;
    }
  }, []);

  const buildPhaseData = useCallback((contractTokensSold: Record<number, number>): PhaseData[] => {
    return PHASE_CONFIG.map((config) => {
      const tokensSold = contractTokensSold[config.phase] || 0;
      const percentage = Math.min((tokensSold / config.tokenAllocation) * 100, 100);
      const isCompleted = percentage >= 100;
      
      // Calculate raised amount from tokens sold
      const raised = tokensSold * config.price;
      
      // Determine active phase: first incomplete phase where all previous phases are complete
      const previousPhasesComplete = PHASE_CONFIG
        .slice(0, config.phase - 1)
        .every(prevPhase => {
          const prevTokensSold = contractTokensSold[prevPhase.phase] || 0;
          return prevTokensSold >= prevPhase.tokenAllocation;
        });
      const isActive = !isCompleted && previousPhasesComplete;

      // Get phase-specific translations
      const phaseKey = `phase${config.phase}` as 'phase1' | 'phase2' | 'phase3';
      const phaseTranslations = t.landing?.tokenSalePhases?.[phaseKey];

      return {
        phase: config.phase,
        name: phaseTranslations?.name || `Phase ${config.phase}`,
        title: phaseTranslations?.title || `Phase ${config.phase}`,
        price: `$${config.price.toFixed(3)}`,
        tokensSold,
        tokenAllocation: config.tokenAllocation,
        percentage,
        tokens: phaseTranslations?.tokens || `${(config.tokenAllocation / 1000000).toFixed(0)}M RPT tokens`,
        milestones: phaseTranslations?.milestones || [],
        useOfFunds: phaseTranslations?.useOfFunds || [],
        isActive,
        isCompleted,
        raised, // Calculated from tokens sold
        target: config.target,
      };
    });
  }, [t]);

  const calculateCycleData = useCallback((phases: PhaseData[]) => {
    // Calculate total tokens sold across all phases
    const totalTokensSold = phases.reduce((sum, phase) => sum + phase.tokensSold, 0);
    const totalTokensForSale = PHASE_CONFIG.reduce((sum, config) => sum + config.tokenAllocation, 0);
    const tokensRemaining = totalTokensForSale - totalTokensSold;

    return {
      tokensSold: `${(totalTokensSold / 1000000).toFixed(1)}M`,
      tokensLeft: `${(tokensRemaining / 1000000).toFixed(1)}M`,
      totalTokensSold,
      totalTokensForSale
    };
  }, []);

  const fetchTokenSaleData = useCallback(async () => {
    try {
      setData(prev => ({ ...prev, loading: true, error: null }));

      // Fetch real-time data from smart contract (tokens sold, not dollar amounts)
      const contractTokensSold = await fetchContractData();
      
      // Build phase data with translations and contract data
      const phases = buildPhaseData(contractTokensSold);
      
      // Calculate aggregated data
      const totalRaised = phases.reduce((sum, phase) => sum + phase.raised, 0);
      const totalTarget = PHASE_CONFIG.reduce((sum, config) => sum + config.target, 0);
      
      // Find current active phase
      const activePhase = phases.find(p => p.isActive);
      const currentPhase = activePhase?.phase || (phases.every(p => p.isCompleted) ? 3 : 1);
      
      // Calculate runner position based on tokens sold (not dollar amounts)
      const cycleData = calculateCycleData(phases);
      const runnerPosition = cycleData.totalTokensForSale > 0 ? 
        Math.min((cycleData.totalTokensSold / cycleData.totalTokensForSale) * 100, 100) : 0;

      setData({
        phases,
        totalTokensSold: cycleData.totalTokensSold,
        totalTokensForSale: cycleData.totalTokensForSale,
        totalRaised,
        totalTarget,
        currentPhase,
        runnerPosition,
        loading: false,
        error: null,
        tokensSold: cycleData.tokensSold,
        tokensLeft: cycleData.tokensLeft,
      });

    } catch (error) {
      console.error('Token sale data fetch error:', error);
      setData(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch token sale data'
      }));
    }
  }, [buildPhaseData, calculateCycleData, fetchContractData]);

  useEffect(() => {
    fetchTokenSaleData();
  }, [fetchTokenSaleData]);

  return {
    ...data,
    refetch: fetchTokenSaleData
  };
};
