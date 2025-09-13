import { PublicKey } from "@solana/web3.js";
import IDL from "./idl.json";

type Cluster = "devnet" | "mainnet";
export const CLUSTER = ((process.env.NEXT_PUBLIC_SOLANA_CLUSTER ?? "devnet") as Cluster);

// Deployed program ID (source of truth = generated IDL)
export const PROGRAM_ID = (() => {
  const fromIdl = (IDL as any)?.address as string | undefined;
  if (!fromIdl) throw new Error("Missing program id: ensure lib/solana/idl.json has an 'address' field");
  return new PublicKey(fromIdl);
})();

// Treasury wallet (program receives funds here)
export const TREASURY_WALLET: PublicKey | null = (() => {
  const v = process.env.NEXT_PUBLIC_TREASURY_WALLET ?? null;
  return v ? new PublicKey(v) : null;
})();

// --- Token mints by cluster (as strings) ---
const MINT_ADDRS = {
  devnet: {
    SOL: null as const,
    USDC: "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU",
    USDT: "EJwZgeZrdC8TXTQbQBoL6bfuAnFUUy1PVCMB4DYPzVaS",
    RPT: process.env.NEXT_PUBLIC_TOKEN_MINT_ADDRESS || "11111111111111111111111111111111",
  },
  mainnet: {
    SOL: null as const,
    USDC: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
    USDT: "Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB",
    RPT: process.env.NEXT_PUBLIC_MAINNET_RPT_MINT || "11111111111111111111111111111111",
  },
} as const;

// --- Pyth price feeds by cluster (as strings) ---
const PYTH_ADDRS = {
  devnet: {
    SOL_USD:  "J83w4HKfqxwcq3BEMMkPFSppX3gqekLyLJBexebFVkix",
    USDC_USD: "5SSkXsEKQepHHAewytPVwdej4epN1nxgLVM84L4KXgy7",
    USDT_USD: "8sqh64b8Yg5GZqgYKfJz4ASDYwbY7F6sP6i4n7W5L2bC",
  },
  mainnet: {
    SOL_USD:  "H6ARHf6YXhGYeQfUzQNGk6rDNnLBQKrenN712K4AQJEG",
    USDC_USD: "Gnt27xtC473ZT2Mw5u8wZ68Z3gULkSTb5DuxJy7eJotD",
    // Leave empty until you confirm the correct mainnet USDT/USD feed.
    USDT_USD: "",
  },
} as const;
 
// --- Safe constructor: only builds PublicKey for the active cluster ---
function toPk(label: string, v: string | null) {
  if (!v) return null;
  try {
    return new PublicKey(v);
  } catch {
    throw new Error(`Invalid public key for ${label}: "${v}"`);
  }
}

// Public helpers you’ll import elsewhere
export const getCurrentMints = () => {
  const a = MINT_ADDRS[CLUSTER];
  return {
    SOL: a.SOL,
    USDC: toPk("MINT.USDC", a.USDC),
    USDT: toPk("MINT.USDT", a.USDT),
    RPT:  toPk("MINT.RPT",  a.RPT),
  } as const;
};

export const getCurrentPythFeeds = () => {
  const a = PYTH_ADDRS[CLUSTER];
  return {
    SOL_USD:  toPk("PYTH.SOL_USD",  a.SOL_USD),
    USDC_USD: toPk("PYTH.USDC_USD", a.USDC_USD),
    USDT_USD: a.USDT_USD ? toPk("PYTH.USDT_USD", a.USDT_USD) : null,
  } as const;
};

// RPT sale constants
export const RPT_PRICE_USD = 0.01; // Phase 1 price
export const MIN_RPT = 2000;       // $20 minimum (in RPT units at $0.01 => 2,000 RPT)
export const MAX_RPT = 500000;     // $5,000 maximum per wallet (at $0.01 => 500,000 RPT)
