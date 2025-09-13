// app/api/storytelling-contest/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { headers } from 'next/headers';
import prisma from '@/lib/prisma/client';
import { storyContestSchema } from '@/lib/validations/storyContest';
import { isEditingAllowed } from '@/lib/contestConfig';

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers()
    });
    
    if (!session?.user?.id || !session?.user?.email) {
      return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    
    // Validate form data
    const validationResult = storyContestSchema.safeParse(body);
    if (!validationResult.success) {
      const errors = validationResult.error.issues.reduce((acc, issue) => {
        acc[issue.path[0]] = issue.message;
        return acc;
      }, {} as Record<string, string>);
      
      return NextResponse.json({ errors }, { status: 400 });
    }

    const data = validationResult.data;
    
    // Check if editing is still allowed
    if (!isEditingAllowed()) {
      return NextResponse.json({ error: 'editDeadlinePassed' }, { status: 400 });
    }

    // Check for existing submission
    const existingSubmission = await prisma.storyContestSubmission.findUnique({
      where: { userId: session.user.id }
    });

    const submissionData = {
      userId: session.user.id,
      email: session.user.email,
      storyTitle: data.storyTitle,
      storyText: data.storyText,
      country: data.country,
      twitterHandle: data.twitterHandle,
      telegramHandle: data.telegramHandle,
      retweetUrl: data.retweetUrl,
      postVideoLink: data.postVideoLink,  // Add the new field
      usdtAddress: data.usdtAddress,       
      status: 'submitted' as const,
      submittedAt: existingSubmission?.submittedAt || new Date(),
      updatedAt: new Date(),
    };

    const submission = await prisma.storyContestSubmission.upsert({
      where: { userId: session.user.id },
      update: submissionData,
      create: submissionData,
    });

    return NextResponse.json({ 
      submission,
      isFirstSubmission: !existingSubmission 
    });
    
  } catch (error) {
    console.error('Error submitting story:', error);
    return NextResponse.json({ error: 'submissionFailed' }, { status: 500 });
  }
}