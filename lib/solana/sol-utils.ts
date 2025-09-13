// lib/solana/sol-utils.ts
import { Connection, PublicKey } from "@solana/web3.js";
import {
  getAssociatedTokenAddress,
  getAccount,
  TOKEN_PROGRAM_ID,
  ASSOCIATED_TOKEN_PROGRAM_ID,
} from "@solana/spl-token";
// import { getAllTokenPrices } from "@/actions/livePriceAction"; // UNCOMMENT WHEN CONTRACT IS DEPLOYED

const RPC_ENDPOINT = "https://api.devnet.solana.com";
const connection = new Connection(RPC_ENDPOINT, "confirmed");

const TOKEN_MINTS = {
  SOL: null,
  USDC: new PublicKey("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"),
  USDT: new PublicKey("Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB"),
  RPT: new PublicKey("AD9ccYjhcUUGpztSHkoB8eBHUwjTuzCEhF8XeTWnETpP"),
};

const TOKEN_DECIMALS = {
  SOL: 9,
  USDC: 6,
  USDT: 6,
  RPT: 2,
};

export async function getWalletBalances(
  walletAddress: string,
): Promise<{ symbol: string; balance: string; value: string }[]> {
  try {
    const publicKey = new PublicKey(walletAddress);
    const balances: { symbol: string; balance: string; value: string }[] = [];

    // MOCK PRICES - DELETE WHEN SMART CONTRACT IS DEPLOYED
    const tokenPrices = {
      SOL: 145.0,  // Use live price from your existing livePriceAction
      USDC: 1.0,
      USDT: 1.0,
      RPT: 0.05,   // Phase 2 price based on mock data
    };
    // END MOCK PRICES

    /* ===== UNCOMMENT WHEN SMART CONTRACT IS DEPLOYED =====
    // Get live token prices
    const tokenPrices = await getAllTokenPrices();
    ===== END COMMENT BLOCK ===== */

    // Get SOL balance
    const solBalance = await connection.getBalance(publicKey);
    const solBalanceFormatted = (solBalance / 10 ** TOKEN_DECIMALS.SOL).toFixed(2);
    balances.push({
      symbol: "SOL",
      balance: solBalanceFormatted,
      value: `$${((solBalance / 10 ** TOKEN_DECIMALS.SOL) * tokenPrices.SOL).toFixed(2)}`,
    });

    // Get token balances for USDC, USDT, RPT
    for (const [symbol, mint] of Object.entries(TOKEN_MINTS)) {
      if (symbol === "SOL") continue;
      
      try {
        const tokenAccount = await getAssociatedTokenAddress(
          mint!,
          publicKey,
          false,
          TOKEN_PROGRAM_ID,
          ASSOCIATED_TOKEN_PROGRAM_ID,
        );
        const accountInfo = await getAccount(connection, tokenAccount);
        const balance =
          Number(accountInfo.amount) /
          10 ** TOKEN_DECIMALS[symbol as keyof typeof TOKEN_DECIMALS];
        const balanceFormatted = balance.toFixed(2);
        
        // Get price for this token
        const tokenPrice = tokenPrices[symbol as keyof typeof tokenPrices] as number;
        
        balances.push({
          symbol,
          balance: balanceFormatted,
          value: `$${(balance * tokenPrice).toFixed(2)}`,
        });
      } catch (error) {
        console.warn(`Failed to fetch ${symbol} balance:`, error);
        balances.push({
          symbol,
          balance: "0.00",
          value: "$0.00",
        });
      }
    }

    return balances;
  } catch (error) {
    console.error("Error fetching wallet balances:", error);
    return [];
  }
}
