"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Mail, RefreshCw } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useState, useEffect } from "react"
import { toast } from "sonner"
import { useLanguage } from "@/contexts/language-context"
import { getVerificationTranslation } from "@/lib/verification-translations"

export default function EmailVerificationPage() {
  const [isResending, setIsResending] = useState(false)
  const [linkStatus, setLinkStatus] = useState<'valid' | 'expired' | 'invalid' | 'unknown'>('unknown')
  const { locale } = useLanguage()
  const t = getVerificationTranslation(locale as "en" | "fr")
  const searchParams = useSearchParams()
  const email = searchParams.get("email") || ""
  const token = searchParams.get("token") || ""

  // Check link status and auto-resend if expired
  useEffect(() => {
    const checkLinkStatus = async () => {
      if (email) {
        setLinkStatus('valid')
        // Process pending referral if email verification is successful
        await processPendingReferralIfExists()
      } else {
        setLinkStatus('invalid')
      }
    }

    const processPendingReferralIfExists = async () => {
      try {
        const pendingReferralCode = localStorage.getItem('pendingReferralCode')
        if (pendingReferralCode) {
          console.log("Processing pending referral code:", pendingReferralCode)
          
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
        console.error("Error processing pending referral:", error)
      }
    }

    checkLinkStatus()
  }, [token, email, t])

  const handleResendVerification = async () => {
    if (!email) {
      toast.error(t.emailRequired)
      return
    }

    setIsResending(true)
    try {
      const response = await fetch("/api/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (data.success) {
        toast.success(t.verificationResent, {
          description: t.verificationResentMessage,
          duration: 4000,
        })
      } else {
        toast.error(data.message || t.verificationResendFailed)
      }
    } catch (error) {
      console.error("Resend verification error:", error)
      toast.error(t.verificationResendFailed)
    } finally {
      setIsResending(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900 p-4">
      <Card className="w-full max-w-md bg-[#000000] border-[#323232]">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 p-3 bg-[#FA9B51]/10 rounded-full w-fit">
            <Mail className="w-8 h-8 text-[#FA9B51]" />
          </div>
          <CardTitle className="text-2xl text-white mb-2">
            {linkStatus === 'expired' ? t.verificationLinkExpired : t.checkYourEmail}
          </CardTitle>
          <p className="text-gray-300 text-sm">
            {linkStatus === 'expired' ? t.verificationLinkExpiredMessage : t.verificationSent}
          </p>
          {email && (
            <p className="text-[#FA9B51] font-medium break-all">
              {email}
            </p>
          )}
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="bg-[#171616] border border-[#323232] rounded-lg p-4">
            <div className="flex items-start space-x-3 mb-3">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-white text-sm font-medium mb-1">
                  {t.accountCreatedSuccess}
                </h4>
                <p className="text-gray-400 text-xs">
                  {t.clickVerificationLink}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#171616] border border-[#323232] rounded-lg p-4">
            <p className="text-sm text-gray-300 mb-2">{t.didntReceiveEmail}</p>
            <ul className="text-xs text-gray-400 space-y-1 mb-3">
              {t.verificationTroubleshootingList.map((item, index) => (
                <li key={index}>• {item}</li>
              ))}
            </ul>
            
            <Button
              variant="outline"
              className="w-full border-[#323232] text-white hover:bg-[#171616] text-sm"
              onClick={handleResendVerification}
              disabled={isResending || !email}
            >
              {isResending ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  {t.resending}
                </>
              ) : (
                t.resendVerification
              )}
            </Button>
          </div>

          <div className="text-center space-y-3">
            <p className="text-xs text-gray-500">
              {t.contactSupport}{" "}
              <a 
                href="mailto:support@rallypointtoken.com" 
                className="text-[#FA9B51] hover:underline"
              >
                {t.supportTeam}
              </a>
            </p>
            
            <Link href="/auth/sign-in">
              <Button 
                variant="ghost" 
                className="text-[#FA9B51] hover:bg-[#FA9B51]/10 text-sm"
              >
                {t.backToSignIn}
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
