"use client";

import { useLanguage } from "@/contexts/language-context";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

type Transaction = {
  txHash: string;
  tokenType: string;
  amount: number;
  transactionType: string;
  status: string;
  createdAt: Date;
};

type TransactionHistoryProps = {
  transactions: Transaction[];
  isLoading?: boolean;
};

export default function TransactionHistory({
  transactions,
  isLoading = false,
}: TransactionHistoryProps) {
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div className="bg-[#1A1D2E] rounded-lg border border-[#323232] overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#000000] hover:bg-[#000000]">
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                {t.dashboard.type}
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                {t.dashboard.amount}
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                {t.dashboard.status}
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                {t.dashboard.txHash}
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                {t.dashboard.date}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[...Array(3)].map((_, index) => (
              <TableRow key={index} className="hover:bg-[#000000]/50">
                <TableCell className="px-6 py-4">
                  <Skeleton className="h-6 w-24 bg-gray-700" />
                </TableCell>
                <TableCell className="px-6 py-4">
                  <Skeleton className="h-6 w-20 bg-gray-700" />
                </TableCell>
                <TableCell className="px-6 py-4">
                  <Skeleton className="h-6 w-16 bg-gray-700" />
                </TableCell>
                <TableCell className="px-6 py-4">
                  <Skeleton className="h-6 w-32 bg-gray-700" />
                </TableCell>
                <TableCell className="px-6 py-4">
                  <Skeleton className="h-6 w-24 bg-gray-700" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="bg-[#1A1D2E] rounded-lg border border-[#323232] p-6 text-center">
        <p className="text-gray-400">{t.dashboard.noTransactionsFound}</p>
      </div>
    );
  }

  return (
    <div className="bg-[#1A1D2E] rounded-lg border border-[#323232] overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-[#000000] hover:bg-[#000000]">
            <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              {t.dashboard.type}
            </TableHead>
            <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              {t.dashboard.amount}
            </TableHead>
            <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              {t.dashboard.status}
            </TableHead>
            <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              {t.dashboard.txHash}
            </TableHead>
            <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              {t.dashboard.date}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((tx) => (
            <TableRow key={tx.txHash} className="hover:bg-[#000000]/50">
              <TableCell className="px-6 py-4 whitespace-nowrap">
                <span
                  className={`px-2 py-1 text-xs rounded-full ${
                    tx.transactionType === "Referral Bonus"
                      ? "bg-purple-500/10 text-purple-400"
                      : "bg-blue-500/10 text-blue-400"
                  }`}
                >
                  {tx.transactionType === "PURCHASE"
                    ? t.dashboard.purchase
                    : t.dashboard.referralBonusType}
                </span>
              </TableCell>
              <TableCell className="px-6 py-4 whitespace-nowrap text-[#FA9B51] font-medium">
                {tx.amount} {tx.tokenType}
              </TableCell>
              <TableCell className="px-6 py-4 whitespace-nowrap text-gray-400">
                {tx.status}
              </TableCell>
              <TableCell className="px-6 py-4 whitespace-nowrap text-gray-400 font-mono">
                {tx.txHash.substring(0, 6)}...
                {tx.txHash.substring(tx.txHash.length - 4)}
              </TableCell>
              <TableCell className="px-6 py-4 whitespace-nowrap text-gray-400">
                {new Date(tx.createdAt).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
