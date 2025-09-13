"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import { incrementReferralGuyCountBy1 } from "./refferalAction";

export async function processPendingReferral(referralCode: string) {
  try {
    console.log("Processing pending referral code:", referralCode);
    
    // Check if user has a session
    const session = await auth.api.getSession({ headers: await headers() });
    
    if (!session?.user) {
      console.log("No session found, user might not be verified yet");
      return { 
        success: false, 
        message: "Please verify your email first before the referral can be applied" 
      };
    }
    
    const result = await incrementReferralGuyCountBy1(referralCode);
    
    if (result.success) {
      console.log("Referral processed successfully");
      return { success: true, message: "Referral applied successfully!" };
    } else {
      console.error("Referral processing failed:", result.error);
      return { success: false, message: result.error || "Failed to process referral" };
    }
  } catch (error) {
    console.error("Error processing pending referral:", error);
    return { success: false, message: "Failed to process referral. Please try again later." };
  }
}