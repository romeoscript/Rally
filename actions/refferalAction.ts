"use server";

import { z } from "zod";
import { nanoid } from "nanoid";
import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import prisma from "@/lib/prisma/client";
import { calculateIncrementalBonus } from "@/lib/config/bonusConfig";

const referralCodeSchema = z.string();
const userIdSchema = z.string();

export async function isValidReferralCode(referralCode: string) {
  try {
    const parsedCode = referralCodeSchema.safeParse(referralCode);
    if (!parsedCode.success) {
      return {
        isValid: false,
        error: parsedCode.error.issues[0].message,
      };
    }

    const user = await prisma.user.findFirst({
      where: {
        referralCode: parsedCode.data,
      },
      select: {
        id: true,
        status: true,
      },
    });

    if (!user) {
      return {
        isValid: false,
        error: "Referral code not found",
      };
    }

    if (user.status.toLocaleUpperCase() === "BANNED") {
      return {
        isValid: false,
        error: "Referral code is associated with a suspended user",
      };
    }

    return {
      isValid: true,
      error: null,
    };
  } catch (error) {
    console.error("Error validating referral code:", error);
    return {
      isValid: false,
      error: "An unexpected error occurred while validating referral code",
    };
  }
}

export async function incrementReferralGuyCountBy1(referralCode: string) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) {
      console.error("No session found in incrementReferralGuyCountBy1");
      return { success: false, error: "User session not found" };
    }

    const newUserId = session.user.id;
    console.log("Session found for user:", newUserId);

    const parsedCode = referralCodeSchema.safeParse(referralCode);
    const parsedUserId = userIdSchema.safeParse(newUserId);
    if (!parsedCode.success)
      return { success: false, error: parsedCode.error.issues[0].message };
    if (!parsedUserId.success)
      return { success: false, error: parsedUserId.error.issues[0].message };

    // Use transaction to prevent race conditions
    const result = await prisma.$transaction(async (tx) => {
      // Check if user was already referred (with lock)
      const existingReferral = await tx.referral.findFirst({
        where: { referredUserId: parsedUserId.data },
        select: { id: true },
      });
      if (existingReferral) {
        throw new Error("User was already referred");
      }

      // Find referrer
      const referrer = await tx.user.findFirst({
        where: { referralCode: parsedCode.data },
        select: { id: true, email: true },
      });
      if (!referrer) {
        throw new Error("Referral code not found");
      }

      // Prevent self-referral
      if (referrer.id === parsedUserId.data) {
        throw new Error("Cannot refer yourself");
      }

      const url = process.env.BETTER_AUTH_URL + "auth/sign-up" || "https://buyrpt.com/auth/sign-up?refid=";
      const referralLink = `${url}?refid=${parsedCode.data}`;

      // Create referral record
      const referral = await tx.referral.create({
        data: {
          referrerId: referrer.id,
          referredUserId: parsedUserId.data,
          referralCode: parsedCode.data,
          referralLink,
          qualified: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      });

      // Update or create referral stats
      await tx.referralStats.upsert({
        where: { UserId: referrer.id },
        update: {
          totalReferrals: { increment: 1 },
          updatedAt: new Date(),
        },
        create: {
          UserId: referrer.id,
          email: referrer.email,
          totalReferrals: 1,
          qualifiedReferrals: 0,
          rank: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      });

      return referral;
    }, {
      maxWait: 5000, // Wait up to 5 seconds for transaction to start
      timeout: 10000, // Allow 10 seconds for transaction to complete
    });

    console.log("Referral created successfully:", result.id);
    return { success: true, error: null };
  } catch (error) {
    console.error("Error in referral tracking:", error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: "Internal server error" };
  }
}

