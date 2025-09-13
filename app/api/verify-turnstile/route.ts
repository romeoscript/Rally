// app/api/verify-turnstile/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json();

    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Missing token' },
        { status: 400 }
      );
    }

    const secret = process.env.TURNSTILE_SECRET_KEY;
    if (!secret) {
      console.error('TURNSTILE_SECRET_KEY not configured');
      return NextResponse.json(
        { success: false, error: 'Server configuration error' },
        { status: 500 }
      );
    }

    // Verify token with Cloudflare Turnstile
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        secret: secret,
        response: token,
        remoteip: request.headers.get('x-forwarded-for') || 
                 request.headers.get('x-real-ip') || 
                 'unknown'
      }),
    });

    const data = await response.json();

    console.log('🔧 Turnstile verification result:', data);

    if (data.success) {
      return NextResponse.json({
        success: true,
        timestamp: data.timestamp,
        hostname: data.hostname,
      });
    } else {
      console.error('🔧 Turnstile verification failed:', data);
      const errorMessage = data['error-codes']?.includes('invalid-input-response') 
        ? 'Invalid Turnstile token. Please refresh and try again.'
        : data['error-codes']?.includes('timeout-or-duplicate')
        ? 'Turnstile token expired. Please refresh and try again.'
        : data['error-codes']?.includes('internal-error')
        ? 'Turnstile service error. Please try again.'
        : 'Verification failed';
        
      return NextResponse.json(
        { 
          success: false, 
          error: errorMessage,
          'error-codes': data['error-codes'],
          details: data
        },
        { status: 400 }
      );
    }

  } catch (error) {
    console.error('🔧 Turnstile verification error:', error);
    return NextResponse.json(
      { success: false, error: 'Verification failed' },
      { status: 500 }
    );
  }
}