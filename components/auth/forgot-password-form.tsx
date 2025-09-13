"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail, ArrowLeft, CheckCircle } from "lucide-react"
import { z } from "zod"
import { authClient } from "@/lib/auth/auth-client"
import { toast } from "sonner"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useLanguage } from "@/contexts/language-context"

const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
})

export function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof forgotPasswordSchema>>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  })
  const { t } = useLanguage()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submittedEmail, setSubmittedEmail] = useState("")

  const onSubmit = async (data: z.infer<typeof forgotPasswordSchema>) => {
    console.log("calling the handleSubmit button")
    const { error } = await authClient.forgetPassword({
      email: data.email,
      redirectTo: "/auth/reset-password",
    })

    if (error) {
      toast.error(t.auth.error, {
        description: error.message,
        duration: 4000,
        position: "top-right",
        style: {
          background: "black",
          color: "white",
          border: "1px solid #323232",
        },
      })
    } else {
      toast.success(t.auth.resetLinkSent, {
        description: t.auth.resetLinkSentMessage,
        duration: 4000,
        position: "top-right",
        style: {
          background: "black",
          color: "white",
          border: "1px solid #323232",
        },
      })
      setSubmittedEmail(data.email)
      setIsSubmitted(true)
    }
  }

  if (isSubmitted) {
    return (
      <Card className="bg-[#000000] border-[#323232]">
        <CardHeader className="text-center">
          <CheckCircle className="w-12 h-12 text-[#FA9B51] mx-auto mb-4" />
          <CardTitle className="text-2xl text-white">{t.auth.checkYourEmail}</CardTitle>
          <p className="text-gray-300">
            {t.auth.resetLinkSentMessage} <span className="text-[#FA9B51]">{submittedEmail}</span>
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-[#171616] border border-[#323232] rounded-lg p-4">
            <p className="text-sm text-gray-300 mb-2">{t.auth.didntReceiveEmail}</p>
            <ul className="text-xs text-gray-400 space-y-1">
              {t.auth.emailTroubleshootingList.map((tip: string, index: number) => (
                <li key={index}>• {tip}</li>
              ))}
            </ul>
          </div>

          <Button
            variant="outline"
            className="w-full border-[#323232] text-white hover:bg-[#171616]"
            onClick={() => setIsSubmitted(false)}
          >
            {t.auth.tryDifferentEmail}
          </Button>

          <div className="text-center">
            <Link href="/auth/sign-in" className="text-[#FA9B51] hover:underline text-sm inline-flex items-center">
              <ArrowLeft className="w-4 h-4 mr-1" />
              {t.auth.backToSignIn}
            </Link>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-[#000000] border-[#323232]">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl text-white">{t.auth.forgotPassword}</CardTitle>
        <p className="text-gray-300">{t.auth.enterEmailForReset}</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-300">
              {t.auth.email}
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="email"
                type="email"
                placeholder={t.auth.emailPlaceholder}
                {...register("email")}
                className="bg-[#171616] border-[#323232] text-white placeholder:text-gray-500 pl-10"
                required
              />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
              )}
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-[#FA9B51] hover:bg-[#FA9B51]/90 text-white"
            disabled={isSubmitting}
          >
            {isSubmitting ? t.auth.sending : t.auth.sendResetLink}
          </Button>
        </form>

        <div className="text-center mt-6">
          <Link href="/auth/sign-in" className="text-[#FA9B51] hover:underline text-sm inline-flex items-center">
            <ArrowLeft className="w-4 h-4 mr-1" />
            {t.auth.backToSignIn}
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}