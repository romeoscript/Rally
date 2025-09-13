// components/dashboard/DashboardClient.tsx - COMPLETE FILE
"use client"

import { useEffect, useState, useCallback } from "react"
import { Eye, EyeOff, LogOut, Heart } from "lucide-react"
import DashboardLayout from "@/components/dashboard/layout"
// Keep your existing import - it was perfect!
import ReownWalletButton from "@/components/wallet/reown-wallet-button"
import MainBalanceCard from "./MainBalanceCard"
import ReferralBonusCard from "./ReferralBonusCard"
import CommunityRewardCard from "./community-reward-card"
import TotalBalanceCard from "./total-balance-card"
import RecentPurchases from "@/components/dashboard/recent-purchases"
import TransactionHistory from "@/components/dashboard/transaction-history"
import SmartContractStatusPopup from "./SmartContractStatusPopup"
import PurchaseModal from "./PurchaseModal"
import { useLanguage } from "@/contexts/language-context"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "../ui/button"
import { Skeleton } from "../ui/skeleton"
import Image from "next/image"
import { useUser } from "@/contexts/UserContext"
import { useWalletConnection } from "@/hooks/use-wallet-connection"
import { useWalletStore } from "@/lib/stores/wallet.store"
import { useDashboardStore } from "@/lib/stores/dashboard.store"
import { cryptoIcons } from "@/lib/constants"
import { StoryContestDashboardCard } from "@/components/StoryContestDashboardCard"
import { useStoryContest } from "@/hooks/useStoryContest"
import { toast } from "sonner"

type WalletAsset = {
  symbol: string
  name: string
  balance: string
  value: string
  tokenType: string
}

