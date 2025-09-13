import { Program, AnchorProvider, web3, BN } from "@coral-xyz/anchor";
import { Connection, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddress } from "@solana/spl-token";
// Avoid strict wallet typing; we'll accept any signer interface
import { PROGRAM_ID, TREASURY_WALLET, getCurrentMints, getCurrentPythFeeds } from "./config";
import IDL from "./idl.json";

export type RallypointProgram = any;

export function getProgram(connection: Connection, wallet: any): RallypointProgram {
  if (!connection) throw new Error("Connection is required");
  if (!wallet) throw new Error("Wallet is required");
  if (!wallet.publicKey) throw new Error("Wallet must have publicKey");
  if (!PROGRAM_ID) throw new Error("PROGRAM_ID is not defined");
  
  try {
    const provider: any = new AnchorProvider(connection as any, wallet as any, {
      commitment: "processed",
    });
    
    // Create a clean IDL object to avoid any potential issues
    const cleanIdl = {
      ...IDL,
      address: PROGRAM_ID.toString()
    };
    
    // @ts-ignore - relax generic typing for runtime
    const program: any = new Program(cleanIdl as any, provider as any);
    return program as RallypointProgram;
  } catch (error) {
    console.error("Error creating program:", error);
    console.error("IDL keys:", Object.keys(IDL));
    console.error("PROGRAM_ID:", PROGRAM_ID?.toString());
    console.error("Connection:", !!connection);
    console.error("Wallet publicKey:", wallet?.publicKey?.toString());
    throw error;
  }
}

// PDA Derivation Helpers - Match the actual smart contract seeds
export function getGlobalStatePDA(): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [Buffer.from("global_state")],
    PROGRAM_ID
  );
}

export function getProgramAuthorityPDA(): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [Buffer.from("authority")],
    PROGRAM_ID
  );
}

export function getSaleConfigPDA(phase: number): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [Buffer.from("sale_config"), new Uint8Array([phase])],
    PROGRAM_ID
  );
}

export function getMultisigPDA(): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [Buffer.from("multisig")],
    PROGRAM_ID
  );
}

export function getParticipantPDA(buyer: PublicKey): [PublicKey, number] {
  return PublicKey.findProgramAddressSync(
    [Buffer.from("participant"), buyer.toBuffer()],
    PROGRAM_ID
  );
}

// Build all sale config PDAs (the contract expects all 3 phases)
function getAllSaleConfigPDAs() {
  const [saleConfigPhase1] = getSaleConfigPDA(1);
  const [saleConfigPhase2] = getSaleConfigPDA(2);
  const [saleConfigPhase3] = getSaleConfigPDA(3);
  
  return {
    saleConfigPhase1,
    saleConfigPhase2,
    saleConfigPhase3,
  };
}

// Purchase with SOL - matches actual smart contract structure
export async function purchaseWithSol(
  program: RallypointProgram,
  buyer: PublicKey,
  phase: number,
  amountLamports: number
) {
  const [globalState] = getGlobalStatePDA();
  const [participant] = getParticipantPDA(buyer);
  const { saleConfigPhase1, saleConfigPhase2, saleConfigPhase3 } = getAllSaleConfigPDAs();
  const pythFeeds = getCurrentPythFeeds();
  if (!TREASURY_WALLET) throw new Error("Missing NEXT_PUBLIC_TREASURY_WALLET");

  return program.methods
    .purchaseTokensWithSol(phase, new BN(amountLamports))
    .accounts({
      // All three sale config phases (required by smart contract)
      saleConfigPhase1,
      saleConfigPhase2,
      saleConfigPhase3,
      
      // Core accounts
      globalState,
      buyer,
      treasuryWallet: TREASURY_WALLET,
      participant,
      
      // Pyth price update account for SOL/USD
      priceUpdate: pythFeeds.SOL_USD!,
      
      // System program
      systemProgram: SystemProgram.programId,
    })
    .rpc();
}

// Purchase with Token (USDC/USDT) - matches actual smart contract structure  
export async function purchaseWithToken(
  program: RallypointProgram,
  buyer: PublicKey,
  paymentMint: PublicKey,
  phase: number,
  amountTokens: number,
  payOption: "Usdc" | "Usdt"
) {
  const [globalState] = getGlobalStatePDA();
  const [programAuthority] = getProgramAuthorityPDA();
  const [participant] = getParticipantPDA(buyer);
  const { saleConfigPhase1, saleConfigPhase2, saleConfigPhase3 } = getAllSaleConfigPDAs();

  // Get token accounts for the payment mint (USDC or USDT)
  const buyerTokenAccount = await getAssociatedTokenAddress(paymentMint, buyer);
  if (!TREASURY_WALLET) throw new Error("Missing NEXT_PUBLIC_TREASURY_WALLET");

  return program.methods
    .purchaseTokensWithToken(
      phase, 
      new BN(amountTokens), 
      // pay option enum is lower-case in IDL TS
      { [payOption.toLowerCase() as "usdc" | "usdt"]: {} }
    )
    .accounts({
      // All three sale config phases (required by smart contract)
      saleConfigPhase1,
      saleConfigPhase2,
      saleConfigPhase3,
      
      // Payment token accounts
      mint: paymentMint,
      buyerTokenAccount,
      treasuryWallet: TREASURY_WALLET,
      
      // Core accounts
      globalState,
      buyer,
      programAuthority,
      participant,
      // Programs
      tokenProgram: TOKEN_PROGRAM_ID,
      associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
      systemProgram: SystemProgram.programId,
    })
    .rpc();
}

