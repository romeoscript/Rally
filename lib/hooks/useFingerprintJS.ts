// FINGERPRINT JS DISABLED - CAUSED APPLICATION ERROR
// import { useState, useEffect } from 'react';

// interface FingerprintData {
//   visitorId: string | null;
//   isLoading: boolean;
//   error: string | null;
// }

export function useFingerprintJS() {
  // FINGERPRINT JS DISABLED - CAUSED APPLICATION ERROR
  // Return disabled state to prevent errors
  return {
    visitorId: null,
    isLoading: false,
    error: null,
  };

  // COMMENTED OUT ORIGINAL IMPLEMENTATION
  // const [fingerprintData, setFingerprintData] = useState<FingerprintData>({
  //   visitorId: null,
  //   isLoading: true,
  //   error: null,
  // });

  // useEffect(() => {
  //   const FINGERPRINT_ENABLED = process.env.NEXT_PUBLIC_ENABLE_FINGERPRINT_VALIDATION === "true";
    
  //   if (!FINGERPRINT_ENABLED) {
  //     setFingerprintData({
  //       visitorId: null,
  //       isLoading: false,
  //       error: null,
  //     });
  //     return;
  //   }

  //   let isMounted = true;

  //   async function initFingerprintJS() {
  //     try {
  //       // Use the direct FingerprintJS library
  //       const FpJS = await import('@fingerprintjs/fingerprintjs-pro');
        
  //       const fp = await FpJS.load({
  //         apiKey: process.env.NEXT_PUBLIC_FINGERPRINT_API_KEY!,
  //         endpoint: 'https://fp.rallypointtoken.com',
  //         region: 'eu',
  //       });

  //       const result = await fp.get();
        
  //       if (isMounted) {
  //         setFingerprintData({
  //           visitorId: result.visitorId,
  //           isLoading: false,
  //           error: null,
  //         });
  //       }
  //     } catch (error) {
  //       console.error('FingerprintJS initialization failed:', error);
  //       if (isMounted) {
  //         setFingerprintData({
  //           visitorId: null,
  //           isLoading: false,
  //           error: error instanceof Error ? error.message : 'Unknown error',
  //         });
  //       }
  //     }
  //   }

  //   initFingerprintJS();

  //   return () => {
  //     isMounted = false;
  //   };
  // }, []);

  // return fingerprintData;
}