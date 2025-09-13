import { Suspense } from "react"
import EmailVerificationPage from "@/components/auth/email-verification-page"

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="text-white">Loading...</div>
      </div>
    }>
      <EmailVerificationPage />
    </Suspense>
  )
}
