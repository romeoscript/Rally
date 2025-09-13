"use client";
import { useMemo, useState } from "react";
import { Connection, PublicKey } from "@solana/web3.js";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

import { getProgram, initializeProgram } from "@/lib/solana/program";

export default function InitializeContractButton() {
  const { toast } = useToast();
  const wallet = useWallet();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mint, setMint] = useState("");
  const [owners, setOwners] = useState("");
  const [threshold, setThreshold] = useState("2");

  const rpcUrl = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || "https://api.devnet.solana.com";
  const connection = useMemo(() => new Connection(rpcUrl, "processed"), [rpcUrl]);

  const onOpen = () => setOpen(true);
  const onClose = () => (!loading ? setOpen(false) : null);

  const handleInitialize = async () => {
    try {
      if (!wallet.publicKey) {
        toast({ title: "Connect wallet", description: "Please connect an admin wallet", variant: "destructive" });
        return;
      }

      let mintPk: PublicKey;
      try { mintPk = new PublicKey(mint.trim()); } catch {
        toast({ title: "Invalid mint", description: "Provide a valid mint public key", variant: "destructive" });
        return;
      }

      const ownersList = owners.split(",").map(s => s.trim()).filter(Boolean);
      const ownerPks: PublicKey[] = [];
      try { ownersList.forEach(o => ownerPks.push(new PublicKey(o))); } catch {
        toast({ title: "Invalid owner key", description: "One or more multisig owner keys are invalid", variant: "destructive" });
        return;
      }

      const th = parseInt(threshold, 10);
      if (!Number.isFinite(th) || th <= 0 || th > ownerPks.length) {
        toast({ title: "Invalid threshold", description: "Threshold must be between 1 and owners count", variant: "destructive" });
        return;
      }

      setLoading(true);
      const program = getProgram(connection, wallet as any);
      const txSig = await initializeProgram(program, wallet.publicKey, mintPk, ownerPks, th);

      toast({ title: "Initialize sent", description: `Tx: ${txSig}` });
      setOpen(false);
    } catch (e: any) {
      console.error(e);
      toast({ title: "Initialize failed", description: e?.message || "Unknown error", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <WalletMultiButton className="!bg-purple-600" />
      <Button onClick={onOpen} disabled={!wallet.connected}>Initialize Contract</Button>

      <Dialog open={open} onOpenChange={(v) => (v ? onOpen() : onClose())}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Initialize Contract</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>RPT Mint</Label>
              <Input placeholder="Mint public key" value={mint} onChange={(e) => setMint(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label>Multisig Owners (comma-separated)</Label>
              <Input placeholder="owner1, owner2, ..." value={owners} onChange={(e) => setOwners(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label>Threshold</Label>
              <Input placeholder="2" value={threshold} onChange={(e) => setThreshold(e.target.value)} />
            </div>
          </div>

          <DialogFooter>
            <Button variant="secondary" onClick={onClose} disabled={loading}>Cancel</Button>
            <Button onClick={handleInitialize} disabled={loading}>{loading ? "Initializing..." : "Initialize"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}


