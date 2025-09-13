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
// Define the enum locally to avoid importing Prisma client in browser
type BonusWithdrawalStatus = "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED";

type WithdrawalRequest = {
  id: string;
  amount: number;
  walletAddress: string;
  status: BonusWithdrawalStatus;
  createzdAt: Date;
  txHash: string | null;
};

type WithdrawalRequestProps = {
  withdrawalRequests: WithdrawalRequest[];
  isLoading?: boolean;
};

export default function WithdrawalRequests({
  withdrawalRequests,
  isLoading = false,
}: WithdrawalRequestProps) {
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div className="bg-[#1A1D2E] rounded-lg border border-[#323232] overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#000000] hover:bg-[#000000]">
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                {t.dashboard.amount}
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                {t.dashboard.walletAddress}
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

  if (withdrawalRequests.length === 0) {
    return (
      <div className="bg-[#1A1D2E] rounded-lg border border-[#323232] p-6 text-center">
        <p className="text-gray-400">{t.dashboard.noWithdrawalRequests}</p>
      </div>
    );
  }

  return (
    <div className="bg-[#1A1D2E] rounded-lg border border-[#323232] overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-[#000000] hover:bg-[#000000]">
            <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              {t.dashboard.amount}
            </TableHead>
            <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              {t.dashboard.walletAddress}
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
          {withdrawalRequests.map((wr) => (
            <TableRow key={wr.id} className="hover:bg-[#000000]/50">
              <TableCell className="px-6 py-4 whitespace-nowrap">
                {wr.amount}
              </TableCell>
              <TableCell className="px-6 py-4 whitespace-nowrap text-[#FA9B51] font-medium">
                {wr.walletAddress.substring(0, 6)}...
                {wr.walletAddress.substring(wr.walletAddress.length - 4)}
              </TableCell>
              <TableCell className="px-6 py-4 whitespace-nowrap text-gray-400">
                {wr.status}
              </TableCell>
              <TableCell className="px-6 py-4 whitespace-nowrap text-gray-400 font-mono">
                {wr.txHash?.substring(0, 6)}...
                {wr.txHash?.substring(wr.txHash.length - 4)}
              </TableCell>
              <TableCell className="px-6 py-4 whitespace-nowrap text-gray-400">
                {new Date(wr.createdAt).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
