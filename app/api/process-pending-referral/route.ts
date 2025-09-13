import { NextRequest, NextResponse } from "next/server";
import { processPendingReferral } from "@/actions/processPendingReferral";
import { auth } from "@/lib/auth/auth";
import prisma from "@/lib/prisma/client";

export async function POST(request: NextRequest) {
  try {
    const { referralCode } = await request.json();

    if (!referralCode) {
      return NextResponse.json(
        { success: false, message: "Referral code is required" },
        { status: 400 }
      );
    }

    console.log("Processing pending referral code:", referralCode);

    // Check if user is authenticated
    const session = await auth.api.getSession({ 
      headers: Object.fromEntries(request.headers.entries()) 
    });
    
    if (!session?.user) {
      // Try to get user from cookies or wait for verification
      return NextResponse.json(
        { success: false, message: "Please complete email verification first" },
        { status: 401 }
      );
    }

    // Check if user's email is verified
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { emailVerified: true }
    });

    if (!user?.emailVerified) {
      return NextResponse.json(
        { success: false, message: "Please verify your email before applying referral code" },
        { status: 400 }
      );
    }

    const result = await processPendingReferral(referralCode);

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: result.message
      });
    } else {
      return NextResponse.json(
        { success: false, message: result.message },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Process pending referral error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to process referral. Please try again later." },
      { status: 500 }
    );
  }
}