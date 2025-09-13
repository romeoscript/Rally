"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Lock, Eye, EyeOff, CheckCircle, ArrowLeft, Info } from "lucide-react"
import { authClient } from "@/lib/auth/auth-client"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { useLanguage } from "@/contexts/language-context"

const resetPasswordSchema = z
  .object({
    password: z.string().min(8, "At least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })

export function ResetPasswordForm() {
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errors, setErrors] = useState<string[]>([])
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const { t } = useLanguage()
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get("token")

  const form = useForm<z.infer<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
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
      return { level: 'weak', score: 0, maxScore: 5, color: 'text-red-400' }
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

  const validatePassword = (pwd: string) => {
    const validationErrors: string[] = []
    if (pwd.length < 8) validationErrors.push(t.auth.passwordRequirementList[0])
    if (!/[A-Z]/.test(pwd)) validationErrors.push(t.auth.passwordRequirementList[1])
    if (!/[a-z]/.test(pwd)) validationErrors.push(t.auth.passwordRequirementList[2])
    if (!/\d/.test(pwd)) validationErrors.push(t.auth.passwordRequirementList[3])
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) validationErrors.push(t.auth.passwordRequirementList[4])
    return validationErrors
  }

  const getErrorMessage = (error: any): string => {
    // Check for specific error types and provide user-friendly messages
    if (error?.message) {
      const message = error.message.toLowerCase()
      
      // Token-related errors
      if (message.includes('invalid') && message.includes('token')) {
        return "This reset link is invalid or has expired. Please request a new password reset."
      }
      if (message.includes('expired')) {
        return "This reset link has expired. Please request a new password reset."
      }
      if (message.includes('token') && message.includes('not found')) {
        return "This reset link is no longer valid. Please request a new password reset."
      }
      
      // Password-related errors
      if (message.includes('password') && message.includes('weak')) {
        return "Password is too weak. Please choose a stronger password."
      }
      if (message.includes('password') && message.includes('invalid')) {
        return "Password doesn't meet security requirements. Please check the requirements above."
      }
      if (message.includes('password') && message.includes('same')) {
        return "New password must be different from your current password."
      }
      
      // Validation errors
      if (message.includes('invalid body parameters')) {
        return "There was an issue with your request. Please check your password and try again."
      }
      if (message.includes('validation')) {
        return "Please check that your password meets all requirements and try again."
      }
      
      // Network/Server errors
      if (message.includes('network') || message.includes('fetch')) {
        return "Network error. Please check your connection and try again."
      }
      if (message.includes('timeout')) {
        return "Request timed out. Please try again."
      }
      if (message.includes('server') || message.includes('500')) {
        return "Server error. Please try again in a few moments."
      }
      
      // Rate limiting
      if (message.includes('rate limit') || message.includes('too many')) {
        return "Too many attempts. Please wait a few minutes before trying again."
      }
      
      // Generic fallback
      return "Unable to reset password. Please try again or request a new reset link."
    }
    
    return "An unexpected error occurred. Please try again."
  }

  const onSubmit = async (data: z.infer<typeof resetPasswordSchema>) => {
    if (!token) {
      const errorMsg = "Invalid or missing reset token. Please request a new password reset."
      toast.error(errorMsg)
      setErrors([errorMsg])
      return
    }

    setIsLoading(true)
    setErrors([])

    try {
      const result = await authClient.resetPassword({
        token,
        password: data.password,
      })

      if (result.data) {
        setIsSuccess(true)
        toast.success("Password reset successfully!")
        setTimeout(() => {
          router.push("/auth/sign-in")
        }, 2000)
      } else if (result.error) {
        const errorMsg = getErrorMessage(result.error)
        toast.error(errorMsg)
        setErrors([errorMsg])
      }
    } catch (error: any) {
      console.error("Reset password error:", error)
      const errorMsg = getErrorMessage(error)
      toast.error(errorMsg)
      setErrors([errorMsg])
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-gray-900 border-gray-700">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
              <h2 className="text-2xl font-bold text-white">{t.auth.passwordResetSuccess}</h2>
              <p className="text-gray-400">{t.auth.passwordResetSuccessMessage}</p>
              <div className="pt-4">
                <Button
                  onClick={() => router.push("/auth/sign-in")}
                  className="w-full bg-[#FA9B51] hover:bg-[#FF8A3D] text-black"
                >
                  {t.auth.continueToSignIn}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const passwordStrength = checkPasswordStrength(password)

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-gray-900 border-gray-700">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <Link href="/auth/sign-in" className="mr-4">
              <ArrowLeft className="h-6 w-6 text-gray-400 hover:text-white" />
            </Link>
            <CardTitle className="text-2xl text-white">{t.auth.resetPassword}</CardTitle>
          </div>
          <p className="text-gray-400">{t.auth.resetPasswordDescription}</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-300">
                {t.auth.newPassword}
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder={t.auth.newPasswordPlaceholder}
                  className="pl-12 pr-20 bg-gray-800 border-gray-600 text-white"
                  {...form.register("password")}
                  onChange={(e) => {
                    form.setValue("password", e.target.value)
                    setPassword(e.target.value)
                  }}
                />
                <div className="absolute right-3 top-3 flex items-center space-x-2">
                  {/* Info icon with tooltip */}
                  <div className="group/info relative">
                    <Info className="h-4 w-4 text-gray-400 hover:text-gray-300 cursor-help transition-colors" />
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
                    className="text-gray-400 hover:text-white"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
              {form.formState.errors.password && (
                <p className="text-red-400 text-sm">{form.formState.errors.password.message}</p>
              )}
            </div>

            {/* Simple Password Strength Bar - Only show when typing */}
            {password && (
              <div className="space-y-2">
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
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-gray-300">
                {t.auth.confirmPassword}
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder={t.auth.confirmPasswordPlaceholder}
                  className="pl-12 bg-gray-800 border-gray-600 text-white"
                  {...form.register("confirmPassword")}
                  onChange={(e) => {
                    form.setValue("confirmPassword", e.target.value)
                    setConfirmPassword(e.target.value)
                  }}
                />
                <button
                  type="button"
                  className="absolute right-3 top-3 text-gray-400 hover:text-white"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {form.formState.errors.confirmPassword && (
                <p className="text-red-400 text-sm">{form.formState.errors.confirmPassword.message}</p>
              )}
            </div>

            {errors.length > 0 && (
              <div className="bg-red-900/20 border border-red-500/50 rounded p-3">
                <ul className="text-red-400 text-sm space-y-1">
                  {errors.map((error, index) => (
                    <li key={index}>• {error}</li>
                  ))}
                </ul>
              </div>
            )}

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#FA9B51] hover:bg-[#FF8A3D] text-black"
            >
              {isLoading ? t.auth.resettingPassword : t.auth.resetPassword}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}