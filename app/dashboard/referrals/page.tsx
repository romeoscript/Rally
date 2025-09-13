import { headers } from "next/headers";
import { redirect } from "next/navigation";
import ReferralsClient from "@/components/referrals/ReferralsClient";
import { getReferralData } from "@/actions/refferalAction";
import { auth } from "@/lib/auth/auth";

export default async function ReferralsPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    return redirect("/auth/sign-in");
  }

  const user = session.user;
  let referralData = null;

  try {
    const response = await getReferralData();
    if (response.success && response.data) {
      referralData = response.data;
    }
  } catch (error) {
    console.error("Failed to fetch referral data:", error);
  }

  return <ReferralsClient user={user} initialReferralData={referralData} />;
}