export async function generateAndSaveReferralId() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    console.error("No session found in generateAndSaveReferralId");
    return {
      success: false,
      error: "User session not found",
    };
  }

  const user = session.user;
  const email = user.email;
  const userId = user.id;

  try {
    const parsedUserId = userIdSchema.safeParse(userId);
    if (!parsedUserId.success) {
      return { success: false, error: parsedUserId.error.issues[0].message };
    }

    // Check if user already has a referralCode
    const existingUser = await prisma.user.findUnique({
      where: { id: parsedUserId.data },
      select: { referralCode: true },
    });

    // Only generate and update referralCode if it's null or empty
    if (existingUser?.referralCode) {
      return {
        success: true,
        referralCode: existingUser.referralCode,
        error: null,
      };
    }

    let referralCode: string = "";
    let attempts = 0;
    const maxAttempts = 5;
    let isUnique = false;

    while (!isUnique && attempts < maxAttempts) {
      referralCode = nanoid(8);
      const existingCode = await prisma.user.findUnique({
        where: { referralCode },
        select: { id: true },
      });
      if (!existingCode) {
        isUnique = true;
      }
      attempts++;
    }

    if (!isUnique || !referralCode) {
      return {
        success: false,
        error: "Failed to generate unique referral code",
      };
    }

    // Update user with new referralCode
    await prisma.user.update({
      where: { id: parsedUserId.data },
      data: { referralCode, updatedAt: new Date() },
    });

    // Upsert referralStats
    await prisma.referralStats.upsert({
      where: { UserId: parsedUserId.data },
      update: { updatedAt: new Date() },
      create: {
        UserId: parsedUserId.data,
        email,
        totalReferrals: 0,
        qualifiedReferrals: 0,
        rank: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });

    return { success: true, referralCode, error: null };
  } catch (error) {
    console.error("Error generating and saving referral code:", error);
    return {
      success: false,
      error: "An unexpected error occurred while registering please try again later",
    };
  }
}
export async function getReferralData() {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
      console.error("No session found in getReferralData");
      return {
        success: false,
        error: "User session not found",
        redirect: "/auth/sign-in",
      };
    }

    const userId = session.user.id;
    const parsedUserId = userIdSchema.safeParse(userId);
    if (!parsedUserId.success) {
      return { success: false, error: parsedUserId.error.issues[0].message };
    }

    let user = await prisma.user.findUnique({
      where: { id: parsedUserId.data },
      select: { referralCode: true, email: true },
    });

    if (!user?.referralCode) {
      const generateResponse = await generateAndSaveReferralId();
      if (!generateResponse.success) {
        return {
          success: false,
          error: generateResponse.error || "Failed to generate referral code",
        };
      }
      user = await prisma.user.findUnique({
        where: { id: parsedUserId.data },
        select: { referralCode: true, email: true },
      });
    }

    const [referralStats, referrals] = await Promise.all([
      prisma.referralStats.findUnique({
        where: { UserId: parsedUserId.data },
        select: {
          UserId: true,
          totalReferrals: true,
          qualifiedReferrals: true,
          bonusAmount: true,
        },
      }),
      prisma.referral.findMany({
        where: { referrerId: parsedUserId.data },
        include: {
          referredUser: {
            select: { name: true, email: true, id: true },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    const url = process.env.BETTER_AUTH_URL || "https://rallypoint.io";
    const referralLink = user?.referralCode
      ? `${url}/auth/sign-up?refid=${user.referralCode}`
      : null;

    if (!referralLink) {
      return { success: false, error: "Referral code not found" };
    }

    const formattedReferrals = referrals.map((ref, index) => ({
      id: index + 1,
      name: ref.referredUser?.name || ref.referredUser?.email || "Anonymous",
      amount: `${ref.bonusAmount || 0} RPT`,
      date: ref.createdAt.toISOString().split("T")[0],
      status: ref.qualified ? "Completed" : "Pending",
    }));

    // Ensure all returned fields are serializable for Client Components
    const totalEarned = (() => {
      const value = referralStats?.bonusAmount as unknown;
      if (value == null) return 0;
      // Handle Prisma Decimal instances safely
      // Prefer toString to avoid precision loss; UI can format as needed
      if (typeof value === "object" && value !== null) {
        // @ts-ignore - best-effort detection without importing Decimal type
        if (typeof value.toString === "function") return value.toString();
      }
      return Number(value);
    })();

    return {
      success: true,
      data: {
        referralLink,
        totalReferrals: referralStats?.totalReferrals || referrals.length,
        qualifiedReferrals: referralStats?.qualifiedReferrals || 0,
        totalEarned,
        conversionRate: referralStats?.totalReferrals
          ? (referralStats.qualifiedReferrals / referralStats.totalReferrals) * 100
          : 0,
        referrals: formattedReferrals,
      },
      error: null,
    };
  } catch (error) {
    console.error("Error fetching referral data:", error);
    return { success: false, error: "Failed to fetch referral data" };
  }
}


// export const processReferral = async (userId: string): Promise<void> => {
//   console.log("[processReferral] Called with userId:", userId);

//   await prisma.$transaction(async (tx) => {
//     console.log("[processReferral] Starting transaction for userId:", userId);

//     const existingPurchases = await tx.purchase.count({
//       where: { userId },
//     });
//     console.log("[processReferral] existingPurchases:", existingPurchases);

//     if (existingPurchases === 0) {
//       console.log("[processReferral] No existing purchases, checking referral...");

//       const referral = await tx.referral.findFirst({
//         where: { referredUserId: userId },
//       });
//       console.log("[processReferral] referral found:", referral);

//       if (referral && !referral.qualified) {
//         console.log("[processReferral] Referral exists and not qualified. Updating referral...");

//         await tx.referral.update({
//           where: { id: referral.id },
//           data: {
//             qualified: true,
//             updatedAt: new Date(),
//           },
//         });
//         console.log("[processReferral] Referral marked as qualified.");

//         const referralStats = await tx.referralStats.findUnique({
//           where: { userId: referral.referrerId },
//           include: { user: true },
//         });
//         console.log("[processReferral] referralStats found:", referralStats);

//         if (referralStats) {
//           const previousReferrals = referralStats.qualifiedReferrals;
//           const newQualifiedReferrals = previousReferrals + 1;
//           const incrementalBonus = calculateIncrementalBonus(newQualifiedReferrals, previousReferrals);

//           console.log("[processReferral] previousReferrals:", previousReferrals);
//           console.log("[processReferral] newQualifiedReferrals:", newQualifiedReferrals);
//           console.log("[processReferral] incrementalBonus:", incrementalBonus);

//           await tx.referralStats.update({
//             where: { userId: referral.referrerId },
//             data: {
//               qualifiedReferrals: { increment: 1 },
//               bonusAmount: {
//                 increment: incrementalBonus,
//               },
//               updatedAt: new Date(),
//             },
//           });
//           console.log("[processReferral] referralStats updated.");

//           await tx.user.update({
//             where: { id: referral.referrerId },
//             data: {
//               bonusBalance: {
//                 increment: incrementalBonus,
//               },
//             },
//           });
//           console.log("[processReferral] User bonusBalance updated.");
//         } else {
//           console.log("[processReferral] No referralStats found for referrerId:", referral.referrerId);
//         }
//       } else {
//         console.log("[processReferral] No referral found or already qualified.");
//       }
//     } else {
//       console.log("[processReferral] User already has purchases, skipping referral processing.");
//     }
//   });
//   console.log("[processReferral] Transaction complete for userId:", userId);
// };