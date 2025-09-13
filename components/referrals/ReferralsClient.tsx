"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import DashboardLayout from "@/components/dashboard/layout"
import { Copy, QrCode, Download, Users, Gift, Share2, ExternalLink, CheckCircle, TrendingUp } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { getReferralData, generateAndSaveReferralId } from "@/actions/refferalAction"
import type { User } from "better-auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn, extractReferralCode } from "@/lib/utils"

type ReferralData = {
  id: number
  name: string
  amount: string
  date: string
  status: string
}

type ReferralResponseData = {
  referralLink: string
  totalReferrals: number
  qualifiedReferrals: number
  totalEarned: number
  referrals: ReferralData[]
}

type ReferralsClientProps = {
  user: User
  initialReferralData?: ReferralResponseData | null
}

export default function ReferralsClient({ user, initialReferralData }: ReferralsClientProps) {
  const router = useRouter()
  const { t } = useLanguage()
  const [isLoading, setIsLoading] = useState(!initialReferralData)
  const [referralUrl, setReferralUrl] = useState("")
  const [copied, setCopied] = useState(false)
  const [showQRCode, setShowQRCode] = useState(false)
  const [referrals, setReferrals] = useState<ReferralData[]>([])
  const [totalReferrals, setTotalReferrals] = useState(0)
  const [qualifiedReferrals, setQualifiedReferrals] = useState(0)
  const [totalEarned, setTotalEarned] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [referralCode, setReferralCode] = useState("")

  useEffect(() => {
    if (initialReferralData) {
      setReferralUrl(initialReferralData.referralLink)
      setReferralCode(extractReferralCode(initialReferralData.referralLink || ""))
      setReferrals(initialReferralData.referrals)
      setTotalReferrals(initialReferralData.totalReferrals)
      setQualifiedReferrals(initialReferralData.qualifiedReferrals)
      setTotalEarned(initialReferralData.totalEarned)
      setIsLoading(false)
    } else {
      async function fetchData() {
        setIsLoading(true)
        const response = await getReferralData()
        setIsLoading(false)
        if (response.redirect) {
          router.push(response.redirect)
          return
        }
        if (!response.success || !response.data) {
          setError(response.error || "Failed to load referral data")
          return
        }
        setReferralUrl(response.data.referralLink)
        setReferralCode(extractReferralCode(response.data.referralLink || ""))
        setReferrals(response.data.referrals)
        setTotalReferrals(response.data.totalReferrals)
        setQualifiedReferrals(response.data.qualifiedReferrals)
        setTotalEarned(response.data.totalEarned)
      }
      fetchData()
    }
  }, [initialReferralData, router])

  const handleGenerateReferralCode = async () => {
    setIsGenerating(true)
    setError(null)
    try {
      const response = await generateAndSaveReferralId()
      if (!response.success) {
        setError(response.error || "Failed to generate referral code")
        setIsGenerating(false)
        return
      }
      const referralResponse = await getReferralData()
      setIsGenerating(false)
      if (referralResponse.redirect) {
        router.push(referralResponse.redirect)
        return
      }
      if (!referralResponse.success || !referralResponse.data) {
        setError(referralResponse.error || "Failed to load referral data")
        return
      }
      setReferralUrl(referralResponse.data.referralLink)
      setReferralCode(extractReferralCode(referralResponse.data.referralLink || ""))
      setReferrals(referralResponse.data.referrals)
      setTotalReferrals(referralResponse.data.totalReferrals)
      setQualifiedReferrals(referralResponse.data.qualifiedReferrals)
      setTotalEarned(referralResponse.data.totalEarned)
    } catch (err) {
      console.error("Error generating referral code:", err)
      setError("An unexpected error occurred")
      setIsGenerating(false)
    }
  }

  const copyUrlToClipboard = async () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(referralUrl)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch (err) {
        console.error("Failed to copy text: ", err)
      }
    }
  }

  const copyCodeToClipboard = async () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(referralCode)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch (err) {
        console.error("Failed to copy text: ", err)
      }
    }
  }

  const generateQRCode = () => {
    if (typeof window !== "undefined") {
      const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(referralUrl)}`
      const link = document.createElement("a")
      link.href = qrCodeUrl
      link.download = "rally-point-referral-qr.png"
      link.target = "_blank"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  const shareToSocial = (platform: string) => {
    if (typeof window !== "undefined") {
      const text = "Join me on Rally Point and earn crypto rewards! 🚀"
      const urls = {
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(referralUrl)}`,
        telegram: `https://t.me/share/url?url=${encodeURIComponent(referralUrl)}&text=${encodeURIComponent(text)}`,
        whatsapp: `https://wa.me/?text=${encodeURIComponent(text + " " + referralUrl)}`,
      }
      window.open(urls[platform as keyof typeof urls], "_blank")
    }
  }

  if (isLoading) {
    return (
      <DashboardLayout activeTab="referrals" user={user}>
        <div className="flex items-center justify-center h-[60vh]">
          <div className="w-16 h-16 border-4 border-[#FA9B51] border-t-transparent rounded-full animate-spin"></div>
        </div>
      </DashboardLayout>
    )
  }

  if (error && !referralUrl) {
    return (
      <DashboardLayout activeTab="referrals" user={user}>
        <div className="p-4 sm:p-6">
          <div className="text-center text-gray-400 mb-6">{error}</div>
          <div className="flex justify-center">
            <Button
              onClick={handleGenerateReferralCode}
              disabled={isGenerating}
              className="bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] hover:from-[#FF8A3D] hover:to-[#FA9B51] text-white px-6 py-3 rounded-md text-sm font-medium flex items-center"
            >
              {isGenerating ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
              ) : null}
              {isGenerating ? "Generating..." : "Generate Referral Code"}
            </Button>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout activeTab="referrals" user={user}>
      <div className="p-4 sm:p-6">
        {/* Header Section */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2">
            {t.referrals.title}
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">{t.referrals.subtitle}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card className="bg-gradient-to-br from-[#1A1D2E]/80 to-[#000000]/80 backdrop-blur-md border-[#323232]/50">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-400">{t.referrals.totalReferrals}</p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">{totalReferrals}</p>
                </div>
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-[#FA9B51]" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#1A1D2E]/80 to-[#000000]/80 backdrop-blur-md border-[#323232]/50">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-400">Successful Referrals</p>
                  <p className="text-2xl sm:text-3xl font-bold text-white">{qualifiedReferrals}</p>
                </div>
                <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-[#10B981]" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#1A1D2E]/80 to-[#000000]/80 backdrop-blur-md border-[#323232]/50 sm:col-span-2 lg:col-span-1">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-gray-400">{t.referrals.totalEarned}</p>
                  <p className="text-2xl sm:text-3xl font-bold text-[#FA9B51]">{totalEarned} RPT</p>
                </div>
                <Gift className="w-6 h-6 sm:w-8 sm:h-8 text-[#3B82F6]" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Cards */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Referral Link Card */}
          <Card className="bg-gradient-to-br from-[#1A1D2E]/80 to-[#000000]/80 backdrop-blur-md border-[#323232]/50">
            <CardHeader className="flex flex-row items-center p-4 sm:p-6">
              <Share2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#FA9B51] mr-3" />
              <CardTitle className="text-lg sm:text-xl font-bold text-white">{t.referrals.yourReferralLink}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <div className="space-y-4">
                {/* Referral URL Input */}
                <div className="flex flex-col sm:flex-row">
                  <Input
                    type="text"
                    value={referralUrl}
                    readOnly
                    className="flex-1 bg-[#171616]/80 backdrop-blur-sm border-[#323232]/50 text-white rounded-md sm:rounded-l-md sm:rounded-r-none focus:ring-0 focus:border-[#323232]/50 mb-2 sm:mb-0"
                  />
                  <div className="flex">
                    <Button
                      onClick={copyUrlToClipboard}
                      className="bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] hover:from-[#FF8A3D] hover:to-[#FA9B51] text-black px-4 sm:px-6 py-3 flex items-center rounded-l-md sm:rounded-l-none rounded-r-none flex-1 sm:flex-none"
                    >
                      <Copy size={16} className="mr-2" />
                      <span className="text-xs sm:text-sm">{copied ? t.referrals.copied : t.referrals.copy}</span>
                    </Button>
                    <Button
                      onClick={() => setShowQRCode(!showQRCode)}
                      className="bg-[#171616]/80 border-t border-r border-b border-[#323232]/50 text-gray-400 hover:text-[#FA9B51] px-3 sm:px-4 py-3 rounded-l-none rounded-r-md"
                      title={t.referrals.generateQR}
                      variant="ghost"
                    >
                      <QrCode size={16} />
                    </Button>
                  </div>
                </div>

                {/* only code of referral code */}

                 <div className="flex flex-col sm:flex-row">
                  <Input
                    type="text"
                    value={referralCode}
                    readOnly
                    className="flex-1 bg-[#171616]/80 backdrop-blur-sm border-[#323232]/50 text-white rounded-md sm:rounded-l-md sm:rounded-r-none focus:ring-0 focus:border-[#323232]/50 mb-2 sm:mb-0"
                  />
                  <div className="flex">
                    <Button
                      onClick={copyCodeToClipboard}
                      className="bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] hover:from-[#FF8A3D] hover:to-[#FA9B51] text-black px-4 sm:px-6 py-3 flex items-center rounded-l-md sm:rounded-l-none rounded-r-none flex-1 sm:flex-none"
                    >
                      <Copy size={16} className="mr-2" />
                      <span className="text-xs sm:text-sm">{copied ? t.referrals.copied : t.referrals.copy}</span>
                    </Button>
                    
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-gray-400">{t.referrals.shareText}</p>

                {/* Social Media Buttons - Responsive */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                  {[
                    {
                      name: "Twitter",
                      color: "from-blue-500 to-blue-600",
                      platform: "twitter",
                    },
                    {
                      name: "Telegram",
                      color: "from-blue-400 to-blue-500",
                      platform: "telegram",
                    },
                    {
                      name: "WhatsApp",
                      color: "from-green-500 to-green-600",
                      platform: "whatsapp",
                    },
                  ].map((social) => (
                    <Button
                      key={social.name}
                      onClick={() => shareToSocial(social.platform)}
                      className={cn(
                        `bg-gradient-to-r ${social.color} text-white px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-medium flex items-center justify-center w-full`,
                        "hover:opacity-90 transition-opacity",
                      )}
                    >
                      <ExternalLink size={14} className="mr-1 sm:mr-2" />
                      <span className="truncate">{social.name}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {/* QR Code Section - Responsive */}
              {showQRCode && (
                <div className="mt-6 flex flex-col items-center p-4 sm:p-6 bg-white rounded-lg">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(referralUrl)}`}
                    alt="Referral QR Code"
                    className="border border-gray-300 rounded mb-3 w-32 h-32 sm:w-36 sm:h-36"
                  />
                  <Button
                    onClick={generateQRCode}
                    className="bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] hover:from-[#FF8A3D] hover:to-[#FA9B51] text-black px-3 py-2 text-xs sm:text-sm font-medium flex items-center"
                  >
                    <Download size={14} className="mr-1 text-black" />
                    {t.referrals.downloadQR}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* How It Works Card */}
          <Card className="bg-gradient-to-br from-[#1A1D2E]/80 to-[#000000]/80 backdrop-blur-md border-[#323232]/50">
            <CardHeader className="flex flex-row items-center p-4 sm:p-6">
              <Gift className="w-5 h-5 sm:w-6 sm:h-6 text-[#3B82F6] mr-3" />
              <CardTitle className="text-lg sm:text-xl font-bold text-white">How It Works</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <div className="space-y-6">
                {/* Referral Steps */}
                <div className="space-y-4">
                  {[
                    {
                      step: "1",
                      title: "Share Your Link",
                      desc: "Send your unique referral link to friends",
                    },
                    {
                      step: "2",
                      title: "They Sign Up",
                      desc: "Friends create accounts using your link",
                    },
                    {
                      step: "3",
                      title: "Their First Purchase",
                      desc: "Friends make their first token purchase to count as a referral",
                    },
                    {
                      step: "4",
                      title: "Earn Bonuses",
                      desc: "Receive RPT bonuses based on total qualified referrals",
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] text-white font-bold text-xs sm:text-sm flex-shrink-0">
                        {item.step}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-white font-medium text-sm sm:text-base">{item.title}</h3>
                        <p className="text-gray-400 text-xs sm:text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Referral History Table */}
        <Card className="bg-gradient-to-br from-[#1A1D2E]/80 to-[#000000]/80 backdrop-blur-md border-[#323232]/50">
          <CardHeader className="p-4 sm:p-6 border-b border-[#323232]/50 bg-gradient-to-r from-[#FA9B51]/10 to-[#3B82F6]/10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-[#FA9B51] mr-3" />
                <CardTitle className="text-lg sm:text-xl font-bold text-white">{t.referrals.referralHistory}</CardTitle>
              </div>
              <div className="text-xs sm:text-sm text-gray-400">Total: {totalReferrals} referrals</div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gradient-to-r from-[#171616]/80 to-[#1A1D2E]/80 border-none">
                    <TableHead className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      #
                    </TableHead>
                    <TableHead className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      {t.referrals.name}
                    </TableHead>
                    <TableHead className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      {t.referrals.amount}
                    </TableHead>
                    <TableHead className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      {t.referrals.date}
                    </TableHead>
                    <TableHead className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                      {t.referrals.status}
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {referrals.map((referral) => (
                    <TableRow key={referral.id} className="hover:bg-[#171616]/50 transition-colors border-[#323232]/50">
                      <TableCell className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-gray-400 text-xs sm:text-sm">
                        {referral.id}
                      </TableCell>
                      <TableCell className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] text-white font-bold text-xs sm:text-sm mr-2 sm:mr-3 flex-shrink-0">
                            {referral.name.charAt(0)}
                          </div>
                          <span className="text-white font-medium text-xs sm:text-sm truncate">{referral.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-[#FA9B51] font-medium text-xs sm:text-sm">
                        {referral.amount}
                      </TableCell>
                      <TableCell className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-gray-400 text-xs sm:text-sm">
                        {referral.date}
                      </TableCell>
                      <TableCell className="px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                        <Badge
                          variant="secondary"
                          className={cn(
                            referral.status === "Completed"
                              ? "bg-gradient-to-r from-green-500/20 to-green-400/20 text-green-400 border-green-500/30"
                              : "bg-gradient-to-r from-yellow-500/20 to-yellow-400/20 text-yellow-400 border-yellow-500/30",
                            "px-2 sm:px-3 py-1 text-xs",
                          )}
                        >
                          {referral.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}