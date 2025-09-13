import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { headers } from 'next/headers';
import prisma from '@/lib/prisma/client';

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers()
    });
    
    // Check if user has admin privileges (adjust based on your auth setup)
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'forbidden' }, { status: 403 });
    }

    const submissions = await prisma.storyContestSubmission.findMany({
      select: {
        id: true,
        userId: true,
        email: true,
        storyTitle: true,
        country: true,
        twitterHandle: true,
        telegramHandle: true,
        retweetUrl: true,
        status: true,
        submittedAt: true,
      },
      orderBy: { submittedAt: 'desc' }
    });

    // Convert to CSV
    const headers_csv = ['ID', 'User ID', 'Email', 'Title', 'Country', 'Twitter', 'Telegram', 'Retweet URL', 'Status', 'Submitted At'];
    const csvRows = [headers_csv.join(',')];
    
    submissions.forEach(sub => {
      const row = [
        sub.id,
        sub.userId,
        sub.email,
        `"${sub.storyTitle.replace(/"/g, '""')}"`,
        sub.country,
        sub.twitterHandle,
        sub.telegramHandle,
        sub.retweetUrl || '',
        sub.status,
        sub.submittedAt?.toISOString() || ''
      ];
      csvRows.push(row.join(','));
    });

    const csv = csvRows.join('\n');
    
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="story-contest-submissions.csv"'
      }
    });
    
  } catch (error) {
    console.error('Error exporting submissions:', error);
    return NextResponse.json({ error: 'export_failed' }, { status: 500 });
  }
}