"use client"
import type React from "react"
import { useRouter, usePathname } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { LayoutDashboard, Trophy, Users, Settings, LogOut, Menu, X } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { LanguageSelector } from "@/components/common/language-selector"
import { useState, useEffect } from "react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { useUser } from "@/contexts/UserContext"
import { useWalletStore } from "@/lib/stores/wallet.store"
import {
  DashboardShimmer,
  LeaderboardShimmer,
  ReferralsShimmer,
  SettingsShimmer,
} from "@/components/common/shimmer-layout"
import { Loader } from "@/components/common/loader"
import { authClient } from "@/lib/auth/auth-client"

type DashboardLayoutProps = {
  children: React.ReactNode
  activeTab: "dashboard" | "leaderboard" | "referrals" | "settings"
}

export default function DashboardLayout({ children, activeTab }: DashboardLayoutProps) {
  const router = useRouter()
  const pathname = usePathname()
  const { t } = useLanguage()
  const { user } = useUser()
  const { disconnectWallet } = useWalletStore()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [loadingTab, setLoadingTab] = useState<string | null>(null)
  const [currentChildrenKey, setCurrentChildrenKey] = useState(pathname)

  const handleLogout = async () => {
    console.log('🚀 LOGOUT: Starting logout process...');
    setIsLoading(true)
    setLoadingTab("logout")
    
    try {
      console.log('🚀 LOGOUT: Step 1 - Calling authClient.signOut...');
      console.log('🚀 LOGOUT: Auth client available:', !!authClient);
      console.log('🚀 LOGOUT: Auth client signOut method:', typeof authClient?.signOut);
      
      // Call signOut with appropriate cache strategy
      const cacheStrategy = process.env.NODE_ENV === 'development' ? 'no-store' : 'default';
      console.log('🚀 LOGOUT: Using cache strategy:', cacheStrategy);
      
      const signOutPromise = authClient.signOut({ fetchOptions: { cache: cacheStrategy } });
      console.log('🚀 LOGOUT: SignOut promise created, awaiting...');
      
      const result = await Promise.race([
        signOutPromise,
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('SignOut timeout after 10 seconds')), 10000)
        )
      ]);
      
      console.log('🚀 LOGOUT: Step 1 - SignOut successful:', result);
      
      console.log('🚀 LOGOUT: Step 2 - Starting cleanup...');
      
      // Clear local state immediately
      console.log('🚀 LOGOUT: Step 2a - Disconnecting wallet...');
      disconnectWallet()
      console.log('🚀 LOGOUT: Step 2a - Wallet disconnected');
      
      // Clear app-specific storage
      console.log('🚀 LOGOUT: Step 2b - Clearing storage...');
      localStorage.removeItem("walletAddress")
      sessionStorage.clear()
      console.log('🚀 LOGOUT: Step 2b - Storage cleared');
      
      // Clear auth-related cookies
      console.log('🚀 LOGOUT: Step 2c - Clearing cookies...');
      const authCookies = ['better-auth.session_token', '__secure_session', 'session'];
      authCookies.forEach(cookieName => {
        const before = document.cookie;
        document.cookie = `${cookieName}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
        document.cookie = `${cookieName}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=${window.location.hostname}`;
        document.cookie = `${cookieName}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.${window.location.hostname}`;
        const after = document.cookie;
        console.log(`🚀 LOGOUT: Cleared cookie ${cookieName}, before: ${before}, after: ${after}`);
      });
      console.log('🚀 LOGOUT: Step 2c - Cookies cleared');
      
      // Immediate redirect without timeout
      console.log('🚀 LOGOUT: Step 2d - Preparing redirect...');
      const redirectUrl = "/auth/sign-in?" + Date.now();
      console.log('🚀 LOGOUT: Redirect URL:', redirectUrl);
      
      if (process.env.NODE_ENV === 'development') {
        console.log('🚀 LOGOUT: Step 2d - Using window.location.replace for development');
        window.location.replace(redirectUrl);
      } else {
        console.log('🚀 LOGOUT: Step 2d - Using window.location.href for production');
        window.location.href = redirectUrl;
      }
      console.log('🚀 LOGOUT: Step 2d - Redirect initiated');
      
    } catch (error) {
      console.error('🚀 LOGOUT: Step 1 - SignOut failed:', error);
      console.error('🚀 LOGOUT: Error details:', {
        name: error?.name,
        message: error?.message,
        stack: error?.stack,
        cause: error?.cause
      });
      
      console.log('🚀 LOGOUT: Step 2 - Proceeding with cleanup despite error...');
      
      // Even if authClient.signOut fails, proceed with cleanup and redirect
      try {
        console.log('🚀 LOGOUT: Step 2a - Disconnecting wallet (error path)...');
        disconnectWallet()
        console.log('🚀 LOGOUT: Step 2a - Wallet disconnected (error path)');
        
        console.log('🚀 LOGOUT: Step 2b - Clearing storage (error path)...');
        localStorage.removeItem("walletAddress")
        sessionStorage.clear()
        console.log('🚀 LOGOUT: Step 2b - Storage cleared (error path)');
        
        console.log('🚀 LOGOUT: Step 2c - Clearing cookies (error path)...');
        const authCookies = ['better-auth.session_token', '__secure_session', 'session'];
        authCookies.forEach(cookieName => {
          const before = document.cookie;
          document.cookie = `${cookieName}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
          document.cookie = `${cookieName}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=${window.location.hostname}`;
          document.cookie = `${cookieName}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.${window.location.hostname}`;
          const after = document.cookie;
          console.log(`🚀 LOGOUT: Cleared cookie ${cookieName} (error path), before: ${before}, after: ${after}`);
        });
        console.log('🚀 LOGOUT: Step 2c - Cookies cleared (error path)');
        
        console.log('🚀 LOGOUT: Step 2d - Force redirect (error path)...');
        const redirectUrl = "/auth/sign-in?" + Date.now();
        console.log('🚀 LOGOUT: Redirect URL (error path):', redirectUrl);
        
        if (process.env.NODE_ENV === 'development') {
          console.log('🚀 LOGOUT: Using window.location.replace (error path)');
          window.location.replace(redirectUrl);
        } else {
          console.log('🚀 LOGOUT: Using window.location.href (error path)');
          window.location.href = redirectUrl;
        }
        console.log('🚀 LOGOUT: Force redirect initiated (error path)');
        
      } catch (cleanupError) {
        console.error('🚀 LOGOUT: Cleanup also failed:', cleanupError);
        console.log('🚀 LOGOUT: Last resort - forcing redirect...');
        window.location.href = "/auth/sign-in";
      }
    }
  }

  const handleNavigation = (path: string, _itemName: string, tabName: string) => {
    if (pathname === path) return
    setIsLoading(true)
    setLoadingTab(tabName)
    setIsMobileMenuOpen(false)
    setCurrentChildrenKey(path)
    router.push(path)
  }

  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false)
        setLoadingTab(null)
      }, 2500)
      return () => clearTimeout(timer)
    }
  }, [isLoading])

  useEffect(() => {
    setCurrentChildrenKey(pathname)
  }, [pathname])

  const navItems = [
    {
      name: t.dashboard?.title || "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
      active: activeTab === "dashboard",
      tabName: "dashboard",
    },
    {
      name: t.leaderboard?.title || "Leaderboard",
      path: "/dashboard/leaderboard",
      icon: Trophy,
      active: activeTab === "leaderboard",
      tabName: "leaderboard",
    },
    {
      name: t.referrals?.title || "Referrals",
      path: "/dashboard/referrals",
      icon: Users,
      active: activeTab === "referrals",
      tabName: "referrals",
    },
    {
      name: t.settings?.title || "Settings",
      path: "/dashboard/settings",
      icon: Settings,
      active: activeTab === "settings",
      tabName: "settings",
    },
  ]

  const displayName = user?.name || user?.email || "User"

  const renderShimmer = () => {
    switch (loadingTab) {
      case "dashboard":
        return <DashboardShimmer />
      case "leaderboard":
        return <LeaderboardShimmer />
      case "referrals":
        return <ReferralsShimmer />
      case "settings":
        return <SettingsShimmer />
      case "logout":
        return (
          <div className="flex items-center justify-center h-full">
            <Loader size="lg" text="Logging out..." />
          </div>
        )
      default:
        return <DashboardShimmer />
    }
  }

  return (
    <div className="min-h-screen bg-black flex flex-col relative overflow-x-hidden">
      {/* Header */}
      <header className="bg-black border-b border-[#323232]/50 py-4 px-4 md:px-6 relative z-50">
        <div className="mx-auto w-full max-w-screen-2xl flex justify-between items-center">
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden mr-2 text-gray-400 hover:text-white hover:bg-[#171616]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>

            {/* Clickable RallyPoint logo with hover zoom, returns to landing page */}
            <Link
              href="/"
              className="group flex items-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FA9B51] rounded-md"
              aria-label="Return to landing page"
            >
              <Image
                src="/rt-logo.svg"
                alt="RallyPoint"
                width={32}
                height={32}
                className="transition-transform duration-200 group-hover:scale-110"
                priority
                unoptimized
                style={{ width: '32px', height: '32px' }}
              />
              <span className="ml-2 text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent font-syne group-hover:from-orange-400 group-hover:to-orange-600 transition-all duration-200">
                RallyPoint
              </span>
              <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <LanguageSelector />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="w-10 h-10 text-white font-extrabold shadow-lg cursor-pointer">
                  <AvatarFallback className="bg-orange-300 text-black text-lg">
                    {displayName.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-50 bg-[#1A1D2E] border-[#323232]/50 text-white font-plex mr-2 pr-2"
                align="end"
              >
                <DropdownMenuLabel className="p-4">
                  <p className="text-sm font-medium">{displayName}</p>
                  <p className="text-xs text-gray-400 mt-1">{user?.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-[#323232]/50" />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="flex items-center px-4 py-3 text-sm hover:bg-[#171616] hover:text-[#FA9B51] focus:bg-[#171616] focus:text-[#FA9B51] cursor-pointer"
                >
                  <LogOut size={16} className="mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex flex-1 relative z-10">
        {/* Sidebar (desktop) */}
        <aside className="hidden md:block w-64 bg-black border-r border-[#323232]/50">
          <nav className="p-4">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => handleNavigation(item.path, item.name, item.tabName)}
                    className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                      item.active
                        ? "bg-gradient-to-r from-[#FA9B51]/20 to-[#FF8A3D]/20 text-[#FA9B51] border border-[#FA9B51]/30"
                        : "text-white hover:bg-[#171616] hover:text-[#FA9B51]"
                    }`}
                  >
                    <item.icon size={20} className="mr-3" />
                    <span className="font-medium font-plex">{item.name}</span>
                    {item.active && <span className="ml-auto w-2 h-2 bg-[#FA9B51] rounded-full"></span>}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 bg-black/95 backdrop-blur-md">
            <div className="flex flex-col h-full bg-black">
              <div className="p-4 border-b border-[#323232]/50 flex justify-between items-center">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group flex items-center focus:outline-none focus:ring-2 focus:ring-[#FA9B51] rounded-md"
                  aria-label="Return to landing page"
                >
                  <Image
                    src="/rt-logo.svg"
                    alt="RallyPoint"
                    width={32}
                    height={32}
                    className="transition-transform duration-200 group-hover:scale-110"
                  />
                  <span className="ml-2 text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent font-syne group-hover:from-orange-400 group-hover:to-orange-600 transition-all duration-200">
                    RallyPoint
                  </span>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-400 hover:text-white hover:bg-[#171616]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X size={24} />
                </Button>
              </div>

              <div className="p-4 border-b border-[#323232]/50 flex items-center">
                <Avatar className="w-12 h-12 bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] text-white font-bold">
                  <AvatarFallback>{displayName.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="ml-3">
                  <p className="text-white font-medium font-plex">{displayName}</p>
                  <p className="text-sm text-gray-400 font-plex">{user?.email}</p>
                </div>
              </div>

              <nav className="flex-1 p-4 overflow-y-auto">
                <ul className="space-y-2">
                  {navItems.map((item) => (
                    <li key={item.name}>
                      <button
                        onClick={() => handleNavigation(item.path, item.name, item.tabName)}
                        className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                          item.active
                            ? "bg-gradient-to-r from-[#FA9B51]/20 to-[#FF8A3D]/20 text-[#FA9B51] border border-[#FA9B51]/30"
                            : "text-white hover:bg-[#171616] hover:text-[#FA9B51]"
                        }`}
                      >
                        <item.icon size={20} className="mr-3" />
                        <span className="font-medium font-plex">{item.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="p-4 border-t border-[#323232]/50">
                <Button
                  variant="ghost"
                  className="flex items-center w-full px-4 py-3 text-white hover:text-[#FA9B51] hover:bg-[#171616] font-plex"
                  onClick={handleLogout}
                >
                  <LogOut size={20} className="mr-3" />
                  <span className="font-medium">Logout</span>
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          {/* constrain width so 100% browser zoom fits nicely on all screens */}
          <div className="h-full w-full max-w-screen-2xl mx-auto px-4 md:px-6 lg:px-8 py-4">
            {isLoading ? <>{renderShimmer()}</> : <div key={currentChildrenKey}>{children}</div>}
          </div>
        </main>
      </div>
    </div>
  )
}