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

type Purchase = {
  tokenAmount: number;
  paymentAmount: number;
  paymentToken: string;
  createdAt: Date;
  txHash: string;
};

type RecentPurchasesProps = {
  purchases: Purchase[];
  isLoading?: boolean;
};

export default function RecentPurchases({
  purchases,
  isLoading = false,
}: RecentPurchasesProps) {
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
                {t.dashboard.price}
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
                  <Skeleton className="h-6 w-20 bg-gray-700" />
                </TableCell>
                <TableCell className="px-6 py-4">
                  <Skeleton className="h-6 w-24 bg-gray-700" />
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

  if (purchases.length === 0) {
    return (
      <div className="bg-[#1A1D2E] rounded-lg border border-[#323232] p-6 text-center">
        <p className="text-gray-400">{t.dashboard.noPurchasesFound}</p>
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
              {t.dashboard.price}
            </TableHead>
            <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
              {t.dashboard.date}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {purchases.map((purchase) => (
            <TableRow key={purchase.txHash} className="hover:bg-[#000000]/50">
              <TableCell className="px-6 py-4 whitespace-nowrap text-[#FA9B51] font-medium">
                {purchase.tokenAmount} RPT
              </TableCell>
              <TableCell className="px-6 py-4 whitespace-nowrap text-white">
                {purchase.paymentAmount} {purchase.paymentToken}
              </TableCell>
              <TableCell className="px-6 py-4 whitespace-nowrap text-gray-400">
                {new Date(purchase.createdAt).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
