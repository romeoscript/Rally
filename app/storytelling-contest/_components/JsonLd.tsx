'use client';

import { useI18n } from '@/lib/I18nContext';

type Props = { lang?: string };

function absolute(urlOrPath: string) {
  if (!urlOrPath) return urlOrPath;
  return urlOrPath.startsWith('http')
    ? urlOrPath
    : `https://rallypointtoken.com${urlOrPath}`;
}

export default function JsonLd({ lang = 'en' }: Props) {
  const { t } = useI18n();
  const meta = t.meta;
  
  if (!meta?.jsonLd) return null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',      
    name: meta.jsonLd.name,
    startDate: meta.jsonLd.startDate,
    endDate: meta.jsonLd.endDate,
    location: { '@type': 'VirtualLocation', name: meta.jsonLd.locationName },
    organizer: { '@type': 'Organization', name: meta.jsonLd.organizerName },
    url: meta.canonical,             
    image: absolute(meta.ogImage),   
    description: meta.description,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}