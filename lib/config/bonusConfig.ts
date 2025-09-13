export const referralBonusMap: Record<number, number> = {
  10: 250,
  25: 750,
  50: 2000,
  100: 5000, // Corrected from 15000 to match your earlier intent
  250: 15000,
  500: 35000,
};

const perReferralRates: Record<number, number> = {
  10: 33.33, // Between 10 and 25
  25: 50,    // Between 25 and 50
  50: 60,    // Between 50 and 100
  100: 66.67,// Between 100 and 250
  250: 80,   // Between 250 and 500
};

export function calculateReferralBonus(referrals: number): number {
  if (referrals < 10) return 0;

  const tiers = Object.keys(referralBonusMap)
    .map(Number)
    .sort((a, b) => a - b);

  let lowerTier = 0;
  for (const tier of tiers) {
    if (referrals >= tier) lowerTier = tier;
    else break;
  }

  if (referralBonusMap[referrals]) return referralBonusMap[referrals];

  const extraReferrals = referrals - lowerTier;
  const rate = perReferralRates[lowerTier];
  return Math.round((referralBonusMap[lowerTier] + extraReferrals * rate) * 100) / 100;
}

export function calculateIncrementalBonus(currentReferrals: number, previousReferrals: number): number {
  return calculateReferralBonus(currentReferrals) - calculateReferralBonus(previousReferrals);
}

