"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useAppKitAccount, useAppKit } from "@reown/appkit/react";
import { Connection, LAMPORTS_PER_SOL, PublicKey, SystemProgram } from "@solana/web3.js";
import { BN, Wallet } from "@coral-xyz/anchor";
import { getProgram, getTreasuryWallet, getGlobalStatePDA, getSaleConfigPDA, getParticipantPDA } from "@/lib/solana/program";
import { getCurrentMints } from "@/lib/solana/config";
import { getAssociatedTokenAddress, TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { HermesClient } from "@pythnetwork/hermes-client/lib/HermesClient";
import { PythSolanaReceiver } from "@pythnetwork/pyth-solana-receiver/lib/PythSolanaReceiver";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

type PayMethod = "SOL" | "USDC" | "USDT";

export default function BuyModal({ isOpen, onClose }: Props) {
  const { address, isConnected } = useAppKitAccount();
  const [amount, setAmount] = useState<string>("");
  const [payMethod, setPayMethod] = useState<PayMethod>("SOL");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastTransactionHash, setLastTransactionHash] = useState<string | null>(null);

  const rpcUrl = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || "https://api.devnet.solana.com";
  const connection = useMemo(
    () => new Connection(rpcUrl, { commitment: "processed" }),
    [rpcUrl]
  );

  if (!isOpen) return null;

  const handlePurchase = async () => {
    try {
      console.log("[BuyModal] handlePurchase start", {
        isConnected,
        address,
        rpcUrl,
        payMethod,
        amount,
        lastTransactionHash,
      });

      if (!isConnected || !address) {
        toast.error("Connect your wallet first");
        return;
      }

      const numericAmount = Number(amount);
      if (!numericAmount || numericAmount <= 0) {
        toast.error("Enter a valid amount");
        return;
      }

      // Prevent duplicate submissions
      if (isSubmitting) {
        console.log("[BuyModal] Already submitting, ignoring duplicate request");
        return;
      }

      setIsSubmitting(true);

      // Use AppKit wallet directly since that's what the user actually connected
      const actualBuyerAddress = address;
      const actualBuyerPublicKey = new PublicKey(address);

      // Get the signing provider - try multiple sources
      let provider = null;
      
      // Try to get the provider from the connected wallet
      if ((window as any).solflare && (window as any).solflare.isConnected) {
        provider = (window as any).solflare;
     
      } else if ((window as any).solana && (window as any).solana.isConnected) {
        provider = (window as any).solana;
      } else {
        // Fallback to window.solana
        provider = (window as any).solana;
        
      }
      
      if (!provider) throw new Error("No wallet provider found");

      const buyerBalance = await connection.getBalance(new PublicKey(actualBuyerAddress));
     
      if (buyerBalance < 5000) { // Minimum 0.000005 SOL for fees
        throw new Error("Insufficient SOL balance for transaction fees. Please ensure you have at least 0.000005 SOL.");
      }

      // Create a proper Anchor wallet interface using the actual connected address
      const anchorWallet = {
        publicKey: new PublicKey(actualBuyerAddress),
        signTransaction: async (tx: any) => {
          // This won't be called since we're building unsigned transactions
          throw new Error("signTransaction not implemented - using external signing");
        },
        signAllTransactions: async (txs: any[]) => {
          // This won't be called since we're building unsigned transactions  
          throw new Error("signAllTransactions not implemented - using external signing");
        },
      };
      const program = getProgram(connection, anchorWallet);
      const phase = 1; // TODO: read from on-chain global_state if needed

      console.log("[BuyModal] Program initialized", {
        programId: (program as any)?.programId?.toBase58?.() || "unknown",
        buyer: actualBuyerAddress,
        phase,
      });

      // Check if contract is initialized first
      const [globalState] = getGlobalStatePDA();
      const globalStateInfo = await connection.getAccountInfo(globalState);
      console.log("[BuyModal] Contract initialization check:", {
        globalStateExists: Boolean(globalStateInfo),
        globalStateAddress: globalState.toBase58()
      });
      
      if (!globalStateInfo) {
        console.warn("[BuyModal] Smart contract not initialized, showing helpful message");
        toast.error("Smart contract is not initialized. Please contact the team to initialize the contract first.");
        return;
      }

      // Fetch treasury wallet from smart contract
      const treasuryWallet = await getTreasuryWallet(program);
      console.log("[BuyModal] Treasury wallet fetched", {
        treasuryWallet: treasuryWallet?.toBase58?.() || String(treasuryWallet),
      });

      // Pyth configuration - using pyth-solana-receiver-sdk approach (exactly like the test)
      const SOL_USD_FEED_ID = "0xef0d8b6fda2ceba41da15d4095d1da392a0d2f8ed0c6c7bc0f4cfac8c280b56d"; // SOL/USD feed ID

      if (payMethod === "SOL") {
        const lamports = Math.floor(numericAmount * LAMPORTS_PER_SOL);
        console.log("[BuyModal] Building SOL purchase tx with Pyth", { 
          amount: numericAmount,
          lamports,
          buyer: actualBuyerAddress,
        });
        
        // Use the exact same pattern as the test with full Pyth integration
        console.log("[BuyModal] Implementing full Pyth integration like the test");
        
        // Create a proper wallet interface that handles external signing
        const externalWallet = {
          publicKey: actualBuyerPublicKey,
          signTransaction: async (tx: any) => {
            // Use the external wallet provider to sign
            return await provider.signTransaction(tx);
          },
          signAllTransactions: async (txs: any[]) => {
            // Use the external wallet provider to sign all transactions
            return await provider.signAllTransactions(txs);
          }
        };
        
        const pythSolanaReceiver = new PythSolanaReceiver({ 
          connection: connection, 
          wallet: externalWallet as any
        });
        
        // Get price updates from Hermes (exactly like the test)
        const priceServiceConnection = new HermesClient(
          "https://hermes.pyth.network/",
          {}
        );
        
        console.log("[BuyModal] Fetching price updates for feed:", SOL_USD_FEED_ID);
        const priceUpdateData = (
          await priceServiceConnection.getLatestPriceUpdates(
            [SOL_USD_FEED_ID],
            { encoding: "base64" }
          )
        ).binary.data;
        
        console.log("[BuyModal] Retrieved price update data, length:", priceUpdateData.length);
        
        // Use the transaction builder pattern to combine price updates and purchase (exactly like the test)
        const transactionBuilder = pythSolanaReceiver.newTransactionBuilder({
          closeUpdateAccounts: false,
        });
        
        await transactionBuilder.addPostPriceUpdates(priceUpdateData);
        
        await transactionBuilder.addPriceConsumerInstructions(
          async (getPriceUpdateAccount: (priceFeedId: string) => PublicKey) => {
            // Get the price update account for SOL/USD
            const priceUpdateAccount = getPriceUpdateAccount(SOL_USD_FEED_ID);
            
            // Get participant PDA
            const [participantPda] = getParticipantPDA(new PublicKey(actualBuyerAddress));
            
            // Create the purchase instruction (exactly like the test)
            const purchaseInstruction = await program.methods
              .purchaseTokensWithSol(phase, new BN(lamports))
              .accounts({
                buyer: new PublicKey(actualBuyerAddress),
                treasuryWallet: treasuryWallet,
                globalState: getGlobalStatePDA()[0],
                saleConfigPhase1: getSaleConfigPDA(1)[0],
                saleConfigPhase2: getSaleConfigPDA(2)[0],
                saleConfigPhase3: getSaleConfigPDA(3)[0],
                priceUpdate: priceUpdateAccount,
                participant: participantPda,
                systemProgram: SystemProgram.programId,
              })
              .instruction();
            
            // Return in the correct InstructionWithEphemeralSigners format (exactly like the test)
            return [{
              instruction: purchaseInstruction,
              signers: [] 
            }];
          }
        );
        

        const transactions = await transactionBuilder.buildVersionedTransactions({
          computeUnitPriceMicroLamports: 100000,
          
        });
        
        console.log("[BuyModal] Sending combined price update and purchase transaction...");

        console.log(transactions, "transactions")
        //Send via provider to handle versioned transactions correctly
        const txResults = await pythSolanaReceiver.provider.sendAll(transactions, {
          skipPreflight: true,
          // commitment: 'confirmed',
        });

      //  const txResults =  await pythSolanaReceiver.provider.sendAll(
      //     await transactionBuilder.buildVersionedTransactions({
      //       computeUnitPriceMicroLamports: 50000,
      //     }),
      //     { skipPreflight: true }
      //   );

        console.log("[BuyModal] SOL purchase successful:", txResults);
        
        // Store transaction hash for deduplication
        if (txResults && txResults.length > 0) {
          setLastTransactionHash(txResults[0]);
        }
        
        toast.success(`Purchase submitted with ${payMethod}`);
        onClose();
        return; // Exit early for SOL purchases
        
      } else {
        // Token purchases (simpler, no Pyth needed)
        const mints = getCurrentMints();
        const mint: PublicKey | null = payMethod === "USDC" ? mints.USDC : mints.USDT;
        if (!mint) throw new Error("Missing payment mint");
        const tokens = Math.floor(numericAmount * 10 ** 6);
        console.log("[BuyModal] Building Token purchase tx", {
          mint: mint.toBase58(),
          tokens,
          payOption: payMethod === "USDC" ? "Usdc" : "Usdt",
          buyer: actualBuyerAddress,
        });
        
        // Use direct program method call like in the tests
        const [globalState] = getGlobalStatePDA();
        const [saleConfigPhase1] = getSaleConfigPDA(1);
        const [saleConfigPhase2] = getSaleConfigPDA(2);
        const [saleConfigPhase3] = getSaleConfigPDA(3);
        const [participant] = getParticipantPDA(new PublicKey(actualBuyerAddress));
        const buyerTokenAccount = await getAssociatedTokenAddress(mint, new PublicKey(actualBuyerAddress));
        
        const tx = await program.methods
          .purchaseTokensWithToken(
            phase,
            new BN(tokens),
            { [payMethod.toLowerCase() as "usdc" | "usdt"]: {} }
          )
          .accounts({
            buyer: new PublicKey(actualBuyerAddress),
            buyerTokenAccount: buyerTokenAccount,
            treasuryWallet: treasuryWallet,
            globalState: globalState,
            saleConfigPhase1: saleConfigPhase1,
            saleConfigPhase2: saleConfigPhase2,
            saleConfigPhase3: saleConfigPhase3,
            mint: mint,
            priceUpdate: PublicKey.default, // Not used for token purchases but required
            tokenProgram: TOKEN_PROGRAM_ID,
            associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
            systemProgram: SystemProgram.programId,
          })
          .transaction();
          
        // For token purchases, we still need to sign and send manually
        console.log("[BuyModal] Requesting signature from wallet for token purchase...");
        
        // Add retry logic for token purchases
        let retryCount = 0;
        const maxRetries = 3;
        let sig: string;
        
        while (retryCount < maxRetries) {
          try {
            // Get fresh blockhash for each attempt
            const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash();
            tx.recentBlockhash = blockhash;
            tx.feePayer = new PublicKey(actualBuyerAddress);

            // Log transaction details before signing
            console.log(`[BuyModal] Token transaction attempt ${retryCount + 1} details:`, {
              feePayer: tx.feePayer?.toBase58?.(),
              recentBlockhash: tx.recentBlockhash,
              numInstructions: tx.instructions.length,
              instructions: tx.instructions.map((ix: any, i: number) => ({
                index: i,
                programId: ix.programId.toBase58(),
                keys: ix.keys.map((k: any) => ({
                  pubkey: k.pubkey.toBase58(),
                  isSigner: k.isSigner,
                  isWritable: k.isWritable
                }))
              }))
            });

            const signed = await provider.signTransaction(tx);
            console.log("[BuyModal] Token transaction signed successfully");
            
            sig = await connection.sendRawTransaction(signed.serialize(), {
              skipPreflight: false,
              maxRetries: 0 // Disable automatic retries
            });
            console.log("[BuyModal] Token transaction submitted", { signature: sig });
            
            await connection.confirmTransaction(sig, "confirmed");
            
            console.log("[BuyModal] Token transaction confirmed", { signature: sig });
            
            // Store transaction hash for deduplication
            setLastTransactionHash(sig);
            break; // Success, exit retry loop
            
          } catch (retryError: any) {
            retryCount++;
            console.warn(`[BuyModal] Token transaction attempt ${retryCount} failed:`, retryError.message);
            
            if (retryCount >= maxRetries) {
              throw retryError; 
            }

            await new Promise(resolve => setTimeout(resolve, 1000 * retryCount));
          }
        }

        toast.success(`Purchase submitted with ${payMethod}`);
        onClose();
        return; 
      }

      // This code is now handled above in the SOL/token specific sections
    } catch (err: any) {
      console.error("[BuyModal] Purchase failed:", err?.message || err);
      if (err?.stack) console.error(err.stack);
      toast.error(err?.message || "Purchase failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="relative max-w-md w-full bg-[#1A1D2E] border border-[#323232] rounded-xl shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-[#323232]">
          <h2 className="text-xl font-bold text-white">Buy RPT</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">✕</button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <Label className="text-white">Payment Method</Label>
            <Select value={payMethod} onValueChange={(v: PayMethod) => setPayMethod(v)}>
              <SelectTrigger className="bg-[#252837] border-[#323232] text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1A1D2E] border-[#323232]">
                <SelectItem value="SOL" className="text-white">SOL</SelectItem>
                <SelectItem value="USDC" className="text-white">USDC</SelectItem>
                <SelectItem value="USDT" className="text-white">USDT</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount" className="text-white">Amount</Label>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-[#252837] border-[#323232] text-white"
            />
          </div>

          <Button
            onClick={handlePurchase}
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] text-black font-bold px-6 py-3 rounded-lg hover:scale-105 transition-all disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : `Buy with ${payMethod}`}
          </Button>
        </div>
      </div>
    </div>
  );
}