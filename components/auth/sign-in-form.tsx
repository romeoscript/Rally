"use client";

import { signInWithGoogle } from "@/actions/authAction";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth/auth-client";
import { signInFormSchema } from "@/lib/auth/auth-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import { useState, useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { useLanguage } from "@/contexts/language-context";
import { Turnstile } from "@marsidev/react-turnstile";

export default function SignInForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null); // Re-enabled Turnstile
  const [isResendingVerification, setIsResendingVerification] = useState(false);
  const [showResendVerification, setShowResendVerification] = useState(false);
  const { t } = useLanguage();
  const router = useRouter();

  // Check for verification success
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const verified = searchParams.get('verified');
    const message = searchParams.get('message');

    if (verified === 'true') {
      if (message === 'verification-success') {
        toast.success("Email verified successfully!", {
          description: "You can now sign in to your account.",
          duration: 5000,
        });
      } else if (message === 'already-verified') {
        toast.info("Email already verified", {
          description: "You can sign in to your account.",
          duration: 4000,
        });
      }
      
      // Clean up URL parameters
      const newUrl = window.location.pathname;
      window.history.replaceState({}, '', newUrl);
    }
  }, []);

  // Mobile detection function
  const isMobile = useCallback(() => {
    if (typeof window === 'undefined') return false; // SSR safety
    return window.innerWidth < 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }, []);

  const form = useForm<z.infer<typeof signInFormSchema>>({
    resolver: zodResolver(signInFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const validateTurnstile = useCallback(async () => {
    if (!turnstileToken) return false;

    try {
      const response = await fetch("/api/verify-turnstile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: turnstileToken }),
      });

      const data = await response.json();
      console.log('🔧 Turnstile verification response:', data);
      
      if (!data.success) {
        console.error('🔧 Turnstile verification failed:', data);
        toast.error(`Security verification failed: ${data.error || 'Please try again.'}`);
        return false;
      }

      return true;
    } catch (error) {
      console.error('🔧 Turnstile verification error:', error);
      toast.error("Security verification error. Please try again.");
      return false;
    }
  }, [turnstileToken]);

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

  const handleResendVerification = async () => {
    const email = form.getValues("email");
    if (!email) {
      toast.error("Please enter your email address first");
      return;
    }

    setIsResendingVerification(true);
    try {
      const response = await fetch("/api/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success(t.auth.verificationEmailSent, {
          description: t.auth.verificationEmailSentMessage,
          duration: 4000,
        });
        setShowResendVerification(false);
      } else {
        // Provide specific error messages for resend verification
        let errorMessage = data.message || t.auth.verificationEmailFailed;
        
        if (data.message) {
          const message = data.message.toLowerCase();
          
          if (message.includes('already verified')) {
            errorMessage = "This email is already verified. You can sign in now.";
          } else if (message.includes('not found')) {
            errorMessage = "No account found with this email address. Please sign up first.";
          } else if (message.includes('rate limit') || message.includes('too many')) {
            errorMessage = "Too many verification requests. Please wait a few minutes before trying again.";
          } else if (message.includes('invalid email')) {
            errorMessage = "Please enter a valid email address.";
          } else if (message.includes('server') || message.includes('500')) {
            errorMessage = "Server error. Please try again in a few moments.";
          } else if (message.includes('network') || message.includes('fetch')) {
            errorMessage = "Network error. Please check your connection and try again.";
          }
        }
        
        toast.error(errorMessage);
      }
    } catch (error: any) {
      console.error("Resend verification error:", error);
      
      let errorMessage = t.auth.verificationEmailFailed;
      
      if (error?.message) {
        const message = error.message.toLowerCase();
        
        if (message.includes('network') || message.includes('fetch')) {
          errorMessage = "Network error. Please check your connection and try again.";
        } else if (message.includes('timeout')) {
          errorMessage = "Request timed out. Please try again.";
        } else if (message.includes('server') || message.includes('500')) {
          errorMessage = "Server error. Please try again in a few moments.";
        }
      }
      
      toast.error(errorMessage);
    } finally {
      setIsResendingVerification(false);
    }
  };

  async function onSubmit(values: z.infer<typeof signInFormSchema>) {
    console.log('🔧 Form submission started');
    console.log('🔧 Current turnstileToken:', turnstileToken);
    setIsLoading(true);
    
    try {
      // Check if Turnstile token exists before validation
      if (!turnstileToken) {
        console.log('🔧 No turnstile token found');
        toast.error("Please complete the security verification first.");
        setIsLoading(false);
        return;
      }

      console.log('🔧 Proceeding with Turnstile validation');
      // Validate Turnstile for email/password sign-in
      const turnstileValid = await validateTurnstile();
      console.log('🔧 Turnstile validation result:', turnstileValid);
      if (!turnstileValid) {
        setIsLoading(false);
        return;
      }

      const { email, password } = values;
      
      // First, check if the email exists in the database
      try {
        const emailCheckResponse = await fetch("/api/check-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });

        const emailCheckData = await emailCheckResponse.json();
        
        if (!emailCheckData.exists) {
          // Email doesn't exist - show user-friendly message
          toast.error(t.auth.noAccountFound, {
            description: t.auth.noAccountFoundDescription,
            duration: 6000,
            action: {
              label: t.auth.signUpButton,
              onClick: () => router.push("/auth/sign-up")
            }
          });
          setIsLoading(false);
          return;
        }
      } catch (error) {
        console.error('Error checking email:', error);
        // If email check fails, proceed with normal authentication
      }

      // Email exists, proceed with authentication
      await authClient.signIn.email(
        { email, password },
        {
          onRequest: () => {
            toast(t.auth.signingIn);
          },
          onSuccess: () => {
            form.reset();
            toast.success(t.auth.signedInSuccess);
            setIsLoading(false);
            router.push("/dashboard");
          },
          onError: async (ctx) => {
            console.error("Sign-in error:", ctx.error);
            
            const getSignInErrorMessage = (error: any): string => {
              if (error?.message) {
                const message = error.message.toLowerCase();
                
                // Email verification errors
                if (message.includes('verify') || message.includes('verification') || 
                    message.includes('email') || error.status === 403) {
                  return "Please verify your email address before signing in.";
                }
                
                // Credential errors
                if (message.includes('invalid') && message.includes('credentials')) {
                  return "Invalid email or password. Please check your credentials and try again.";
                }
                if (message.includes('incorrect') && message.includes('password')) {
                  return "Incorrect password. Please try again.";
                }
                if (message.includes('user') && message.includes('not found')) {
                  return "No account found with this email address. Please sign up first.";
                }
                
                // Account status errors
                if (message.includes('account') && message.includes('disabled')) {
                  return "Your account has been disabled. Please contact support.";
                }
                if (message.includes('account') && message.includes('locked')) {
                  return "Your account is temporarily locked. Please try again later.";
                }
                if (message.includes('banned') || message.includes('suspended')) {
                  return "Your account has been suspended. Please contact support.";
                }
                
                // Rate limiting
                if (message.includes('rate limit') || message.includes('too many')) {
                  return "Too many sign-in attempts. Please wait a few minutes before trying again.";
                }
                
                // Network errors
                if (message.includes('network') || message.includes('fetch')) {
                  return "Network error. Please check your connection and try again.";
                }
                if (message.includes('timeout')) {
                  return "Request timed out. Please try again.";
                }
                
                // Server errors
                if (message.includes('server') || message.includes('500')) {
                  return "Server error. Please try again in a few moments.";
                }
                
                // Generic fallback
                return error.message || "Sign in failed. Please try again.";
              }
              
              return "An unexpected error occurred. Please try again.";
            };
            
            const errorMessage = getSignInErrorMessage(ctx.error);
            
            // Check if the error is related to email verification
            if (ctx.error.message.toLowerCase().includes('verify') || 
                ctx.error.message.toLowerCase().includes('verification') ||
                ctx.error.message.toLowerCase().includes('email') ||
                ctx.error.status === 403) {
              
              setShowResendVerification(true);
              toast.error(t.auth.emailVerificationRequired, {
                description: t.auth.emailVerificationRequiredMessage,
                duration: 8000,
                action: {
                  label: t.auth.resendVerificationEmail,
                  onClick: handleResendVerification
                }
              });
            } else {
              // Handle other errors with specific messages
              toast.error(errorMessage);
            }
            
            setIsLoading(false);
          },
        },
      );
    } catch (error) {
      toast.error("Sign in failed. Please try again.");
      setIsLoading(false);
    }
  }

  // Updated handleGoogleAuth - bypasses Turnstile
  const handleGoogleAuth = async () => {
    // Skip Turnstile validation for Google auth
    console.log('🔧 Google auth: Bypassing Turnstile requirement');
    
    setIsLoading(true);
    try {
      console.log('🔧 Starting Google authentication from signin...');
      
      // Clear any existing auth state first
      await authClient.signOut({
        fetchOptions: {
          onError: () => {
            // Ignore signout errors - user might not be signed in
            console.log('🔧 No existing session to clear');
          }
        }
      });
      
      // Attempt Google sign-in
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
        errorCallbackURL: "/auth/sign-in?error=google_auth_failed",
      });
      
      console.log('🔧 Google authentication initiated successfully');
      
    } catch (error: any) {
      console.error('🔧 Google auth error:', error);
      
      let errorMessage = t.auth.googleSignInFailed || "Google sign-in failed. Please try again.";
      let description = error.message || t.auth.tryAgain || "Please try again.";
      
      // Provide more specific error messages
      if (error?.message?.includes('popup')) {
        errorMessage = "Google sign-in popup was blocked. Please allow popups and try again.";
        description = "Check your browser's popup blocker settings.";
      } else if (error?.message?.includes('network')) {
        errorMessage = "Network error during Google sign-in. Please check your connection.";
        description = "Verify your internet connection and try again.";
      } else if (error?.message?.includes('denied')) {
        errorMessage = "Google sign-in was cancelled. Please try again.";
        description = "Complete the Google authentication to continue.";
      } else if (error?.message?.includes('rate limit')) {
        errorMessage = "Too many requests. Please wait a moment.";
        description = "Try again in a few seconds.";
      }
      
      toast.error(errorMessage, {
        description: description,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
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
            <CardTitle className="text-3xl text-white mb-2 font-syne">
              {t.auth.welcomeBack}
            </CardTitle>
            <CardDescription className="text-[#FA9B51] font-plex">
              {t.auth.signInToAccount}
            </CardDescription>
          </motion.div>
        </CardHeader>
        <CardContent className="space-y-6 relative z-10">
          <motion.div variants={itemVariants}>
            <Button
              variant="outline"
              className="w-full border-[#323232]/50 mt-4 text-white hover:bg-black hover:border-[#FA9B51]/50 h-12 transition-all duration-300 font-syne"
              onClick={handleGoogleAuth}
              disabled={isLoading}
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
              {isLoading ? t.auth.connecting || "Connecting..." : t.auth.continueWithGoogle}
            </Button>
          </motion.div>
          <motion.div className="relative my-8" variants={itemVariants}>
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-[#323232]/50" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-black px-4 text-gray-400 font-plex">
                {t.auth.orContinueWith}
              </span>
            </div>
          </motion.div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <motion.div variants={itemVariants}>
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-300 font-medium font-plex">
                        {t.auth.email}
                      </FormLabel>
                      <FormControl>
                        <div className="relative group">
                          <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400 group-focus-within:text-[#FA9B51] transition-colors" />
                          <Input
                            placeholder={t.auth.emailPlaceholder}
                            className="bg-black border-[#323232]/50 text-white placeholder:text-gray-500 pl-12 h-12 focus:border-[#FA9B51] focus:ring-2 focus:ring-[#FA9B51]/20 transition-all duration-300 font-plex"
                            {...field}
                            disabled={isLoading}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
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
                      <FormLabel className="text-gray-300 font-medium font-plex">
                        {t.auth.password}
                      </FormLabel>
                      <FormControl>
                        <div className="relative group">
                          <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400 group-focus-within:text-[#FA9B51] transition-colors" />
                          <Input
                            type={showPassword ? "text" : "password"}
                            placeholder={t.auth.passwordPlaceholder}
                            className="bg-black border-[#323232]/50 text-white placeholder:text-gray-500 pl-12 pr-12 h-12 focus:border-[#FA9B51] focus:ring-2 focus:ring-[#FA9B51]/20 transition-all duration-300 font-plex"
                            {...field}
                            disabled={isLoading}
                          />
                          <button
                            type="button"
                            className="absolute right-3 top-3 text-gray-400 hover:text-[#FA9B51] transition-colors"
                            onClick={() => setShowPassword(!showPassword)}
                            disabled={isLoading}
                          >
                            {showPassword ? (
                              <EyeOff className="h-5 w-5" />
                            ) : (
                              <Eye className="h-5 w-5" />
                            )}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </motion.div>

              {/* Turnstile for email/password signin */}
              <motion.div variants={itemVariants}>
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
                  disabled={isLoading || !turnstileToken}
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
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                        {t.auth.signingIn}
                      </motion.div>
                    ) : (
                      <motion.span
                        key="text"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-black"
                      >
                        {t.auth.signIn}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Button>
              </motion.div>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4 relative z-10">
          <motion.div
            className="text-center text-sm text-gray-400 font-plex"
            variants={itemVariants}
          >
            <Link
              href="/auth/forgot-password"
              className="text-[#FA9B51] hover:text-[#FF8A3D] underline underline-offset-4 transition-colors"
            >
              {t.auth.forgotPassword}
            </Link>
          </motion.div>
          
          {/* Resend Verification Section */}
          <AnimatePresence>
            {showResendVerification && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-[#171616] border border-[#323232] rounded-lg p-4 space-y-3"
                variants={itemVariants}
              >
                <div className="text-center">
                  <p className="text-sm text-gray-300 mb-2">
                    {t.auth.resendVerificationFromSignIn}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-[#323232] text-white hover:bg-[#171616] text-sm"
                    onClick={handleResendVerification}
                    disabled={isResendingVerification}
                  >
                    {isResendingVerification ? (
                      <>
                        <motion.div
                          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                        {t.auth.resendingVerification}
                      </>
                    ) : (
                      t.auth.resendVerificationEmail
                    )}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <motion.div
            className="text-center text-sm text-gray-400 font-plex"
            variants={itemVariants}
          >
            {t.auth.dontHaveAccount}{" "}
            <Link
              href="/auth/sign-up"
              className="text-[#FA9B51] hover:text-[#FF8A3D] underline underline-offset-4 transition-colors"
            >
              {t.auth.signUp}
            </Link>
          </motion.div>
        </CardFooter>
      </Card>
    </motion.div>
  );
}