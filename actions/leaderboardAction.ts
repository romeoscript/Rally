import prisma from "@/lib/prisma/client";

export async function getLeaderboardData() {
  try {
    console.log("🔧 Fetching leaderboard data...");
    
    // First, let's check if there are any referral stats at all
    const allReferralStats = await prisma.referralStats.findMany({
      select: {
        UserId: true,
        qualifiedReferrals: true,
        totalReferrals: true,
        User: {
          select: {
            name: true,
            image: true,
          },
        },
      },
    });
    
    console.log("🔧 Total referral stats found:", allReferralStats.length);
    console.log("🔧 All referral stats:", allReferralStats);

    const referralStats = await prisma.referralStats.findMany({
      select: {
        UserId: true,
        qualifiedReferrals: true,
        User: {
          select: {
            name: true,
            image: true,
          },
        },
      },
      where: {
        qualifiedReferrals: {
          gt: 0,
        },
      },
      orderBy: {
        qualifiedReferrals: "desc",
      },
    });

    console.log("🔧 Qualified referral stats found:", referralStats.length);

    const leaderboardData = referralStats.map((stat, index) => ({
      rank: index + 1,
      userId: stat.UserId,
      name: stat.User?.name || "",
      qualifiedReferrals: stat.qualifiedReferrals,
      avatar: stat.User?.image,
    }));

    console.log("🔧 Final leaderboard data:", leaderboardData);
    return leaderboardData;
  } catch (error) {
    console.error("Error fetching leaderboard data:", error);
    throw new Error("Failed to fetch leaderboard data");
  }
}
