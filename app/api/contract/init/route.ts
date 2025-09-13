import { NextRequest, NextResponse } from "next/server";
import { Connection, Keypair, PublicKey, SystemProgram } from "@solana/web3.js";
import { AnchorProvider, Program, BN } from "@coral-xyz/anchor";
import { TOKEN_PROGRAM_ID } from "@solana/spl-token";
import bs58 from "bs58";

import IDL from "@/lib/solana/idl.json";
import { PROGRAM_ID, getCurrentMints, getCurrentPythFeeds } from "@/lib/solana/config";

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization") || "";
    const token = authHeader.replace("Bearer ", "").trim();
    const expectedToken = process.env.ADMIN_INIT_TOKEN;
    if (!expectedToken || token !== expectedToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const rpcUrl = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || "https://api.devnet.solana.com";
    const secret = process.env.ADMIN_KEYPAIR;
    const mintStr = process.env.NEXT_PUBLIC_TOKEN_MINT_ADDRESS;
    const ownersCsv = process.env.MULTISIG_OWNERS || "";
    const thresholdStr = process.env.MULTISIG_THRESHOLD || "2";

    if (!secret) return NextResponse.json({ error: "Missing ADMIN_KEYPAIR" }, { status: 400 });
    if (!mintStr) return NextResponse.json({ error: "Missing NEXT_PUBLIC_TOKEN_MINT_ADDRESS" }, { status: 400 });
    if (!ownersCsv) return NextResponse.json({ error: "Missing MULTISIG_OWNERS" }, { status: 400 });

    const keypairBytes = bs58.decode(secret);
    const authority = Keypair.fromSecretKey(keypairBytes);
    const connection = new Connection(rpcUrl, "processed");

    const wallet = {
      publicKey: authority.publicKey,
      signTransaction: async (tx: any) => {
        tx.partialSign(authority);
        return tx;
      },
      signAllTransactions: async (txs: any[]) => {
        txs.forEach((t) => t.partialSign(authority));
        return txs;
      },
    } as any;

    const provider = new AnchorProvider(connection, wallet, { commitment: "processed" });
    const program = new Program(IDL as any, PROGRAM_ID, provider);

    const mint = new PublicKey(mintStr);
    const multisigOwners = ownersCsv.split(",").map((s) => new PublicKey(s.trim())).filter(Boolean);
    const threshold = parseInt(thresholdStr, 10);

    // Derive PDAs to return helpful info
    const [globalState] = PublicKey.findProgramAddressSync([Buffer.from("global_state")], PROGRAM_ID);
    const [multisig] = PublicKey.findProgramAddressSync([Buffer.from("multisig")], PROGRAM_ID);
    const saleConfigPda = (phase: number) => PublicKey.findProgramAddressSync([Buffer.from("sale_config"), new Uint8Array([phase])], PROGRAM_ID)[0];
    const saleConfigPhase1 = saleConfigPda(1);
    const saleConfigPhase2 = saleConfigPda(2);
    const saleConfigPhase3 = saleConfigPda(3);

    const pyth = getCurrentPythFeeds();
    const mints = getCurrentMints();
    const availableTokens = [mints.USDC!, mints.USDT!];

    const txSig = await program.methods
      .initialize(
        multisigOwners,
        threshold,
        availableTokens as any,
        pyth.SOL_USD!,
        pyth.USDC_USD!,
        (pyth.USDT_USD || pyth.USDC_USD!)!
      )
      .accounts({
        globalState,
        multisig,
        saleConfigPhase1,
        saleConfigPhase2,
        saleConfigPhase3,
        mint,
        programAuthority: PublicKey.findProgramAddressSync([Buffer.from("authority")], PROGRAM_ID)[0],
        authority: authority.publicKey,
        tokenProgram: TOKEN_PROGRAM_ID,
        systemProgram: SystemProgram.programId,
        rent: (await import("@coral-xyz/anchor")).web3.SYSVAR_RENT_PUBKEY,
      })
      .rpc();

    return NextResponse.json({
      ok: true,
      txSig,
      programId: PROGRAM_ID.toBase58(),
      globalState: globalState.toBase58(),
      saleConfigPhase1: saleConfigPhase1.toBase58(),
      saleConfigPhase2: saleConfigPhase2.toBase58(),
      saleConfigPhase3: saleConfigPhase3.toBase58(),
      multisig: multisig.toBase58(),
    });
  } catch (e: any) {
    console.error("Init error:", e);
    return NextResponse.json({ error: e?.message || "Init failed" }, { status: 500 });
  }
}


