import prisma from "@/lib/prisma/client";
import { nanoid } from "nanoid";

async function seed() {
  try {
    // Clear existing data to avoid conflicts
    await prisma.$transaction([
      prisma.referral.deleteMany(),
      prisma.referralStats.deleteMany(),
      prisma.purchase.deleteMany(),
      prisma.user.deleteMany(),
    ]);

    // Create 10 users with unique referral codes
    const users = await prisma.$transaction([
      prisma.user.create({
        data: {
          id: "user1",
          email: "user1@example.com",
          name: "Alice Smith",
          referralCode: nanoid(8),
          status: "ACTIVE",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.user.create({
        data: {
          id: "user2",
          email: "user2@example.com",
          name: "Bob Johnson",
          referralCode: nanoid(8),
          status: "ACTIVE",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.user.create({
        data: {
          id: "user3",
          email: "user3@example.com",
          name: "Charlie Brown",
          referralCode: nanoid(8),
          status: "ACTIVE",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.user.create({
        data: {
          id: "user4",
          email: "user4@example.com",
          name: "Diana Lee",
          referralCode: nanoid(8),
          status: "ACTIVE",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.user.create({
        data: {
          id: "user5",
          email: "user5@example.com",
          name: "Eve Davis",
          referralCode: nanoid(8),
          status: "ACTIVE",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.user.create({
        data: {
          id: "user6",
          email: "user6@example.com",
          name: "Frank Wilson",
          referralCode: nanoid(8),
          status: "ACTIVE",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.user.create({
        data: {
          id: "user7",
          email: "user7@example.com",
          name: "Grace Taylor",
          referralCode: nanoid(8),
          status: "ACTIVE",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.user.create({
        data: {
          id: "user8",
          email: "user8@example.com",
          name: "Henry Moore",
          referralCode: nanoid(8),
          status: "ACTIVE",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.user.create({
        data: {
          id: "user9",
          email: "user9@example.com",
          name: "Isabella Clark",
          referralCode: nanoid(8),
          status: "ACTIVE",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.user.create({
        data: {
          id: "user10",
          email: "user10@example.com",
          name: "James Anderson",
          referralCode: nanoid(8),
          status: "ACTIVE",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
    ]);

    // Create referral stats for each user
    await prisma.$transaction([
      prisma.referralStats.create({
        data: {
          id: "stats1",
          userId: "user1",
          email: "user1@example.com",
          totalReferrals: 4,
          qualifiedReferrals: 3,
          bonusAmount: 150.0,
          rank: 1,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.referralStats.create({
        data: {
          id: "stats2",
          userId: "user2",
          email: "user2@example.com",
          totalReferrals: 3,
          qualifiedReferrals: 2,
          bonusAmount: 100.0,
          rank: 2,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.referralStats.create({
        data: {
          id: "stats3",
          userId: "user3",
          email: "user3@example.com",
          totalReferrals: 2,
          qualifiedReferrals: 1,
          bonusAmount: 50.0,
          rank: 3,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.referralStats.create({
        data: {
          id: "stats4",
          userId: "user4",
          email: "user4@example.com",
          totalReferrals: 2,
          qualifiedReferrals: 0,
          bonusAmount: 0.0,
          rank: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.referralStats.create({
        data: {
          id: "stats5",
          userId: "user5",
          email: "user5@example.com",
          totalReferrals: 1,
          qualifiedReferrals: 1,
          bonusAmount: 50.0,
          rank: 4,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.referralStats.create({
        data: {
          id: "stats6",
          userId: "user6",
          email: "user6@example.com",
          totalReferrals: 0,
          qualifiedReferrals: 0,
          bonusAmount: 0.0,
          rank: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.referralStats.create({
        data: {
          id: "stats7",
          userId: "user7",
          email: "user7@example.com",
          totalReferrals: 0,
          qualifiedReferrals: 0,
          bonusAmount: 0.0,
          rank: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.referralStats.create({
        data: {
          id: "stats8",
          userId: "user8",
          email: "user8@example.com",
          totalReferrals: 0,
          qualifiedReferrals: 0,
          bonusAmount: 0.0,
          rank: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.referralStats.create({
        data: {
          id: "stats9",
          userId: "user9",
          email: "user9@example.com",
          totalReferrals: 0,
          qualifiedReferrals: 0,
          bonusAmount: 0.0,
          rank: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
      prisma.referralStats.create({
        data: {
          id: "stats10",
          userId: "user10",
          email: "user10@example.com",
          totalReferrals: 0,
          qualifiedReferrals: 0,
          bonusAmount: 0.0,
          rank: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
    ]);

    // Create referrals
    await prisma.$transaction([
      // User1 referred User4, User5, User6, User7 (3 qualified, 1 pending)
      prisma.referral.create({
        data: {
          id: "ref1",
          referrerId: "user1",
          referredUserId: "user4",
          referralCode: users[0].referralCode,
          referralLink: `https://rallypoint.io/ref/${users[0].referralCode}`,
          qualified: true,
          bonusAmount: 50.0,
          createdAt: new Date("2025-06-01"),
          updatedAt: new Date("2025-06-01"),
        },
      }),
      prisma.referral.create({
        data: {
          id: "ref2",
          referrerId: "user1",
          referredUserId: "user5",
          referralCode: users[0].referralCode,
          referralLink: `https://rallypoint.io/ref/${users[0].referralCode}`,
          qualified: true,
          bonusAmount: 50.0,
          createdAt: new Date("2025-06-02"),
          updatedAt: new Date("2025-06-02"),
        },
      }),
      prisma.referral.create({
        data: {
          id: "ref3",
          referrerId: "user1",
          referredUserId: "user6",
          referralCode: users[0].referralCode,
          referralLink: `https://rallypoint.io/ref/${users[0].referralCode}`,
          qualified: true,
          bonusAmount: 50.0,
          createdAt: new Date("2025-06-03"),
          updatedAt: new Date("2025-06-03"),
        },
      }),
      prisma.referral.create({
        data: {
          id: "ref4",
          referrerId: "user1",
          referredUserId: "user7",
          referralCode: users[0].referralCode,
          referralLink: `https://rallypoint.io/ref/${users[0].referralCode}`,
          qualified: false, // Pending
          bonusAmount: 0.0,
          createdAt: new Date("2025-06-04"),
          updatedAt: new Date("2025-06-04"),
        },
      }),
      // User2 referred User8, User9 (2 qualified)
      prisma.referral.create({
        data: {
          id: "ref5",
          referrerId: "user2",
          referredUserId: "user8",
          referralCode: users[1].referralCode,
          referralLink: `https://rallypoint.io/ref/${users[1].referralCode}`,
          qualified: true,
          bonusAmount: 50.0,
          createdAt: new Date("2025-06-05"),
          updatedAt: new Date("2025-06-05"),
        },
      }),
      prisma.referral.create({
        data: {
          id: "ref6",
          referrerId: "user2",
          referredUserId: "user9",
          referralCode: users[1].referralCode,
          referralLink: `https://rallypoint.io/ref/${users[1].referralCode}`,
          qualified: true,
          bonusAmount: 50.0,
          createdAt: new Date("2025-06-06"),
          updatedAt: new Date("2025-06-06"),
        },
      }),
      // User3 referred User10 (1 qualified)
      prisma.referral.create({
        data: {
          id: "ref7",
          referrerId: "user3",
          referredUserId: "user10",
          referralCode: users[2].referralCode,
          referralLink: `https://rallypoint.io/ref/${users[2].referralCode}`,
          qualified: true,
          bonusAmount: 50.0,
          createdAt: new Date("2025-06-07"),
          updatedAt: new Date("2025-06-07"),
        },
      }),
      // User4 referred nobody but was referred (pending)
      // User5 referred nobody but was referred (qualified)
      // Additional pending referral for User4 to test totalReferrals > qualifiedReferrals
      prisma.referral.create({
        data: {
          id: "ref8",
          referrerId: "user4",
          referredUserId: null, // Simulating a referral that hasn't been used yet
          referralCode: users[3].referralCode,
          referralLink: `https://rallypoint.io/ref/${users[3].referralCode}`,
          qualified: false,
          bonusAmount: 0.0,
          createdAt: new Date("2025-06-08"),
          updatedAt: new Date("2025-06-08"),
        },
      }),
      // Another pending referral for User3 to test totalReferrals > qualifiedReferrals
      prisma.referral.create({
        data: {
          id: "ref9",
          referrerId: "user3",
          referredUserId: null, // Simulating a referral that hasn't been used yet
          referralCode: users[2].referralCode,
          referralLink: `https://rallypoint.io/ref/${users[2].referralCode}`,
          qualified: false,
          bonusAmount: 0.0,
          createdAt: new Date("2025-06-09"),
          updatedAt: new Date("2025-06-09"),
        },
      }),
    ]);

    // Create purchases to justify qualified referrals
    await prisma.$transaction([
      // Purchase for User4 (referred by User1, qualified)
      prisma.purchase.create({
        data: {
          id: "purchase1",
          userId: "user4",
          walletAddress: "0x1111111111111111111111111111111111111111",
          tokenAmount: 1000,
          paymentToken: "USDT",
          paymentAmount: 10,
          phase: 1,
          txHash: `tx-${Date.now()}-1`,
          awaitingDistribution: true,
          refundable: false,
          createdAt: new Date("2025-06-01"),
          updatedAt: new Date("2025-06-01"),
        },
      }),
      // Purchase for User5 (referred by User1, qualified)
      prisma.purchase.create({
        data: {
          id: "purchase2",
          userId: "user5",
          walletAddress: "0x2222222222222222222222222222222222222222",
          tokenAmount: 2000,
          paymentToken: "USDT",
          paymentAmount: 20,
          phase: 1,
          txHash: `tx-${Date.now()}-2`,
          awaitingDistribution: true,
          refundable: false,
          createdAt: new Date("2025-06-02"),
          updatedAt: new Date("2025-06-02"),
        },
      }),
      // Purchase for User6 (referred by User1, qualified)
      prisma.purchase.create({
        data: {
          id: "purchase3",
          userId: "user6",
          walletAddress: "0x3333333333333333333333333333333333333333",
          tokenAmount: 1500,
          paymentToken: "USDT",
          paymentAmount: 15,
          phase: 1,
          txHash: `tx-${Date.now()}-3`,
          awaitingDistribution: true,
          refundable: false,
          createdAt: new Date("2025-06-03"),
          updatedAt: new Date("2025-06-03"),
        },
      }),
      // No purchase for User7 (referred by User1, pending)
      // Purchase for User8 (referred by User2, qualified)
      prisma.purchase.create({
        data: {
          id: "purchase4",
          userId: "user8",
          walletAddress: "0x4444444444444444444444444444444444444444",
          tokenAmount: 3000,
          paymentToken: "USDT",
          paymentAmount: 30,
          phase: 1,
          txHash: `tx-${Date.now()}-4`,
          awaitingDistribution: true,
          refundable: false,
          createdAt: new Date("2025-06-05"),
          updatedAt: new Date("2025-06-05"),
        },
      }),
      // Purchase for User9 (referred by User2, qualified)
      prisma.purchase.create({
        data: {
          id: "purchase5",
          userId: "user9",
          walletAddress: "0x5555555555555555555555555555555555555555",
          tokenAmount: 2500,
          paymentToken: "USDT",
          paymentAmount: 25,
          phase: 1,
          txHash: `tx-${Date.now()}-5`,
          awaitingDistribution: true,
          refundable: false,
          createdAt: new Date("2025-06-06"),
          updatedAt: new Date("2025-06-06"),
        },
      }),
      // Purchase for User10 (referred by User3, qualified)
      prisma.purchase.create({
        data: {
          id: "purchase6",
          userId: "user10",
          walletAddress: "0x6666666666666666666666666666666666666666",
          tokenAmount: 1800,
          paymentToken: "USDT",
          paymentAmount: 18,
          phase: 1,
          txHash: `tx-${Date.now()}-6`,
          awaitingDistribution: true,
          refundable: false,
          createdAt: new Date("2025-06-07"),
          updatedAt: new Date("2025-06-07"),
        },
      }),
    ]);

    console.log("Seed data created successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
