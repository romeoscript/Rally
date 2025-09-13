import { NextRequest } from 'next/server';
import { authRoute } from '@/lib/api-security';
import prisma from '@/lib/prisma/client';

export const GET = authRoute(async (request, { user }) => {
  try {
    // Validate user exists (defensive programming)
    if (!user?.id) {
      throw new Error('User session invalid');
    }

    // Fetch submission with error handling
    const submission = await prisma.storyContestSubmission.findUnique({
      where: { userId: user.id }
    });

    // Log for debugging (optional)
    console.log(`Fetching story submission for user: ${user.id}`);

    return { 
      submission,
      userId: user.id,
      timestamp: new Date().toISOString()
    };

  } catch (error) {
    // Detailed error logging (keep your original approach)
    console.error('Error fetching submission:', error);
    
    // Re-throw with specific message
    if (error instanceof Error) {
      throw new Error(`Failed to fetch story submission: ${error.message}`);
    }
    
    throw new Error('Internal server error while fetching submission');
  }
});