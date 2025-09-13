-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "public"."AdminStatus" AS ENUM ('ACTIVE', 'SUSPENDED', 'BANNED', 'PENDING');

-- CreateEnum
CREATE TYPE "public"."ReferralStatus" AS ENUM ('PENDING', 'ACTIVE');

-- CreateEnum
CREATE TYPE "public"."UserStatus" AS ENUM ('ACTIVE', 'BANNED', 'PENDING');

-- CreateEnum
CREATE TYPE "public"."TransactionStatus" AS ENUM ('PENDING', 'CONFIRMED', 'FAILED', 'PROCESSING', 'COMPLETED', 'CANCELLED', 'REFUNDED');

-- CreateEnum
CREATE TYPE "public"."OnboardingStage" AS ENUM ('CREATE_OR_CONNECT_WALLET', 'COMPLETED', 'VERIFY_EMAIL', 'COMPLETE_PROFILE', 'REFERRAL_SETUP', 'FINISHED');

-- CreateEnum
CREATE TYPE "public"."BonusWithdrawalStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "public"."WalletType" AS ENUM ('SELF_CREATED', 'EXTERNAL', 'CUSTODIAL', 'HARDWARE', 'MULTISIG');

-- CreateEnum
CREATE TYPE "public"."SubmissionStatus" AS ENUM ('draft', 'submitted', 'locked', 'approved', 'rejected', 'under_review');

