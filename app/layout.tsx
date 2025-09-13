// app/layout.tsx - Fixed version to prevent chunk loading errors
import type React from "react";
import type { Metadata } from "next";
import { Inter, Syne, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/language-context";
import { UserProvider } from "@/contexts/UserContext";
import { Toaster } from "@/components/ui/sonner";
import { headers } from "next/headers";
import { User } from "@/types/auth";
import { auth } from "@/lib/auth/auth";
import { getUserSettingsData } from "@/actions/settingsAction";
import Script from "next/script";

// APPKIT PROVIDER
import AppKitProvider from "@/contexts/appkit-provider";

// 🔹 Global i18n provider used by components like HowItWorks
import { I18nProvider } from "@/lib/I18nContext";

// Font loaders must be called and assigned to const in module scope
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
  fallback: ['system-ui', 'arial'],
});

const syne = Syne({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
  preload: true,
  fallback: ['system-ui', 'arial'],
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ibm-plex-sans",
  weight: ["300", "400", "500", "600", "700"],
  preload: true,
  fallback: ['system-ui', 'arial'],
});

// Import SolanaProvider directly instead of using dynamic import
import { SolanaProvider } from "@/components/solana/solana-provider";
import { ContractInitGate } from "@/components/solana/ContractInitGate";

export const metadata: Metadata = {
  title: "RallyPoint",
  description: "Join the Crypto Revolution with Secure Auth & Wallet Integration",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/newfavicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  let initialUser: User | null = null;

  // Re-enable authentication to prevent bypass
  try {
    // Only try to get session if Prisma is available
    const session = await auth.api.getSession({ headers: await headers() });
    if (session?.user) {
      initialUser = (await getUserSettingsData(session.user.id)) || session.user;
    }
  } catch (error) {
    console.error("Failed to fetch user session in RootLayout:", error);
    // Continue without user session if there's an error
  }

  // Force disable FingerprintJS to prevent chunk errors
  const FINGERPRINT_ENABLED = false;
  const apiKey = null;

  const AppContent = (
    <body className={`${inter.variable} ${syne.variable} ${ibmPlexSans.variable} font-plex`}>
      <AppKitProvider>
        <SolanaProvider>
          <I18nProvider>
            <LanguageProvider>
              <UserProvider initialUser={initialUser}>
                <ContractInitGate />
                {children}
                <Toaster 
                  position="top-right" 
                  richColors 
                  closeButton 
                  duration={4000}
                  toastOptions={{
                    style: {
                      background: '#1A1D2E',
                      border: '1px solid #323232',
                      color: '#FFFFFF',
                    },
                  }}
                />
              </UserProvider>
            </LanguageProvider>
          </I18nProvider>
        </SolanaProvider>
      </AppKitProvider>
    </body>
  );

  // Simplified without FingerprintJS to prevent chunk errors
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-VM5Y6VVZXT"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-VM5Y6VVZXT');
            `,
          }}
        />
        {/* Preload Reown fonts with proper as attribute */}
        <link
          rel="preload"
          href="https://fonts.reown.com/KHTeka-Medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      {AppContent}
    </html>
  );
}