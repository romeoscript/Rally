// app/storytelling-contest/page.tsx
import { Metadata } from 'next';
import { I18nProvider } from '@/lib/I18nContext';
import Hero from './_components/Hero';
import HowItWorks from './_components/HowItWorks';
import Rules from './_components/Rules';
import Timeline from './_components/Timeline';
import Prizes from './_components/Prizes';
import Faq from './_components/Faq';
import ShareStrip from './_components/ShareStrip';
import FooterCta from './_components/FooterCta';
import JsonLd from './_components/JsonLd';
import AnalyticsTracker from './_components/AnalyticsTracker';
import { contestTranslations } from '@/lib/contest-translations';

export const dynamic = 'force-static';

export async function generateMetadata(): Promise<Metadata> {
  const t = contestTranslations.en.meta; // Use English for static metadata
  
  return {
    title: t.title,
    description: t.description,
    canonical: t.canonical,
    openGraph: {
      title: t.title,
      description: t.description,
      images: [{ url: t.ogImage }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t.title,
      description: t.description,
      images: [t.ogImage],
    },
  };
}

export default function StorytellingContestPage() {
  return (
    <>
      <I18nProvider>
        <JsonLd />
        <AnalyticsTracker />
        <main className="min-h-screen">
          <Hero />
          <HowItWorks />
          <Rules />
          <Timeline />
          <Prizes />
          <Faq />
          <ShareStrip />
          <FooterCta />
        </main>
      </I18nProvider>
    </>
  );
}