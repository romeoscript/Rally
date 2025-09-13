// lib/solana/blockchain.ts (FIXED - NO EXTRA FEES)
import bs58 from "bs58";
import {
  Connection,
  Keypair,
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";
import { SalesHistoryItem } from "@/types/types.dt";
import {
  ASSOCIATED_TOKEN_PROGRAM_ID,
  TOKEN_PROGRAM_ID,
  createAssociatedTokenAccountInstruction,
  createTransferInstruction,
  getAssociatedTokenAddress,
} from "@solana/spl-token";

const buyToken = async (
  connection: Connection,
  mintPubKey: PublicKey,
  OWNER: Keypair,
  recipientPubKey: PublicKey,
  purchaseAmountUSD: number, // Amount in USD they want to purchase
  solPriceUSD: number,       // Current SOL price in USD
): Promise<Transaction> => {
  const transaction = new Transaction();
  transaction.feePayer = recipientPubKey; // User pays gas fees automatically

  const receiverAta = await getAssociatedTokenAddress(
    mintPubKey,
    recipientPubKey,
    false,
    TOKEN_PROGRAM_ID,
    ASSOCIATED_TOKEN_PROGRAM_ID,
  );

  const senderAta = await getAssociatedTokenAddress(
    mintPubKey,
    OWNER.publicKey,
    false,
    TOKEN_PROGRAM_ID,
    ASSOCIATED_TOKEN_PROGRAM_ID,
  );

  // Calculate SOL amount needed for the USD purchase
  const solAmount = purchaseAmountUSD / solPriceUSD;

  // Transfer exact SOL amount (no extra fees)
  transaction.add(
    solanaTransferInstruction(
      recipientPubKey,
      OWNER.publicKey,
      solAmount, // Just the purchase amount, no extra fees
    ),
  );

  // Create ATA if needed (user pays the automatic Solana fees for this)
  const accountInfo = await connection.getAccountInfo(receiverAta);
  if (!accountInfo) {
    console.log(`Will include instruction for creating ${receiverAta.toBase58()} ATA`);
    transaction.add(
      createAtaInstruction(recipientPubKey, receiverAta, mintPubKey),
    );
  }

  // Calculate RPT tokens to send back (will be done by smart contract in real implementation)
  const rptAmount = purchaseAmountUSD; // For now, simplified calculation
  
  transaction.add(
    tokenTransferInstruction(senderAta, receiverAta, OWNER.publicKey, rptAmount),
  );
  
  return transaction;
};

const tokenTransferInstruction = (
  senderATA: PublicKey,
  receiverATA: PublicKey,
  ownerPubKey: PublicKey,
  amount: number,
) => {
  const instruction = createTransferInstruction(
    senderATA,
    receiverATA,
    ownerPubKey,
    amount * Math.pow(10, 2), // RPT has 2 decimals
    [],
    TOKEN_PROGRAM_ID,
  );

  return instruction;
};

const createAtaInstruction = (
  payer: PublicKey,
  ata: PublicKey,
  mintPubKey: PublicKey,
) => {
  const instruction = createAssociatedTokenAccountInstruction(
    payer,
    ata,
    payer,
    mintPubKey,
  );
  return instruction;
};

const solanaTransferInstruction = (
  fromPubkey: PublicKey,
  toPubkey: PublicKey,
  solAmount: number, // Amount in SOL (not lamports)
) => {
  const instruction = SystemProgram.transfer({
    fromPubkey,
    toPubkey,
    lamports: parseInt((solAmount * LAMPORTS_PER_SOL).toString()),
  });

  return instruction;
};

const getTokenBalance = async (
  connection: Connection,
  mintPubKey: PublicKey,
  recipientPubKey: PublicKey,
): Promise<number> => {
  const ata = await getAssociatedTokenAddress(
    mintPubKey,
    recipientPubKey,
    false,
    TOKEN_PROGRAM_ID,
    ASSOCIATED_TOKEN_PROGRAM_ID,
  );

  const accountInfo = await connection.getAccountInfo(ata);
  if (!accountInfo) return 0;

  const tokenAccountBalance = await connection.getTokenAccountBalance(ata);
  return tokenAccountBalance.value.uiAmount || 0;
};

const fetchSalesHistory = async (
  connection: Connection,
  address: PublicKey,
) => {
  const signatures = await connection.getSignaturesForAddress(address, {
    limit: 5,
  });

  const cluster = connection.rpcEndpoint.includes("devnet")
    ? "devnet"
    : connection.rpcEndpoint.includes("testnet")
      ? "testnet"
      : "mainnet";

  const transactions = await Promise.all(
    signatures.map(
      async (sig) =>
        await connection.getTransaction(sig.signature, {
          commitment: "finalized",
          maxSupportedTransactionVersion: 0,
        }),
    ),
  );

  const salesDetails = transactions
    .map((tx: any) => {
      const message: any = tx?.transaction.message;
      const signatures = tx?.transaction.signatures || [];
      const instructions = message.instructions;
      const accounts = message.accountKeys;

      const relevantInstruction = instructions.find(
        (instr: any) =>
          accounts[instr.programIdIndex].toString() ===
            "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA" &&
          ["transfer"].includes(decodeInstructionType(instr.data)),
      );

      if (relevantInstruction && signatures.length > 0) {
        const receiverIndex = relevantInstruction.accounts[1];
        const receiver = accounts[receiverIndex].toString();
        const amount = decodeAmount(relevantInstruction.data);
        const transactionLink = `https://explorer.solana.com/tx/${signatures[0]}?cluster=${cluster}`;
        const addressLink = `https://explorer.solana.com/address/${receiver}?cluster=${cluster}`;

        return {
          receiver,
          amount: amount / 100,
          signature: signatures[0],
          transactionLink,
          addressLink,
        };
      }

      return null;
    })
    .filter((details: any) => details !== null) as SalesHistoryItem[];

  return salesDetails;
};

function decodeInstructionType(data: string): string {
  const decodedData = bs58.decode(data);
  const instructionTypeCode = decodedData[0];

  switch (instructionTypeCode) {
    case 3:
      return "transfer";
    case 7:
      return "mintTo";
    default:
      return "unknown";
  }
}

function decodeAmount(data: string): number {
  const decodedData = bs58.decode(data);
  const amount = new DataView(
    decodedData.buffer,
    decodedData.byteOffset,
    decodedData.byteLength,
  ).getUint32(1, true);
  return amount;
}

export { fetchSalesHistory, getTokenBalance, buyToken };