-- CreateTable
CREATE TABLE "public"."User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "emailVerified" TIMESTAMP(3),
    "image" TEXT,
    "onboardingStage" "public"."OnboardingStage" NOT NULL DEFAULT 'CREATE_OR_CONNECT_WALLET',
    "password" TEXT,
    "phone" TEXT,
    "ipHash" TEXT,
    "fingerprint" TEXT,
    "lastLogin" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "referralCode" TEXT,
    "languagePreference" TEXT NOT NULL DEFAULT 'en',
    "status" "public"."UserStatus" NOT NULL DEFAULT 'PENDING',
    "walletAddress" TEXT,
    "walletType" "public"."WalletType" DEFAULT 'EXTERNAL',
    "bonusBalance" DECIMAL(36,18) NOT NULL DEFAULT 0.0,
    "rptBalance" DECIMAL(36,18) NOT NULL DEFAULT 0.0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "role" TEXT,
    "banned" BOOLEAN,
    "banReason" TEXT,
    "banExpires" TIMESTAMP(3),
    "communityRewards" DECIMAL(36,18) NOT NULL DEFAULT 0.0,
    "lastActivity" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
    "lockedUntil" TIMESTAMP(3),
    "loginAttempts" INTEGER NOT NULL DEFAULT 0,
    "backupCodes" TEXT[],
    "complianceFlags" TEXT[],
    "kycStatus" TEXT DEFAULT 'pending',
    "kycVerified" BOOLEAN NOT NULL DEFAULT false,
    "riskLevel" TEXT DEFAULT 'low',
    "riskScore" DECIMAL(5,4),
    "totalInvested" DECIMAL(36,18) NOT NULL DEFAULT 0.0,
    "trustedIPs" TEXT[],
    "twoFactorEnabled" BOOLEAN NOT NULL DEFAULT false,
    "twoFactorSecret" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Transaction" (
    "id" TEXT NOT NULL,
    "UserId" TEXT NOT NULL,
    "walletAddress" TEXT,
    "txHash" TEXT NOT NULL,
    "tokenType" TEXT NOT NULL,
    "amount" DECIMAL(36,18) NOT NULL,
    "transactionType" TEXT NOT NULL,
    "status" "public"."TransactionStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "blockNumber" BIGINT,
    "complianceStatus" TEXT DEFAULT 'pending',
    "confirmations" INTEGER DEFAULT 0,
    "ipHash" TEXT,
    "riskReason" TEXT,
    "riskScore" DECIMAL(5,4),

    CONSTRAINT "Transaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Purchase" (
    "id" TEXT NOT NULL,
    "UserId" TEXT NOT NULL,
    "walletAddress" TEXT NOT NULL,
    "tokenAmount" DECIMAL(36,18) NOT NULL,
    "paymentToken" TEXT NOT NULL,
    "paymentAmount" DECIMAL(36,18) NOT NULL,
    "phase" INTEGER NOT NULL,
    "txHash" TEXT NOT NULL,
    "awaitingDistribution" BOOLEAN NOT NULL DEFAULT false,
    "refundable" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "complianceApproved" BOOLEAN NOT NULL DEFAULT false,
    "distributed" BOOLEAN NOT NULL DEFAULT false,
    "distributedAt" TIMESTAMP(3),
    "kycVerified" BOOLEAN NOT NULL DEFAULT false,
    "usdValue" DECIMAL(18,8),

    CONSTRAINT "Purchase_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."community_rewards" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "amount" DECIMAL(18,8) NOT NULL,
    "reason" TEXT NOT NULL,
    "awardedBy" TEXT NOT NULL,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "community_rewards_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."story_contest_submissions" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "storyTitle" TEXT NOT NULL,
    "storyText" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "twitterHandle" TEXT NOT NULL,
    "telegramHandle" TEXT NOT NULL,
    "retweetUrl" TEXT,
    "status" "public"."SubmissionStatus" NOT NULL DEFAULT 'draft',
    "submittedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "usdtAddress" TEXT,
    "postVideoLink" TEXT,
    "moderatedAt" TIMESTAMP(3),
    "moderatedBy" TEXT,
    "wordCount" INTEGER,

    CONSTRAINT "story_contest_submissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."session" (
    "id" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "token" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL,
    "deviceId" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."account" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP(3),
    "refreshTokenExpiresAt" TIMESTAMP(3),
    "scope" TEXT,
    "password" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."GeoDistribution" (
    "id" TEXT NOT NULL,
    "UserId" TEXT,
    "country" TEXT,
    "region" TEXT,
    "city" TEXT,
    "ipHash" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GeoDistribution_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Referral" (
    "id" TEXT NOT NULL,
    "referrerId" TEXT NOT NULL,
    "referredUserId" TEXT,
    "referralCode" TEXT NOT NULL,
    "referralLink" TEXT NOT NULL,
    "qualified" BOOLEAN NOT NULL DEFAULT false,
    "bonusAmount" DECIMAL(18,8) NOT NULL DEFAULT 0.0,
    "bonusDistributed" BOOLEAN NOT NULL DEFAULT false,
    "bonusDistributionDate" TIMESTAMP(3),
    "fingerprint" TEXT,
    "ipHash" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "totalUSDTSpent" DECIMAL(18,8) NOT NULL DEFAULT 0.0,

    CONSTRAINT "Referral_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Snapshot" (
    "id" TEXT NOT NULL,
    "UserId" TEXT NOT NULL,
    "walletAddress" TEXT NOT NULL,
    "balance" DECIMAL(36,18) NOT NULL,
    "stillHolding" BOOLEAN NOT NULL DEFAULT false,
    "referralStatus" TEXT NOT NULL DEFAULT 'pending',
    "snapshotDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Snapshot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Settings" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "value" JSONB NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Settings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Analytics" (
    "id" TEXT NOT NULL,
    "UserId" TEXT,
    "eventType" TEXT NOT NULL,
    "eventData" JSONB,
    "fingerprint" TEXT,
    "ipHash" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Analytics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ErrorLog" (
    "id" TEXT NOT NULL,
    "UserId" TEXT,
    "message" TEXT NOT NULL,
    "stack" TEXT,
    "context" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ErrorLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ReferralStats" (
    "id" TEXT NOT NULL,
    "UserId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "walletAddress" TEXT,
    "totalReferrals" INTEGER NOT NULL DEFAULT 0,
    "qualifiedReferrals" INTEGER NOT NULL DEFAULT 0,
    "bonusAmount" DECIMAL(18,8) NOT NULL DEFAULT 0.0,
    "rank" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ReferralStats_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."BonusWithdrawalRequest" (
    "id" TEXT NOT NULL,
    "UserId" TEXT NOT NULL,
    "amount" DECIMAL(18,8) NOT NULL,
    "walletAddress" TEXT NOT NULL,
    "status" "public"."BonusWithdrawalStatus" NOT NULL DEFAULT 'PENDING',
    "txHash" TEXT,
    "reason" TEXT,
    "approvedById" TEXT,
    "approvedBy" TEXT,
    "approvedAt" TIMESTAMP(3),
    "rejectedReason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BonusWithdrawalRequest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."blocked_country" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "flag" TEXT NOT NULL,
    "continent" TEXT NOT NULL,
    "reason" TEXT,
    "blockedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "blockedBy" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "blocked_country_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."site_visitors" (
    "id" TEXT NOT NULL,
    "referrer" TEXT,
    "userAgent" TEXT,
    "deviceType" TEXT,
    "ipAddress" TEXT NOT NULL,
    "browserName" TEXT,
    "browserVersion" TEXT,
    "osName" TEXT,
    "osVersion" TEXT,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "country" TEXT,
    "city" TEXT,
    "region" TEXT,
    "source" TEXT,
    "medium" TEXT,
    "campaign" TEXT,
    "term" TEXT,
    "content" TEXT,
    "gclid" TEXT,
    "fbclid" TEXT,
    "ttclid" TEXT,
    "referralCode" TEXT,
    "utmParams" JSONB,
    "pageUrl" TEXT,

    CONSTRAINT "site_visitors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."verification" (
    "id" TEXT NOT NULL,
    "identifier" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "verification_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_id_key" ON "public"."User"("id");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_referralCode_key" ON "public"."User"("referralCode");

-- CreateIndex
CREATE UNIQUE INDEX "User_walletAddress_key" ON "public"."User"("walletAddress");

-- CreateIndex
CREATE INDEX "User_email_idx" ON "public"."User"("email");

-- CreateIndex
CREATE INDEX "User_walletAddress_idx" ON "public"."User"("walletAddress");

-- CreateIndex
CREATE INDEX "User_status_banned_idx" ON "public"."User"("status", "banned");

-- CreateIndex
CREATE INDEX "User_riskLevel_idx" ON "public"."User"("riskLevel");

-- CreateIndex
CREATE INDEX "User_totalInvested_idx" ON "public"."User"("totalInvested");

-- CreateIndex
CREATE INDEX "User_lastActivity_idx" ON "public"."User"("lastActivity");

-- CreateIndex
CREATE INDEX "User_referralCode_idx" ON "public"."User"("referralCode");

-- CreateIndex
CREATE INDEX "User_fingerprint_idx" ON "public"."User"("fingerprint");

-- CreateIndex
CREATE INDEX "User_kycStatus_idx" ON "public"."User"("kycStatus");

-- CreateIndex
CREATE UNIQUE INDEX "Transaction_txHash_key" ON "public"."Transaction"("txHash");

-- CreateIndex
CREATE INDEX "Transaction_UserId_idx" ON "public"."Transaction"("UserId");

-- CreateIndex
CREATE INDEX "Transaction_walletAddress_idx" ON "public"."Transaction"("walletAddress");

-- CreateIndex
CREATE INDEX "Transaction_txHash_idx" ON "public"."Transaction"("txHash");

-- CreateIndex
CREATE INDEX "Transaction_status_idx" ON "public"."Transaction"("status");

-- CreateIndex
CREATE INDEX "Transaction_riskScore_idx" ON "public"."Transaction"("riskScore");

-- CreateIndex
CREATE INDEX "Transaction_complianceStatus_idx" ON "public"."Transaction"("complianceStatus");

-- CreateIndex
CREATE UNIQUE INDEX "Purchase_txHash_key" ON "public"."Purchase"("txHash");

-- CreateIndex
CREATE INDEX "Purchase_UserId_idx" ON "public"."Purchase"("UserId");

-- CreateIndex
CREATE INDEX "Purchase_walletAddress_idx" ON "public"."Purchase"("walletAddress");

-- CreateIndex
CREATE INDEX "Purchase_txHash_idx" ON "public"."Purchase"("txHash");

-- CreateIndex
CREATE INDEX "Purchase_phase_idx" ON "public"."Purchase"("phase");

-- CreateIndex
CREATE INDEX "Purchase_distributed_idx" ON "public"."Purchase"("distributed");

-- CreateIndex
CREATE INDEX "Purchase_complianceApproved_idx" ON "public"."Purchase"("complianceApproved");

-- CreateIndex
CREATE INDEX "community_rewards_userId_idx" ON "public"."community_rewards"("userId");

-- CreateIndex
CREATE INDEX "community_rewards_createdAt_idx" ON "public"."community_rewards"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "story_contest_submissions_userId_key" ON "public"."story_contest_submissions"("userId");

-- CreateIndex
CREATE INDEX "story_contest_submissions_userId_idx" ON "public"."story_contest_submissions"("userId");

-- CreateIndex
CREATE INDEX "story_contest_submissions_status_idx" ON "public"."story_contest_submissions"("status");

-- CreateIndex
CREATE INDEX "story_contest_submissions_submittedAt_idx" ON "public"."story_contest_submissions"("submittedAt");

-- CreateIndex
CREATE UNIQUE INDEX "session_token_key" ON "public"."session"("token");

-- CreateIndex
CREATE INDEX "session_userId_idx" ON "public"."session"("userId");

-- CreateIndex
CREATE INDEX "session_token_idx" ON "public"."session"("token");

-- CreateIndex
CREATE INDEX "session_expiresAt_idx" ON "public"."session"("expiresAt");

-- CreateIndex
CREATE INDEX "session_isActive_idx" ON "public"."session"("isActive");

-- CreateIndex
CREATE INDEX "account_userId_idx" ON "public"."account"("userId");

-- CreateIndex
CREATE INDEX "account_accountId_providerId_idx" ON "public"."account"("accountId", "providerId");

-- CreateIndex
CREATE INDEX "GeoDistribution_UserId_idx" ON "public"."GeoDistribution"("UserId");

-- CreateIndex
CREATE INDEX "GeoDistribution_country_idx" ON "public"."GeoDistribution"("country");

-- CreateIndex
CREATE INDEX "GeoDistribution_ipHash_idx" ON "public"."GeoDistribution"("ipHash");

-- CreateIndex
CREATE UNIQUE INDEX "Referral_referredUserId_key" ON "public"."Referral"("referredUserId");

-- CreateIndex
CREATE INDEX "Referral_referrerId_idx" ON "public"."Referral"("referrerId");

-- CreateIndex
CREATE INDEX "Referral_referredUserId_idx" ON "public"."Referral"("referredUserId");

-- CreateIndex
CREATE INDEX "Referral_referralCode_idx" ON "public"."Referral"("referralCode");

-- CreateIndex
CREATE INDEX "Referral_referralLink_idx" ON "public"."Referral"("referralLink");

-- CreateIndex
CREATE INDEX "Snapshot_UserId_idx" ON "public"."Snapshot"("UserId");

-- CreateIndex
CREATE INDEX "Snapshot_walletAddress_idx" ON "public"."Snapshot"("walletAddress");

-- CreateIndex
CREATE INDEX "Snapshot_snapshotDate_idx" ON "public"."Snapshot"("snapshotDate");

-- CreateIndex
CREATE UNIQUE INDEX "Settings_key_key" ON "public"."Settings"("key");

-- CreateIndex
CREATE INDEX "Settings_key_idx" ON "public"."Settings"("key");

-- CreateIndex
CREATE INDEX "Analytics_UserId_idx" ON "public"."Analytics"("UserId");

-- CreateIndex
CREATE INDEX "Analytics_eventType_idx" ON "public"."Analytics"("eventType");

-- CreateIndex
CREATE INDEX "Analytics_createdAt_idx" ON "public"."Analytics"("createdAt");

-- CreateIndex
CREATE INDEX "ErrorLog_UserId_idx" ON "public"."ErrorLog"("UserId");

-- CreateIndex
CREATE INDEX "ErrorLog_createdAt_idx" ON "public"."ErrorLog"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "ReferralStats_UserId_key" ON "public"."ReferralStats"("UserId");

-- CreateIndex
CREATE UNIQUE INDEX "ReferralStats_email_key" ON "public"."ReferralStats"("email");

-- CreateIndex
CREATE INDEX "ReferralStats_UserId_idx" ON "public"."ReferralStats"("UserId");

-- CreateIndex
CREATE INDEX "ReferralStats_rank_idx" ON "public"."ReferralStats"("rank");

-- CreateIndex
CREATE UNIQUE INDEX "BonusWithdrawalRequest_txHash_key" ON "public"."BonusWithdrawalRequest"("txHash");

-- CreateIndex
CREATE INDEX "BonusWithdrawalRequest_UserId_idx" ON "public"."BonusWithdrawalRequest"("UserId");

-- CreateIndex
CREATE INDEX "BonusWithdrawalRequest_walletAddress_idx" ON "public"."BonusWithdrawalRequest"("walletAddress");

-- CreateIndex
CREATE INDEX "BonusWithdrawalRequest_txHash_idx" ON "public"."BonusWithdrawalRequest"("txHash");

-- CreateIndex
CREATE UNIQUE INDEX "blocked_country_code_key" ON "public"."blocked_country"("code");

-- CreateIndex
CREATE INDEX "blocked_country_code_idx" ON "public"."blocked_country"("code");

-- CreateIndex
CREATE INDEX "blocked_country_blockedAt_idx" ON "public"."blocked_country"("blockedAt");

-- CreateIndex
CREATE INDEX "site_visitors_timestamp_idx" ON "public"."site_visitors"("timestamp");

-- CreateIndex
CREATE INDEX "site_visitors_country_idx" ON "public"."site_visitors"("country");

-- CreateIndex
CREATE INDEX "site_visitors_referralCode_idx" ON "public"."site_visitors"("referralCode");

-- CreateIndex
CREATE INDEX "site_visitors_source_idx" ON "public"."site_visitors"("source");

-- AddForeignKey
ALTER TABLE "public"."Transaction" ADD CONSTRAINT "Transaction_UserId_fkey" FOREIGN KEY ("UserId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Purchase" ADD CONSTRAINT "Purchase_UserId_fkey" FOREIGN KEY ("UserId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."community_rewards" ADD CONSTRAINT "community_rewards_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."story_contest_submissions" ADD CONSTRAINT "story_contest_submissions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."session" ADD CONSTRAINT "session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."account" ADD CONSTRAINT "account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."GeoDistribution" ADD CONSTRAINT "GeoDistribution_UserId_fkey" FOREIGN KEY ("UserId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Referral" ADD CONSTRAINT "Referral_referredUserId_fkey" FOREIGN KEY ("referredUserId") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Referral" ADD CONSTRAINT "Referral_referrerId_fkey" FOREIGN KEY ("referrerId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Snapshot" ADD CONSTRAINT "Snapshot_UserId_fkey" FOREIGN KEY ("UserId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Analytics" ADD CONSTRAINT "Analytics_UserId_fkey" FOREIGN KEY ("UserId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ErrorLog" ADD CONSTRAINT "ErrorLog_UserId_fkey" FOREIGN KEY ("UserId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ReferralStats" ADD CONSTRAINT "ReferralStats_UserId_fkey" FOREIGN KEY ("UserId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."BonusWithdrawalRequest" ADD CONSTRAINT "BonusWithdrawalRequest_UserId_fkey" FOREIGN KEY ("UserId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

