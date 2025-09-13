import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email is required" },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();
    console.log("📧 [API] Resending verification to:", normalizedEmail);

    // Use Better Auth's built-in resend verification
    try {
      const result = await auth.api.sendVerificationEmail({
        body: {
          email: normalizedEmail,
          callbackURL: "/", // Redirect after verification
        },
      });

      console.log("✅ [API] Verification email sent via Better Auth");
      return NextResponse.json({
        success: true,
        message: "Verification email sent! Check your inbox."
      });

    } catch (error: any) {
      console.error("❌ [API] Better Auth resend error:", error);
      
      // If Better Auth fails, provide a helpful error message
      if (error.message?.includes("already verified")) {
        return NextResponse.json(
          { success: false, message: "Email is already verified" },
          { status: 400 }
        );
      }
      
      if (error.message?.includes("not found")) {
        return NextResponse.json(
          { success: false, message: "No account found with this email" },
          { status: 404 }
        );
      }

      return NextResponse.json(
        { 
          success: false, 
          message: "Failed to send verification email. Please try again." 
        },
        { status: 500 }
      );
    }

  } catch (error: any) {
    console.error("❌ [API] Resend verification error:", error);
    return NextResponse.json(
      { 
        success: false, 
        message: "Failed to send verification email. Please try again." 
      },
      { status: 500 }
    );
  }
}