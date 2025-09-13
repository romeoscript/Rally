// FINGERPRINT JS DISABLED - CAUSED APPLICATION ERROR
import { NextRequest, NextResponse } from 'next/server';
// import { FingerprintJsServerApiClient, Region } from '@fingerprintjs/fingerprintjs-pro-server-api';

// const client = new FingerprintJsServerApiClient({
//   apiKey: process.env.NEXT_PUBLIC_FINGERPRINT_API_KEY!,
//   region: Region.EU, // Match your configuration
// });

export async function POST(request: NextRequest) {
  // FINGERPRINT JS DISABLED - CAUSED APPLICATION ERROR
  // Return disabled response to prevent errors
  return NextResponse.json({
    valid: false,
    error: 'FingerprintJS validation disabled',
    disabled: true
  });

  // COMMENTED OUT ORIGINAL IMPLEMENTATION
  // try {
  //   const { requestId, visitorId } = await request.json();

  //   if (!requestId || !visitorId) {
  //     return NextResponse.json(
  //       { error: 'Missing requestId or visitorId' },
  //       { status: 400 }
  //     );
  //   }

  //   // Get the event from FingerprintJS Pro
  //   const event = await client.getEvent(requestId);
    
  //   // Validate the visitor ID matches
  //   if (event.products?.identification?.data?.visitorId !== visitorId) {
  //     return NextResponse.json(
  //       { valid: false, reason: 'Visitor ID mismatch' },
  //       { status: 400 }
  //     );
  //   }

  //   // Check confidence score (optional)
  //   const confidence = event.products?.identification?.data?.confidence?.score;
  //   if (confidence && confidence < 0.5) {
  //     console.warn('Low confidence fingerprint:', confidence);
  //   }

  //   // Check for bot detection (optional)
  //   const botData = event.products?.botd?.data;
  //   if (botData?.bot?.result === 'good') {
  //     console.warn('Potential bot detected');
  //   }

  //   return NextResponse.json({
  //     valid: true,
  //     confidence: confidence,
  //     timestamp: event.timestamp,
  //   });

  // } catch (error) {
  //   console.error('Fingerprint validation error:', error);
  //   return NextResponse.json(
  //     { error: 'Validation failed', valid: false },
  //     { status: 500 }
  //   );
  // }
}