// Loading component
function LoadingContent() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <Skeleton className="h-8 w-48 bg-gray-700 mb-2" />
          <Skeleton className="h-5 w-64 bg-gray-700" />
        </div>
        <Skeleton className="h-10 w-32 bg-gray-700" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-[#1A1D2E] border border-[#323232] rounded-lg p-6">
            <Skeleton className="h-6 w-32 bg-gray-700 mb-4" />
            <Skeleton className="h-8 w-20 bg-gray-700 mb-2" />
            <Skeleton className="h-4 w-40 bg-gray-700" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function DashboardClient() {
  const { t } = useLanguage()
  const { user, isLoading: isUserLoading, logout } = useUser()
  
  const {
    isWalletConnected,
    walletAddress,
    walletBalances,
    isLoading: isWalletLoading,
    error: walletError,
    handleDisconnectWallet,
  } = useWalletConnection(user?.walletAddress as string | undefined)

  const { setWalletConnection } = useWalletStore()
  const { dashboardData, isLoading: isDashboardLoading, fetchDashboardData } = useDashboardStore()
  const { submission: storySubmission } = useStoryContest()

  const [showAssets, setShowAssets] = useState(true)
  const [showSmartContractPopup, setShowSmartContractPopup] = useState(false)
  const [showPurchaseModal, setShowPurchaseModal] = useState(false)
  const [initialAmount, setInitialAmount] = useState<number | undefined>(undefined)

  // Memoize fetchDashboardData to prevent infinite re-renders
  const stableFetchDashboardData = useCallback(() => {
    if (isWalletConnected && walletAddress) {
      fetchDashboardData()
    }
  }, [isWalletConnected, walletAddress, fetchDashboardData])

  // Trigger popup after wallet/dashboard are ready
  useEffect(() => {
    if (isWalletConnected && !isWalletLoading && !isDashboardLoading) {
      const timer = setTimeout(() => setShowSmartContractPopup(true), 1200)
      return () => clearTimeout(timer)
    }
  }, [isWalletConnected, isWalletLoading, isDashboardLoading])

  // Sync wallet state and fetch dashboard when connected
  useEffect(() => {
    stableFetchDashboardData()

    setWalletConnection({
      wallet: walletAddress
        ? {
            id: walletAddress,
            address: walletAddress,
            network: "solana",
            isPrimary: true,
            status: "CONNECTED",
          }
        : null,
      balances: walletBalances,
      isConnected: isWalletConnected,
      isLoading: isWalletLoading,
      error: walletError,
    })
  }, [
    isWalletConnected,
    walletAddress,
    walletBalances,
    isWalletLoading,
    walletError,
    stableFetchDashboardData,
    setWalletConnection,
  ])

  const handlePopupAcknowledge = useCallback(() => setShowSmartContractPopup(false), [])
  
  const handleDonate = useCallback((amount: number) => {
    setInitialAmount(amount)
    setShowSmartContractPopup(false)
    setShowPurchaseModal(true)
  }, [])

  // Enhanced user check - redirect immediately if no user
  useEffect(() => {
    if (!isUserLoading && !user) {
      const redirectTimer = setTimeout(() => {
        if (typeof window !== 'undefined') {
          console.log('🔧 No user found, redirecting to sign-in...');
          window.location.href = '/auth/sign-in';
        }
      }, 100); // Very short delay to ensure clean render cycle
      
      return () => clearTimeout(redirectTimer);
    }
  }, [user, isUserLoading]);

  // Process pending referral code for Google signup users
  useEffect(() => {
    const processPendingReferral = async () => {
      try {
        const pendingReferralCode = localStorage.getItem('pendingReferralCode')
        if (pendingReferralCode && user) {
          console.log("Processing pending referral code for Google user:", pendingReferralCode)
          
          const response = await fetch("/api/process-pending-referral", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ referralCode: pendingReferralCode }),
          })

          const data = await response.json()

          if (data.success) {
            toast.success(data.message)
            localStorage.removeItem('pendingReferralCode')
          } else {
            toast.error(data.message)
          }
        }
      } catch (error) {
        console.error("Error processing pending referral for Google user:", error)
      }
    }

    // Only process if user is loaded and we have a pending referral
    if (!isUserLoading && user) {
      processPendingReferral()
    }
  }, [isUserLoading, user]);

  // Show loading skeleton while user context is loading
  if (isUserLoading) {
    return (
      <DashboardLayout activeTab="dashboard">
        <div className="p-6">
          <LoadingContent />
        </div>
      </DashboardLayout>
    )
  }

  // Return loading state while redirect is happening if no user
  if (!user) {
    return (
      <DashboardLayout activeTab="dashboard">
        <div className="p-6">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FA9B51] mx-auto mb-4"></div>
              <p className="text-gray-400">Redirecting to sign in...</p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Show loading while wallet/dashboard data is loading
  if (isWalletLoading || isDashboardLoading) {
    return (
      <DashboardLayout activeTab="dashboard">
        <div className="p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <Skeleton className="h-8 w-48 bg-gray-700 mb-2" />
              <Skeleton className="h-5 w-64 bg-gray-700" />
            </div>
            <Skeleton className="h-10 w-32 bg-gray-700" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-[#1A1D2E] border border-[#323232] rounded-lg p-6">
                <Skeleton className="h-6 w-32 bg-gray-700 mb-4" />
                <Skeleton className="h-8 w-20 bg-gray-700 mb-2" />
                <Skeleton className="h-4 w-40 bg-gray-700" />
              </div>
            ))}
          </div>

          <div className="bg-[#1A1D2E] border border-[#323232] rounded-lg p-6 mb-8">
            <Skeleton className="h-6 w-32 bg-gray-700 mb-4" />
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <Skeleton className="h-8 w-8 rounded-full bg-gray-700" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-20 bg-gray-700 mb-1" />
                    <Skeleton className="h-3 w-32 bg-gray-700" />
                  </div>
                  <Skeleton className="h-4 w-16 bg-gray-700" />
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <Skeleton className="h-6 w-48 bg-gray-700 mb-4" />
            <RecentPurchases purchases={[]} isLoading={true} />
          </div>

          <div>
            <Skeleton className="h-6 w-48 bg-gray-700 mb-4" />
            <TransactionHistory transactions={[]} isLoading={true} />
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout activeTab="dashboard">
      <div className="p-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white font-syne mb-2">
              {t.dashboard.welcome}
            </h1>
            <p className="text-gray-400">
              {user?.name
                ? `Welcome back, ${user.name || user.email}`
                : t.dashboard.welcome}
            </p>
          </div>
          {isWalletConnected ? (
            <div className="flex items-center gap-2">
              <div className="bg-[#1A1D2E] rounded-lg px-4 py-2 border border-[#323232]">
                <p className="text-sm text-gray-400">{t.dashboard.connectedWallet}</p>
                <p className="text-[#FA9B51] font-mono mt-1">
                  {walletAddress?.substring(0, 4)}...
                  {walletAddress?.substring(walletAddress.length - 5)}
                </p>
              </div>
              <Button
                onClick={handleDisconnectWallet}
                className="h-[64px] bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] text-black font-bold font-plex px-4 py-2 rounded-lg hover:scale-105 transition-transform flex items-center gap-2 shadow-lg shadow-[#FA9B51]/25"
                title={t.dashboard.disconnectWallet}
              >
                <LogOut size={16} className="text-black" />
                {t.dashboard.disconnectWallet}
              </Button>
            </div>
          ) : (
            // Use Solana-only wallet button
            <ReownWalletButton />
          )}
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <MainBalanceCard />
          <ReferralBonusCard />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <CommunityRewardCard />
          <TotalBalanceCard />
        </div>

        {/* Story Contest Card */}
        <div className="mb-8">
          <StoryContestDashboardCard submission={storySubmission} />
        </div>

        {/* Support Development Button */}
        <div className="mb-8">
          <Button
            onClick={() => setShowSmartContractPopup(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg flex items-center gap-2"
          >
            <Heart size={18} />
            Support Development
          </Button>
        </div>

        {/* Wallet Assets Section */}
        {isWalletConnected && (
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-white">{t.dashboard.walletAssets}</h2>
              <button
                onClick={() => setShowAssets(!showAssets)}
                className="flex items-center text-gray-400 hover:text-white text-sm"
              >
                {showAssets ? (
                  <>
                    <EyeOff size={16} className="mr-1" />
                    {t.dashboard.hideAssets}
                  </>
                ) : (
                  <>
                    <Eye size={16} className="mr-1" />
                    {t.dashboard.showAssets}
                  </>
                )}
              </button>
            </div>

            {showAssets && (
              <div className="bg-[#1A1D2E]/50 border border-[#323232]/50 rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="border-[#323232]/50">
                      <TableHead className="text-gray-300">{t.dashboard.asset}</TableHead>
                      <TableHead className="text-gray-300">{t.dashboard.balance}</TableHead>
                      <TableHead className="text-gray-300">{t.dashboard.value}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isWalletLoading ? (
                      Array.from({ length: 3 }).map((_, i) => (
                        <TableRow key={i} className="border-[#323232]/50">
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <Skeleton className="h-8 w-8 rounded-full" />
                              <Skeleton className="h-4 w-16" />
                            </div>
                          </TableCell>
                          <TableCell>
                            <Skeleton className="h-4 w-20" />
                          </TableCell>
                          <TableCell>
                            <Skeleton className="h-4 w-16" />
                          </TableCell>
                        </TableRow>
                      ))
                    ) : walletBalances && walletBalances.length > 0 ? (
                      walletBalances.map((asset, index) => {
                        const icon = cryptoIcons[asset.symbol as keyof typeof cryptoIcons]
                        return (
                          <TableRow key={`${asset.symbol}-${index}`} className="border-[#323232]/50">
                            <TableCell>
                              <div className="flex items-center space-x-3">
                                {icon ? (
                                  <Image
                                    src={icon}
                                    alt={asset.symbol}
                                    width={32}
                                    height={32}
                                    className="rounded-full"
                                  />
                                ) : (
                                  <div className="w-8 h-8 bg-[#FA9B51] rounded-full flex items-center justify-center text-black font-bold text-xs">
                                    {asset.symbol.slice(0, 2)}
                                  </div>
                                )}
                                <div>
                                  <div className="text-white font-medium">{asset.symbol}</div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-white">
                              {showAssets ? asset.balance : "••••••"}
                            </TableCell>
                            <TableCell className="px-6 py-4 whitespace-nowrap text-[#FA9B51]">
                              {showAssets ? asset.value : "••••••"}
                            </TableCell>
                          </TableRow>
                        )
                      })
                    ) : (
                      <TableRow className="border-[#323232]/50">
                        <TableCell colSpan={3} className="text-center text-gray-400 py-8">
                          {t.dashboard.noAssets || "No assets found"}
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        )}

        {/* Recent Purchases and Transaction History */}
        {isWalletConnected ? (
          <>
            <div className="mb-8">
              <h2 className="text-xl font-bold text-white mb-4">{t.dashboard.recentPurchases}</h2>
              <RecentPurchases purchases={dashboardData?.purchases || []} isLoading={false} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white mb-4">{t.dashboard.transactionHistory}</h2>
              <TransactionHistory transactions={dashboardData?.transactions || []} isLoading={false} />
            </div>
          </>
        ) : (
          <div className="bg-[#1A1D2E] rounded-lg p-8 text-center border border-[#323332]">
            <h2 className="text-xl font-bold text-white mb-2">{t.dashboard.connectWallet}</h2>
            <p className="text-gray-400 mb-6">{t.dashboard.connectWalletCta}</p>
            {/* Use Solana-only wallet button */}
            <ReownWalletButton />
          </div>
        )}
      </div>

      {/* Modals */}
      <SmartContractStatusPopup
        isOpen={showSmartContractPopup}
        onClose={() => setShowSmartContractPopup(false)}
        onAcknowledge={handlePopupAcknowledge}
        onDonate={handleDonate}
        showOnFirstLogin={false}
      />

      <PurchaseModal
        isOpen={showPurchaseModal}
        onClose={() => setShowPurchaseModal(false)}
        initialAmount={initialAmount}
      />
    </DashboardLayout>
  )
}