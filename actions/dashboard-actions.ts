"use server";

import { auth } from "@/lib/auth/auth";
import prisma from "@/lib/prisma/client";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export async function getDashboardData() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  const user = session.user;

  try {
    const userData = await prisma.user.findUnique({
      where: { id: user.id },
      select: {
        walletAddress: true,
        rptBalance: true,
        bonusBalance: true,
        communityRewards: true,
        purchases: {
          select: {
            tokenAmount: true,
            paymentAmount: true,
            paymentToken: true,
            createdAt: true,
            txHash: true,
          },
          orderBy: { createdAt: "desc" },
          take: 5,
        },
        transactions: {
          select: {
            txHash: true,
            tokenType: true,
            amount: true,
            transactionType: true,
            status: true,
            createdAt: true,
          },
          orderBy: { createdAt: "desc" },
          take: 10,
        },
        referralStats: {
          select: { bonusAmount: true },
        },
        bonusWithdrawalRequests: true,
        communityRewardHistory: {
          select: {
            amount: true,
            reason: true,
            awardedBy: true,
            createdAt: true,
          },
          orderBy: { createdAt: "desc" },
          take: 10,
        },
      },
    });

    if (!userData) {
      throw new Error("User not found");
    }
    console.log(userData);
    return {
      balances: {
        RPT: userData.rptBalance.toString(),
        BONUS: userData.bonusBalance.toString(),
        COMMUNITY: userData.communityRewards.toString(),
      },
      referralBonus: userData.referralStats?.bonusAmount.toString() || "0",
      communityRewards: userData.communityRewards.toString(),
      purchases: userData.purchases,
      transactions: userData.transactions,
      walletAddress: userData.walletAddress,
      withdrawalRequests: userData.bonusWithdrawalRequests,
    };
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    throw new Error("Failed to fetch dashboard data");
  }
}

export async function getUserMetaData() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: {
        transactions: true,
        purchases: true,
        referralStats: true,
        referredBy: {
          include: {
            referrer: true,
          },
        },
        referrals: {
          include: {
            referredUser: true,
          },
        },
        snapshots: true,
        analytics: true,
        geoDistributions: true,
        communityRewardHistory: true,
      },
    });

    if (!user) {
      throw new Error("User not found");
    }

    return user;
  } catch (error) {
    console.error("Error fetching user data:", error);
    throw new Error("Failed to fetch user data");
  }
}