// Unsigned Transaction builders (for external signers like Reown/AppKit)
export async function buildPurchaseWithSolTx(
  program: RallypointProgram,
  buyer: PublicKey,
  treasuryWallet: PublicKey,
  phase: number,
  amountLamports: number
): Promise<Transaction> {
  const [globalState] = getGlobalStatePDA();
  const [participant] = getParticipantPDA(buyer);
  const { saleConfigPhase1, saleConfigPhase2, saleConfigPhase3 } = getAllSaleConfigPDAs();
  const pythFeeds = getCurrentPythFeeds();

  console.log("[buildPurchaseWithSolTx] Building transaction with accounts:", {
    buyer: buyer.toBase58(),
    treasuryWallet: treasuryWallet.toBase58(),
    globalState: globalState.toBase58(),
    participant: participant.toBase58(),
    saleConfigPhase1: saleConfigPhase1.toBase58(),
    saleConfigPhase2: saleConfigPhase2.toBase58(),
    saleConfigPhase3: saleConfigPhase3.toBase58(),
    priceUpdate: pythFeeds.SOL_USD?.toBase58(),
    phase,
    amountLamports,
  });

  return program.methods
    .purchaseTokensWithSol(phase, new BN(amountLamports))
    .accounts({
      saleConfigPhase1,
      saleConfigPhase2,
      saleConfigPhase3,
      globalState,
      buyer,
      treasuryWallet,
      participant,
      priceUpdate: pythFeeds.SOL_USD!,
      systemProgram: SystemProgram.programId,
    })
    .transaction();
}

export async function buildPurchaseWithTokenTx(
  program: RallypointProgram,
  buyer: PublicKey,
  treasuryWallet: PublicKey,
  paymentMint: PublicKey,
  phase: number,
  amountTokens: number,
  payOption: "Usdc" | "Usdt"
): Promise<Transaction> {
  const [globalState] = getGlobalStatePDA();
  const [programAuthority] = getProgramAuthorityPDA();
  const [participant] = getParticipantPDA(buyer);
  const { saleConfigPhase1, saleConfigPhase2, saleConfigPhase3 } = getAllSaleConfigPDAs();

  const buyerTokenAccount = await getAssociatedTokenAddress(paymentMint, buyer);

  console.log("[buildPurchaseWithTokenTx] Building transaction with accounts:", {
    buyer: buyer.toBase58(),
    treasuryWallet: treasuryWallet.toBase58(),
    paymentMint: paymentMint.toBase58(),
    buyerTokenAccount: buyerTokenAccount.toBase58(),
    globalState: globalState.toBase58(),
    programAuthority: programAuthority.toBase58(),
    participant: participant.toBase58(),
    saleConfigPhase1: saleConfigPhase1.toBase58(),
    saleConfigPhase2: saleConfigPhase2.toBase58(),
    saleConfigPhase3: saleConfigPhase3.toBase58(),
    phase,
    amountTokens,
    payOption,
  });

  return program.methods
    .purchaseTokensWithToken(
      phase,
      new BN(amountTokens),
      { [payOption.toLowerCase() as "usdc" | "usdt"]: {} }
    )
    .accounts({
      saleConfigPhase1,
      saleConfigPhase2,
      saleConfigPhase3,
      mint: paymentMint,
      buyerTokenAccount,
      treasuryWallet,
      globalState,
      buyer,
      programAuthority,
      participant,
      tokenProgram: TOKEN_PROGRAM_ID,
      associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
      systemProgram: SystemProgram.programId,
    })
    .transaction();
}

// Fetch treasury wallet from global state
export async function getTreasuryWallet(program: RallypointProgram): Promise<PublicKey> {
  const [globalState] = getGlobalStatePDA();
  const globalStateAccount = await program.account.globalState.fetch(globalState);
  return globalStateAccount.treasuryWallet;
}

// Initialize the program (admin only)
export async function initializeProgram(
  program: RallypointProgram,
  authority: PublicKey,
  mint: PublicKey,
  multisigOwners: PublicKey[],
  threshold: number
) {
  const [globalState] = getGlobalStatePDA();
  const [multisig] = getMultisigPDA();
  const [programAuthority] = getProgramAuthorityPDA();
  const { saleConfigPhase1, saleConfigPhase2, saleConfigPhase3 } = getAllSaleConfigPDAs();
  const pythFeeds = getCurrentPythFeeds();
  const mints = getCurrentMints();
  
  // Available payment tokens [USDC, USDT]
  const availableTokens = [mints.USDC!, mints.USDT!];

  return program.methods
    .initialize(
      multisigOwners,
      threshold,
      availableTokens,
      pythFeeds.SOL_USD!,   // SOL/USD Pyth feed
      pythFeeds.USDC_USD!,  // USDC/USD Pyth feed  
      pythFeeds.USDT_USD || pythFeeds.USDC_USD! // USDT/USD Pyth feed (with fallback)
    )
    .accounts({
      globalState,
      multisig,
      saleConfigPhase1,
      saleConfigPhase2,
      saleConfigPhase3,
      mint,
      programAuthority,
      authority,
      tokenProgram: TOKEN_PROGRAM_ID,
      systemProgram: SystemProgram.programId,
      rent: web3.SYSVAR_RENT_PUBKEY,
    })
    .rpc();
}

// Utility functions
export function calculateTokenAmount(usdAmount: number, tokenPriceUsd: number): number {
  return Math.floor(usdAmount / tokenPriceUsd);
}

export function solToUsd(solAmount: number, solPrice: number): number {
  return solAmount * solPrice;
}