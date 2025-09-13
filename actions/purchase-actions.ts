"use server";

import prisma from "@/lib/prisma/client";
import { revalidatePath } from "next/cache";
import { calculateIncrementalBonus } from "@/lib/config/bonusConfig";

type PurchaseParams = {
  userId: string;
  walletAddress: string;
  amount: number;
  paymentToken: string;
  txHash: string;
};


export async function purchaseTokens({
  userId,
  walletAddress,
  amount,
  paymentToken,
  txHash,
}: PurchaseParams) {
  try {
    console.log("PURCHASE IS CALLED TOKEN PART");
    console.log(userId, walletAddress, amount, paymentToken, txHash, "************/*");

    const result = await prisma.$transaction(async (tx) => {
      // Run purchase and transaction creation concurrently
      const [purchase] = await Promise.all([
        tx.purchase.create({
          data: {
            userId,
            walletAddress,
            tokenAmount: amount,
            paymentToken,
            paymentAmount: amount,
            phase: 1,
            txHash,
            awaitingDistribution: true,
            refundable: false,
          },
        }),
        tx.transaction.create({
          data: {
            userId,
            walletAddress,
            amount: amount,
            tokenType: "RPT",
            transactionType: "PURCHASE",
            txHash,
            status: "CONFIRMED",
          },
        }),
      ]);

      console.log("Purchase created:", purchase.id);
      console.log("Transaction created");

      // Count existing purchases (sequential, as referral logic depends on it)
      const existingPurchases = await tx.purchase.count({
        where: { userId, id: { not: purchase.id } },
      });
      console.log("Existing purchases:", existingPurchases);

      if (existingPurchases === 0) {
        // Find referral (sequential, as updates depend on it)
        const referral = await tx.referral.findFirst({
          where: { referredUserId: userId },
        });
        console.log("Referral:", referral);

        if (referral && !referral.qualified) {
          if (!referral.referrerId) {
            console.error("Invalid referrerId:", referral);
            throw new Error("Invalid referrerId in referral");
          }

          // Find referral stats (sequential, as updates depend on it)
          const referralStats = await tx.referralStats.findUnique({
            where: { userId: referral.referrerId },
            include: { user: true },
          });
          console.log("Referral stats:", referralStats);

          if (referralStats) {
            const previousReferrals = referralStats.qualifiedReferrals;
            const newQualifiedReferrals = previousReferrals + 1;
            const incrementalBonus = calculateIncrementalBonus(newQualifiedReferrals, previousReferrals);

            // Run referral and referralStats updates concurrently
            await Promise.all([
              tx.referral.update({
                where: { id: referral.id },
                data: {
                  qualified: true,
                  updatedAt: new Date(),
                },
              }),
              tx.referralStats.update({
                where: { UserId: referral.referrerId },
                data: {
                  qualifiedReferrals: { increment: 1 },
                  bonusAmount: { increment: incrementalBonus },
                  updatedAt: new Date(),
                },
              }),
            ]);
            console.log("Referral and referral stats updated");

            // Update user (sequential, as it depends on incrementalBonus)
            await tx.user.update({
              where: { id: referral.referrerId },
              data: {
                bonusBalance: { increment: incrementalBonus },
              },
            });
            console.log("User updated");
          }
        }
      }

      return purchase;
    }, {
      maxWait: 10000, // Wait up to 10 seconds for transaction to start
      timeout: 15000, // Allow 15 seconds for transaction to complete
    });

    revalidatePath("/dashboard");
    return { success: true, data: result, error: null };
  } catch (error) {
    console.error("Purchase creation failed:", error);
    return { success: false, error: "Failed to process purchase" };
  }
}