"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import DashboardLayout from "@/components/dashboard/layout";
import { Trophy, Medal, Award, TrendingUp, Users, Crown } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { User } from "better-auth";
import { Button } from "@/components/ui/button";

type LeaderboardEntry = {
  rank: number;
  userId: string;
  name: string;
  qualifiedReferrals: number;
  avatar?: string | null;
};

type LeaderboardClientProps = {
  user: User;
  initialLeaderboardData?: LeaderboardEntry[] | null | { error: string };
};

export default function LeaderboardClient({
  user,
  initialLeaderboardData,
}: LeaderboardClientProps) {
  const router = useRouter();
  const { t } = useLanguage();
  const [isLoading, setIsLoading] = useState(!initialLeaderboardData);
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>(
    [],
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialLeaderboardData) {
      // Check if it's an error object
      if ('error' in initialLeaderboardData) {
        setError(initialLeaderboardData.error);
        setIsLoading(false);
      } else {
        setLeaderboardData(initialLeaderboardData);
        setIsLoading(false);
      }
    } else {
      // If no initial data, show error since we can't fetch on client side
      setError("No leaderboard data available");
      setIsLoading(false);
    }
  }, [initialLeaderboardData]);

  if (isLoading) {
    return (
      <DashboardLayout activeTab="leaderboard">
        <div className="flex items-center justify-center h-[60vh]">
          <motion.div
            className="w-16 h-16 border-4 border-[#FA9B51] border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{
              duration: 1,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout activeTab="leaderboard">
        <div className="p-6">
          <div className="text-center text-gray-400 mb-6">{error}</div>
          <div className="flex justify-center">
            <Button onClick={() => window.location.reload()}>Try Again</Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Handle case when there's no leaderboard data
  if (leaderboardData.length === 0) {
    return (
      <DashboardLayout activeTab="leaderboard">
        <div className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2">
              {t.leaderboard.title}
            </h1>
            <p className="text-gray-400">{t.leaderboard.subtitle}</p>
          </div>

          <div className="bg-gradient-to-br from-[#1A1D2E]/80 to-[#000000]/80 backdrop-blur-md border border-[#323232]/50 rounded-lg overflow-hidden glass p-8 text-center">
            <div className="flex flex-col items-center justify-center py-12">
              <Trophy className="w-16 h-16 text-gray-500 mb-4" />
              <h2 className="text-xl font-bold text-white mb-2">
                {t.leaderboard.emptyTitle || "Leaderboard is empty"}
              </h2>
              <p className="text-gray-400 mb-6 max-w-md mx-auto">
                {t.leaderboard.emptyDescription ||
                  "No users have qualified for the leaderboard yet. Be the first to invite friends!"}
              </p>
              <Button
                onClick={() => router.push("/dashboard/referrals")}
                className="bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] text-black"
              >
                {t.leaderboard.inviteFriends || "Invite Friends"}
              </Button>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-700" />;
      default:
        return <Trophy className="w-5 h-5 text-gray-500" />;
    }
  };

  const getRankStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-500/20 to-yellow-400/20 border-yellow-500/30 text-yellow-500";
      case 2:
        return "bg-gradient-to-r from-gray-400/20 to-gray-300/20 border-gray-400/30 text-gray-400";
      case 3:
        return "bg-gradient-to-r from-amber-700/20 to-amber-600/20 border-amber-700/30 text-amber-700";
      default:
        return "bg-[#171616]/50 border-[#323232]/50 text-gray-400";
    }
  };

  return (
    <DashboardLayout activeTab="leaderboard">
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2">
            {t.leaderboard.title}
          </h1>
          <p className="text-gray-400">{t.leaderboard.subtitle}</p>
        </div>

        {/* Top 3 Podium - Only show if we have at least 3 entries */}
        {leaderboardData.length >= 3 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[1, 0, 2].map((position) => {
              const entry = leaderboardData[position];
              return (
                <div
                  key={entry.rank}
                  className={`relative p-6 rounded-lg border backdrop-blur-md glass ${getRankStyle(entry.rank)}`}
                  style={{ order: position === 0 ? 2 : position === 1 ? 1 : 3 }}
                >
                  <div className="text-center">
                    <div className="flex justify-center mb-4">
                      {getRankIcon(entry.rank)}
                    </div>
                    <div className="text-2xl font-bold mb-2">#{entry.rank}</div>
                    <div className="text-lg font-semibold text-white mb-2">
                      {entry.name || entry.userId}
                    </div>
                    <div className="text-sm opacity-75">
                      {entry.qualifiedReferrals} {t.leaderboard.usersReferred}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Full Leaderboard Table */}
        <div className="bg-gradient-to-br from-[#1A1D2E]/80 to-[#000000]/80 backdrop-blur-md border border-[#323232]/50 rounded-lg overflow-hidden glass">
          <div className="p-6 border-b border-[#323232]/50 bg-gradient-to-r from-[#FA9B51]/10 to-[#3B82F6]/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <TrendingUp className="w-6 h-6 text-[#FA9B51] mr-3" />
                <h2 className="text-xl font-bold text-white">
                  {t.leaderboard.completeRankings || "Complete Rankings"}
                </h2>
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <Users className="w-4 h-4 mr-1" />
                {leaderboardData.length}{" "}
                {t.leaderboard.participants || "participants"}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-[#171616]/80 to-[#1A1D2E]/80">
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    {t.leaderboard.rank}
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    {t.leaderboard.user}
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    {t.leaderboard.referrals}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#323232]/50">
                {leaderboardData.map((entry) => (
                  <tr
                    key={entry.rank}
                    className="hover:bg-[#171616]/50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div
                          className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-sm border ${getRankStyle(
                            entry.rank,
                          )}`}
                        >
                          {entry.rank <= 3
                            ? getRankIcon(entry.rank)
                            : entry.rank}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] text-white font-bold mr-3">
                          {entry.name
                            ? entry.name.charAt(0)
                            : entry.userId.charAt(0)}
                        </div>
                        <div className="text-white font-medium">
                          {entry.name || entry.userId}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-400">
                      {entry.qualifiedReferrals} {t.leaderboard.usersReferred}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
