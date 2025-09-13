import { OnboardigStage } from "@prisma/client";

export type User = {
  id: string;
  email: string;
  name?: string | null;
  emailVerified: boolean;
  image?: string | null;
  onboardigStage: OnboardigStage;
  password?: string | null;
  phone?: string | null;
  fingerprint?: string | null;
  ipHash?: string | null;
  lastLogin?: Date | null;
  referralCode?: string | null;
  languagePreference: string;
  status: UserStatus;
  walletAddress: string | null;
  bonusBalance: number;
  rptBalance: number;
};
