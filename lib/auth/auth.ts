import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "@/lib/prisma/client";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  
  baseURL: process.env.BETTER_AUTH_URL || "https://www.rallypointtoken.com",
  
  trustedOrigins: [
    process.env.BETTER_AUTH_URL!,
    process.env.NEXT_PUBLIC_APP_URL!,
    "http://localhost:3000",
    "https://rallypointtoken.com",
    "https://www.rallypointtoken.com",
    "https://buyrpt.com"
  ].filter(Boolean),

  socialProviders: {
    google: {
      enabled: true,
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },

  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google"],
    },
  },

  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },

  logger: {
    level: 'debug', // Enable debug logging to see what's happening
    disabled: false,
  },

  // CORRECT: Email verification configuration (separate section)
  emailVerification: {
    sendVerificationEmail: async ({ user, url, token }) => {
      console.log("📧 SIGNUP EMAIL TRIGGERED FOR:", user.email);
      console.log("📧 [AUTH] Sending verification email to:", user.email);
      
      try {
        // Import the email service
        const { sendVerificationEmailDirect } = await import("@/actions/email-direct");
        
        // Ensure URL is absolute
        let verificationUrl = url;
        if (!url.startsWith('http')) {
          const baseUrl = "https://www.rallypointtoken.com";
          verificationUrl = `${baseUrl}${url.startsWith('/') ? '' : '/'}${url}`;
        }
        
        console.log("📧 [AUTH] Verification URL:", verificationUrl);
        
        // Send the email directly
        const result = await sendVerificationEmailDirect({
          to: user.email,
          verificationUrl: verificationUrl,
        });
        
        if (!result.success) {
          throw new Error(result.message || "Failed to send verification email");
        }
        
        console.log("✅ [AUTH] Verification email sent successfully");
      } catch (error) {
        console.error("❌ [AUTH] Error sending verification email:", error);
        throw error;
      }
    },
    sendOnSignUp: true, // CRITICAL: This tells Better Auth to send verification email on signup
    autoSignInAfterVerification: true, // Auto sign-in after verification
    expiresIn: 3600, // Token expires in 1 hour
  },

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    autoSignIn: false,
    
    sendResetPassword: async ({ user, url }) => {
      console.log("📧 [AUTH] Sending password reset to:", user.email);
      
      try {
        const { sendPasswordResetEmailDirect } = await import("@/actions/email-direct");
        
        // Ensure URL is absolute
        let resetUrl = url;
        if (!url.startsWith('http')) {
          const baseUrl = "https://www.rallypointtoken.com";
          resetUrl = `${baseUrl}${url.startsWith('/') ? '' : '/'}${url}`;
        }
        
        const result = await sendPasswordResetEmailDirect({
          to: user.email,
          resetUrl: resetUrl,
        });
        
        if (!result.success) {
          throw new Error(result.message || "Failed to send reset email");
        }
        
        console.log("✅ [AUTH] Password reset email sent successfully");
      } catch (error) {
        console.error("❌ [AUTH] Error sending password reset:", error);
        throw error;
      }
    },
    
    // REQUIRED: Reset password handler for Better Auth
    resetPassword: async ({ newPassword, token }) => {
      console.log("📧 [AUTH] Resetting password with token:", token);
      // Let Better Auth handle the actual password reset
      return true;
    },
  },
});