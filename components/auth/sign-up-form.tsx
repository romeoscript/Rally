"use client"

import { signInWithGoogle } from "@/actions/authAction"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { zodResolver } from "@hookform/resolvers/zod"
import { motion, AnimatePresence } from "framer-motion"
import { User, Mail, Lock, Eye, EyeOff, ChevronDown, ChevronUp, Check, X, Info } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState, useEffect, useCallback } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import { useLanguage } from "@/contexts/language-context"
import { authClient } from "@/lib/auth/auth-client"
import { incrementReferralGuyCountBy1, isValidReferralCode } from "@/actions/refferalAction"
import { Turnstile } from "@marsidev/react-turnstile"

// -----------------------------
// FingerprintJS: conditional load
// -----------------------------
let useVisitorData: any = null
const FINGERPRINT_ENABLED = process.env.NEXT_PUBLIC_ENABLE_FINGERPRINT_VALIDATION === "true"

if (FINGERPRINT_ENABLED) {
  try {
    const FingerprintJS = require("@fingerprintjs/fingerprintjs-pro-react")
    useVisitorData = FingerprintJS.useVisitorData
  } catch (error) {
    console.log("FingerprintJS not loaded:", error)
  }
}

const strongPasswordSchema = z.object({
  name: z.string().min(1, "Full name is required"),
  email: z.string().email("Please enter a valid email address"),
  password: z
    .string()
    .min(12, "Password must be at least 12 characters long")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/\d/, "Password must contain at least one number")
    .regex(/[!@#$%^&*(),.?":{}|<>]/, "Password must contain at least one special character"),
  referralCode: z.string().optional(),
  ipHash: z.string().optional(),
  acceptPrivacyPolicy: z.boolean().refine((val) => val === true, {
    message: "You must accept the privacy policy to continue",
  }),
})

const checkPasswordStrength = (password: string) => {
  const minLength = password.length >= 12
  const hasLowercase = /[a-z]/.test(password)
  const hasUppercase = /[A-Z]/.test(password)
  const hasNumber = /\d/.test(password)
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password)
  
  // Check for common patterns that make passwords weak
  const commonWords = /password|123456|12345|1234|123|qwerty|abc|admin|login|welcome|letmein|monkey|dragon|master|hello|iloveyou|princess|rockyou|123456789|password123|admin123|root|toor|pass|test|guest|user|default|changeme|secret|password1|qwerty123|welcome123|login123|admin123|root123|pass123|test123|guest123|user123|default123|changeme123|secret123/i
  const hasCommonPattern = commonWords.test(password)
  
  // Check for sequential patterns (numbers and letters)
  const sequentialNumbers = /123|234|345|456|567|678|789|890|012|210|321|432|543|654|765|876|987|098|1234|2345|3456|4567|5678|6789|7890|0123|2109|3210|4321|5432|6543|7654|8765|9876|0987/i
  const sequentialLetters = /abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz|abcd|bcde|cdef|defg|efgh|fghi|ghij|hijk|ijkl|jklm|klmn|lmno|mnop|nopq|opqr|pqrs|qrst|rstu|stuv|tuvw|uvwx|vwxy|wxyz/i
  const hasSequential = sequentialNumbers.test(password) || sequentialLetters.test(password)
  
  // If password has common patterns or sequential chars, it's ALWAYS weak
  if (hasCommonPattern || hasSequential) {
    return { level: 'weak', score: 0, maxScore: 7, color: 'text-red-400' }
  }
  
  const score = [minLength, hasLowercase, hasUppercase, hasNumber, hasSpecial].filter(Boolean).length
  
  let level: 'weak' | 'medium' | 'strong'
  let color: string
  
  if (score < 3) {
    level = 'weak'
    color = 'text-red-400'
  } else if (score < 5) {
    level = 'medium'
    color = 'text-yellow-400'
  } else {
    level = 'strong'
    color = 'text-green-400'
  }
  
  return { level, score, maxScore: 5, color }
}

