"use client";
import { useEffect, useMemo, useState } from "react";
import { Connection, PublicKey } from "@solana/web3.js";
import { getGlobalStatePDA } from "@/lib/solana/program";
import InitializeContractButton from "@/components/solana/InitializeContractButton";
import { BorshAccountsCoder } from "@coral-xyz/anchor";
import IDL from "@/lib/solana/idl.json";

export function ContractInitGate() {
  const [needsInit, setNeedsInit] = useState<boolean | null>(null);
  const rpcUrl = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || "https://api.devnet.solana.com";
  const connection = useMemo(() => new Connection(rpcUrl, "processed"), [rpcUrl]);

  useEffect(() => {
    (async () => {
      try {
        const [globalState] = getGlobalStatePDA();
        console.log("[ContractInitGate] RPC:", rpcUrl);
        console.log("[ContractInitGate] GlobalState PDA:", globalState.toBase58());
        const info = await connection.getAccountInfo(globalState);
        console.log("[ContractInitGate] GlobalState exists:", Boolean(info));

        if (info?.data) {
          try {
            const coder = new BorshAccountsCoder(IDL as any);
            const decoded: any = coder.decode("GlobalState", info.data);
            const toPub = (buf?: Uint8Array) => {
              try { return buf ? new PublicKey(buf).toBase58() : null; } catch { return null; }
            };
            console.group("[ContractInitGate] GlobalState details");
            console.log("authority:", toPub(decoded.authority));
            console.log("mint:", toPub(decoded.mint));
            console.log("treasury_wallet:", toPub(decoded.treasury_wallet));
            console.log("current_sale_phase:", decoded.current_sale_phase);
            console.log("is_paused:", decoded.is_paused);
            console.log("is_platform_launched:", decoded.is_platform_launched);
            console.log("distribution_started:", decoded.distribution_started);
            console.log("creation_timestamp:", decoded.creation_timestamp?.toString?.());
            console.log("sale_termination_timestamp:", decoded.sale_termination_timestamp?.toString?.());
            console.log("sale_ended_timestamp:", decoded.sale_ended_timestamp?.toString?.());
            console.log("distribution_end_timestamp:", decoded.distribution_end_timestamp?.toString?.());
            console.groupEnd();
          } catch (e) {
            console.warn("[ContractInitGate] Failed to decode GlobalState:", e);
          }
        }
        setNeedsInit(!info);
      } catch {
        console.warn("[ContractInitGate] Error checking contract status; assuming uninitialized");
        setNeedsInit(true);
      }
    })();
  }, [connection]);

  if (needsInit !== true) return null;

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 9999,
      display: "flex",
      justifyContent: "center",
      padding: "10px",
      background: "rgba(0,0,0,0.6)",
      backdropFilter: "blur(6px)",
    }}>
      <InitializeContractButton />
    </div>
  );
}


