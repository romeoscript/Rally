import { headers } from "next/headers";
import { redirect } from "next/navigation";
import LeaderboardClient from "@/components/leaderboard/LeaderboardClient";
import { getLeaderboardData } from "@/actions/leaderboardAction";
import { auth } from "@/lib/auth/auth";

export default async function LeaderboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    return redirect("/auth/sign-in");
  }

  const user = session.user;
  let leaderboardData = null;

  try {
    leaderboardData = await getLeaderboardData();
  } catch (error) {
    console.error("Failed to fetch leaderboard data:", error);
    // Pass error information to the client component
    leaderboardData = { error: error instanceof Error ? error.message : "Unknown error" };
  }

  return (
    <LeaderboardClient user={user} initialLeaderboardData={leaderboardData} />
  );
}
