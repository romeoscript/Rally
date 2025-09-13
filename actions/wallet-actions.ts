"use server";

import { auth } from "@/lib/auth/auth";
import prisma from "@/lib/prisma/client";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
// import type { OnboardigStage } from "@prisma/client";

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
      },
    });

    if (!userData) {
      throw new Error("User not found");
    }

    return {
      balances: {
        RPT: userData.rptBalance.toString(),
        BONUS: userData.bonusBalance.toString(),
      },
      referralBonus: userData.referralStats?.bonusAmount.toString() || "0",
      purchases: userData.purchases,
      transactions: userData.transactions,
      walletAddress: userData.walletAddress,
    };
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    throw new Error("Failed to fetch dashboard data");
  }
}

export async function updateBalances(
  rptBalance: number,
  bonusBalance?: number,
) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  try {
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        rptBalance,
        bonusBalance,
      },
    });
    revalidatePath("/dashboard");
  } catch (error) {
    console.error("Error updating balances:", error);
    throw new Error("Failed to update balances");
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
        purchases: true,
        transactions: true,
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

// export async function updateOnboardingStage(stage: OnboardigStage) {
//   const session = await auth.api.getSession({ headers: await headers() });
//   if (!session?.user) {
//     throw new Error("Unauthorized");
//   }

//   try {
//     await prisma.user.update({
//       where: { id: session.user.id },
//       data: { onboardigStage: stage },
//     });
//     revalidatePath("/dashboard");
//   } catch (error) {
//     console.error("Error updating onboarding stage:", error);
//     throw new Error("Failed to update onboarding stage");
//   }
// }

export async function updateWalletAddress(walletAddress: string) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) {
      return {
        status: false,
        message: 'Unauthorized',
      };
    }

    // Check if the wallet address is already in use
    const existingUser = await prisma.user.findUnique({
      where: { walletAddress },
    });

    if (existingUser && existingUser.id !== session.user.id) {
      return {
        status: false,
        message: 'Wallet address is already associated with another user',
      };
    }

    // Update the wallet address
    await prisma.user.update({
      where: { id: session.user.id },
      data: { walletAddress },
    });

    // Revalidate the dashboard path
    revalidatePath('/dashboard');
    return {
      status: true,
      message: 'Wallet address updated successfully',
    };
  } catch (error) {
    console.error('Error updating wallet address:', error);
    return {
      status: false,
      message: 'Failed to update wallet address',
    };
  }
}