export default function SignUpForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showReferral, setShowReferral] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null)
  const [password, setPassword] = useState("")
  const [showJurisdictionDialog, setShowJurisdictionDialog] = useState(false)
  const [pendingFormData, setPendingFormData] = useState<z.infer<typeof strongPasswordSchema> | null>(null)

  // Mobile detection function
  const isMobile = useCallback(() => {
    if (typeof window === 'undefined') return false; // SSR safety
    return window.innerWidth < 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }, []);

  const { t } = useLanguage()
  const searchParams = useSearchParams()
  const router = useRouter()

  // Only use the hook if fingerprint is enabled and the hook exists
  const fingerprintResult =
    FINGERPRINT_ENABLED && useVisitorData ? useVisitorData() : { data: null, isLoading: false }

  const { data: fingerprintData, isLoading: fingerprintLoading } = fingerprintResult as {
    data: { visitorId?: string } | null
    isLoading: boolean
  }

  console.log("Fingerprint enabled:", FINGERPRINT_ENABLED)
  console.log("Fingerprint data:", fingerprintData, "Loading:", fingerprintLoading)

  const form = useForm<z.infer<typeof strongPasswordSchema>>({
    resolver: zodResolver(strongPasswordSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      referralCode: "",
      ipHash: "",
      acceptPrivacyPolicy: false,
    },
  })

  const passwordStrength = checkPasswordStrength(password)

  useEffect(() => {
    const refid = searchParams.get("refid")
    if (refid) {
      form.setValue("referralCode", refid)
      setShowReferral(true)
    }
    if (fingerprintData?.visitorId) {
      form.setValue("ipHash", fingerprintData.visitorId)
    }
  }, [searchParams, form, fingerprintData])

  // Mobile timeout handling for Turnstile
  useEffect(() => {
    if (isMobile()) {
      const mobileTimeout = setTimeout(() => {
        if (!turnstileToken) {
          toast.error(t.auth.turnstileTimeout);
        }
      }, 15000); // 15 second timeout for mobile
      
      return () => clearTimeout(mobileTimeout);
    }
  }, [turnstileToken, isMobile, t.auth.turnstileTimeout]);

  async function onSubmit(values: z.infer<typeof strongPasswordSchema>) {
    if (!turnstileToken) {
      toast.error("Please verify you are human by completing the security check.")
      return
    }

    setIsLoading(true)

    try {
      const turnstileResponse = await fetch("/api/verify-turnstile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: turnstileToken }),
      })

      const turnstileData = await turnstileResponse.json()
      if (!turnstileData.success) {
        toast.error("The security check expired. Please refresh the page and try again.")
        setIsLoading(false)
        return
      }

      const { referralCode } = values
      if (referralCode) {
        const isValidReferral = await isValidReferralCode(referralCode)
        if (!isValidReferral.isValid) {
          toast.error(isValidReferral.error || "Invalid referral code. Please check and try again.")
          setIsLoading(false)
          return
        }
      }

      setPendingFormData(values)
      setShowJurisdictionDialog(true)
      setIsLoading(false)
    } catch (error) {
      console.error("Pre-signup validation error:", error)
      toast.error("Validation error occurred. Please try again.")
      setIsLoading(false)
    }
  }

  async function proceedWithRegistration() {
    if (!pendingFormData) return

    setIsLoading(true)
    setShowJurisdictionDialog(false)

    const { name, email, password, referralCode } = pendingFormData

    try {
      if (referralCode) {
        const response = await isValidReferralCode(referralCode)
        if (!response.isValid) {
          toast.error(response.error || "Invalid referral code. Please check and try again.")
          setIsLoading(false)
          return
        }
      }

      // Build payload. Only include fingerprint when enabled and available.
      const signupData: Record<string, any> = { email, password, name }
      if (FINGERPRINT_ENABLED && fingerprintData?.visitorId) {
        signupData.fingerprint = fingerprintData.visitorId
      }

      await authClient.signUp.email(signupData, {
        onRequest: () => {
          toast("Signing up...")
        },
        onSuccess: async () => {
          console.log("Signup successful, check for verification email")
          toast.success("Almost there! We've sent a verification email. Please check your inbox to activate your account.")
          
          // Store referral code for later processing after email verification
          if (referralCode) {
            try {
              // Store referral code in localStorage for processing after verification
              localStorage.setItem('pendingReferralCode', referralCode)
              console.log("Referral code stored for later processing:", referralCode)
            } catch (error) {
              console.error("Failed to store referral code:", error)
            }
          }
          
          setIsLoading(false)
          // Redirect to verification page with email parameter
          const encodedEmail = encodeURIComponent(email)
          router.push(`/auth/verify-email?email=${encodedEmail}`)
        },
        onError: (ctx) => {
          console.error("Signup error:", ctx.error)
          toast.error(ctx.error.message)
          setIsLoading(false)
        },
      })
    } catch (error) {
      console.error("Unexpected signup error:", error)
      toast.error("Unexpected error occurred during sign up.")
      setIsLoading(false)
    }
  }

  function cancelRegistration() {
    setShowJurisdictionDialog(false)
    setPendingFormData(null)
    toast.info("Registration cancelled.")
  }

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  const referralVariants = {
    hidden: { height: 0, opacity: 0 },
    visible: { height: "auto", opacity: 1, transition: { duration: 0.3 } },
  }


  const handleGoogleAuth = async () => {
    if (!turnstileToken) {
      toast.error("Please verify you are human by completing the security check.")
      return
    }

    if (!form.getValues("acceptPrivacyPolicy")) {
      toast.error("You must accept the privacy policy to continue.")
      return
    }

    const referralCodeValue = form.getValues("referralCode")
    if (referralCodeValue) {
      const response = await isValidReferralCode(referralCodeValue)
      if (!response.isValid) {
        toast.error(response.error || "Invalid referral code. Please check and try again.")
        return
      }
      
      // Store referral code for processing after Google signup
      try {
        localStorage.setItem('pendingReferralCode', referralCodeValue)
        console.log("Referral code stored for Google signup:", referralCodeValue)
      } catch (error) {
        console.error("Failed to store referral code for Google signup:", error)
      }
    }

    setIsLoading(true)
    try {
      await signInWithGoogle()
    } catch (error) {
      console.error("Google sign-in error:", error)
      toast.error("Google sign-in failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <motion.div variants={containerVariants} initial="hidden" animate="visible">
        <Card className="bg-black border border-[#323232]/50 shadow-2xl shadow-[#FA9B51]/10">
          <CardHeader className="text-center relative overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-[#FA9B51]/10 to-[#FA9B51]/5"
              animate={{
                background: [
                  "linear-gradient(45deg, rgba(250,155,81,0.1) 0%, rgba(250,155,81,0.05) 100%)",
                  "linear-gradient(45deg, rgba(250,155,81,0.05) 0%, rgba(250,155,81,0.1) 100%)",
                  "linear-gradient(45deg, rgba(250,155,81,0.1) 0%, rgba(250,155,81,0.05) 100%)",
                ],
              }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
            />
            <motion.div variants={itemVariants} className="relative z-10">
              <CardTitle className="text-3xl text-white mb-2 font-syne">{t.auth.welcomeToRallyPoint}</CardTitle>
              <CardDescription className="text-[#FA9B51] font-plex">{t.auth.signUpToParticipate}</CardDescription>
            </motion.div>
          </CardHeader>
          <CardContent className="space-y-6 relative z-10">
            <motion.div variants={itemVariants}>
              <Button
                variant="outline"
                className="w-full border-[#323232]/50 mt-4 text-white hover:bg-black hover:border-[#FA9B51]/50 h-12 transition-all duration-300 font-syne bg-transparent"
                onClick={handleGoogleAuth}
                disabled={isLoading || (FINGERPRINT_ENABLED && fingerprintLoading)}
              >
                <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                {isLoading ? t.auth.connecting : t.auth.continueWithGoogle}
              </Button>
            </motion.div>

            <motion.div className="relative my-8" variants={itemVariants}>
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-[#323232]/50" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-black px-4 text-gray-400 font-plex">{t.auth.orContinueWith}</span>
              </div>
            </motion.div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300 font-medium font-plex">{t.auth.fullName}</FormLabel>
                        <FormControl>
                          <div className="relative group">
                            <User className="absolute left-3 top-3 h-5 w-5 text-gray-400 group-focus-within:text-[#FA9B51] transition-colors" />
                            <Input
                              placeholder={t.auth.fullNamePlaceholder}
                              className="bg-black border-[#323232]/50 text-white placeholder:text-gray-500 pl-12 h-12 focus:border-[#FA9B51] focus:ring-2 focus:ring-[#FA9B51]/20 transition-all duration-300 font-plex"
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage>{t.auth[form.formState.errors.name?.message as keyof typeof t.auth]}</FormMessage>
                      </FormItem>
                    )}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300 font-medium font-plex">{t.auth.email}</FormLabel>
                        <FormControl>
                          <div className="relative group">
                            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400 group-focus-within:text-[#FA9B51] transition-colors" />
                            <Input
                              placeholder={t.auth.emailPlaceholder}
                              className="bg-black border-[#323232]/50 text-white placeholder:text-gray-500 pl-12 h-12 focus:border-[#FA9B51] focus:ring-2 focus:ring-[#FA9B51]/20 transition-all duration-300 font-plex"
                              {...field}
                            />
                          </div>
                        </FormControl>
                        <FormMessage>{t.auth[form.formState.errors.email?.message as keyof typeof t.auth]}</FormMessage>
                      </FormItem>
                    )}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-300 font-medium font-plex">{t.auth.password}</FormLabel>
                        <FormControl>
                          <div className="relative group">
                            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400 group-focus-within:text-[#FA9B51] transition-colors" />
                            <Input
                              type={showPassword ? "text" : "password"}
                              placeholder={t.auth.passwordPlaceholder}
                              className="bg-black border-[#323232]/50 text-white placeholder:text-gray-500 pl-12 pr-20 h-12 focus:border-[#FA9B51] focus:ring-2 focus:ring-[#FA9B51]/20 transition-all duration-300 font-plex"
                              {...field}
                              onChange={(e) => {
                                field.onChange(e)
                                setPassword(e.target.value)
                              }}
                            />
                            <div className="absolute right-3 top-3 flex items-center space-x-2">
                              {/* Info icon with tooltip */}
                              <div className="group/info relative">
                                <Info className="h-4 w-4 text-gray-400 hover:text-[#FA9B51] cursor-help transition-colors" />
                                <div className="absolute bottom-full right-0 mb-2 w-64 p-3 bg-gray-900 border border-gray-700 rounded-lg shadow-lg opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-all duration-200 z-50">
                                  <div className="text-xs text-gray-300 space-y-1">
                                    <div className="font-semibold text-white mb-2">Password Requirements:</div>
                                    <div className="flex items-center space-x-2">
                                      <div className={`w-2 h-2 rounded-full ${password.length >= 12 ? 'bg-green-400' : 'bg-gray-500'}`} />
                                      <span>At least 12 characters</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <div className={`w-2 h-2 rounded-full ${/[A-Z]/.test(password) ? 'bg-green-400' : 'bg-gray-500'}`} />
                                      <span>One uppercase letter</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <div className={`w-2 h-2 rounded-full ${/[a-z]/.test(password) ? 'bg-green-400' : 'bg-gray-500'}`} />
                                      <span>One lowercase letter</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <div className={`w-2 h-2 rounded-full ${/\d/.test(password) ? 'bg-green-400' : 'bg-gray-500'}`} />
                                      <span>One number</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                      <div className={`w-2 h-2 rounded-full ${/[!@#$%^&*(),.?":{}|<>]/.test(password) ? 'bg-green-400' : 'bg-gray-500'}`} />
                                      <span>One special character</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <button
                                type="button"
                                className="text-gray-400 hover:text-[#FA9B51] transition-colors"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                              </button>
                            </div>
                          </div>
                        </FormControl>
                        <FormMessage>{t.auth[form.formState.errors.password?.message as keyof typeof t.auth]}</FormMessage>

                        {/* Simple Password Strength Bar - Only show when typing */}
                        {password && (
                          <motion.div
                            className="mt-3 space-y-2"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-400">Password Strength</span>
                              <span className={`text-sm font-medium ${passwordStrength.color}`}>
                                {passwordStrength.level === 'weak' && 'Weak'}
                                {passwordStrength.level === 'medium' && 'Medium'}
                                {passwordStrength.level === 'strong' && 'Strong'}
                              </span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full transition-all duration-500 ${
                                  passwordStrength.level === 'weak' ? 'bg-red-500' :
                                  passwordStrength.level === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                                }`}
                                style={{ width: `${(passwordStrength.score / passwordStrength.maxScore) * 100}%` }}
                              />
                            </div>
                          </motion.div>
                        )}
                      </FormItem>
                    )}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <button
                    type="button"
                    className="flex items-center text-gray-300 hover:text-[#FA9B51] font-medium font-plex transition-colors"
                    onClick={() => setShowReferral(!showReferral)}
                  >
                    {t.auth.referralCode}
                    {showReferral ? <ChevronUp className="ml-2 h-5 w-5" /> : <ChevronDown className="ml-2 h-5 w-5" />}
                  </button>

                  <AnimatePresence>
                    {showReferral && (
                      <motion.div
                        variants={referralVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="overflow-hidden"
                      >
                        <FormField
                          control={form.control}
                          name="referralCode"
                          render={({ field }) => (
                            <FormItem className="mt-4">
                              <FormControl>
                                <Input
                                  placeholder={t.auth.referralCodePlaceholder}
                                  className="bg-black border-[#323232]/50 text-white placeholder:text-gray-500 h-12 focus:border-[#FA9B51] focus:ring-2 focus:ring-[#FA9B51]/20 transition-all duration-300 font-plex"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <FormField
                    control={form.control}
                    name="acceptPrivacyPolicy"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="border-white data-[state=checked]:bg-[#FA9B51] data-[state=checked]:border-[#FA9B51]"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm text-gray-300 font-plex cursor-pointer">
                            {t.auth.bySigningUp}{" "}
                            <a href="#terms/terms" className="text-[#FA9B51] hover:text-[#FF8A3D] transition-colors underline">
                              {t.auth.termsOfService}
                            </a>
                            ,{" "}
                            <a href="/terms#privacy" className="text-[#FA9B51] hover:text-[#FF8A3D] transition-colors underline">
                              {t.auth.privacyPolicy}
                            </a>
                            , {t.auth.and}{" "}
                            <a href="/terms#token-sale" className="text-[#FA9B51] hover:text-[#FF8A3D] transition-colors underline">
                              {t.auth.tokenSaleAgreement}
                            </a>
                            .
                          </FormLabel>
                          <FormMessage>{t.auth.acceptPrivacyPolicyRequired}</FormMessage>
                        </div>
                      </FormItem>
                    )}
                  />
                </motion.div>

                <motion.div variants={itemVariants} className="flex justify-center items-center">
                  <Turnstile
                    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ""}
                    onSuccess={(token) => setTurnstileToken(token)}
                    onError={() => toast.error(t.auth.turnstileSecurityVerificationFailed)}
                    onExpire={() => {
                      setTurnstileToken(null)
                      toast.error(t.auth.turnstileExpired)
                    }}
                    className="w-full max-w-sm mx-auto"
                    style={{
                      transform: 'scale(0.9)',
                      transformOrigin: 'center',
                      minHeight: '65px'
                    }}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] hover:from-[#FF8A3D] hover:to-[#FA9B51] text-white h-12 font-semibold shadow-lg shadow-[#FA9B51]/25 transition-all duration-300 font-syne"
                    disabled={isLoading || !turnstileToken || (FINGERPRINT_ENABLED && fingerprintLoading)}
                  >
                    <AnimatePresence mode="wait">
                      {isLoading ? (
                        <motion.div
                          key="loading"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center"
                        >
                          <motion.div
                            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                          />
                          {t.auth.creatingAccount}
                        </motion.div>
                      ) : (
                        <motion.span key="text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-black">
                          {t.auth.createAccount}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>
                </motion.div>
              </form>
            </Form>
          </CardContent>

          <CardFooter className="flex flex-col space-y-4 relative z-10">
            <motion.div className="text-center text-sm text-gray-400 font-plex" variants={itemVariants}>
              {t.auth.alreadyHaveAccount}{" "}
              <Link href="/auth/sign-in" className="text-[#FA9B51] hover:text-[#FF8A3D] underline underline-offset-4 transition-colors">
                {t.auth.signIn}
              </Link>
            </motion.div>
          </CardFooter>
        </Card>
      </motion.div>

      <Dialog open={showJurisdictionDialog} onOpenChange={setShowJurisdictionDialog}>
        <DialogContent className="bg-black border border-[#323232]/50 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-syne text-[#FA9B51]">{t.auth.jurisdiction.title}</DialogTitle>
            <DialogDescription className="text-gray-300 font-plex">
              {t.auth.jurisdiction.description}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-gray-200 font-plex leading-relaxed">{t.auth.jurisdiction.confirmation}</p>
          </div>
          <DialogFooter className="flex gap-3">
            <Button
              variant="outline"
              onClick={cancelRegistration}
              className="border-[#323232]/50 text-gray-300 hover:bg-gray-800 hover:text-white font-plex bg-transparent"
            >
              {t.auth.jurisdiction.cancel}
            </Button>
            <Button
              onClick={proceedWithRegistration}
              disabled={isLoading}
              className="bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] hover:from-[#FF8A3D] hover:to-[#FA9B51] text-black font-semibold font-syne"
            >
              {isLoading ? t.auth.jurisdiction.processing : t.auth.jurisdiction.proceed}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}