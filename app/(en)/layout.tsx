import type { Metadata } from 'next';
import { connection } from 'next/server';
import '../globals.css';
import { site } from '@/lib/site';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'VELYQUA — Freshwater Aquarium Care & Research',
    template: '%s · VELYQUA',
  },
  description:
    'Observe subtle change. VELYQUA turns your water tests, observations and care history into one calm, private picture of your aquarium.',
  alternates: { canonical: new URL('/', site.url).href, languages: { en: new URL('/', site.url).href, 'zh-CN': new URL('/zh-CN', site.url).href } },
  openGraph: {
    type: 'website',
    url: new URL('/', site.url).href,
    siteName: site.name,
    title: 'VELYQUA — Freshwater Aquarium Care & Research',
    description:
      'Observe subtle change. VELYQUA turns water tests, observations and care history into one calm, private picture of your aquarium.',
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: 'VELYQUA wordmark and water symbol' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VELYQUA — Freshwater Aquarium Care & Research',
    description: 'Observe subtle change. Intelligence for living water.',
    images: [`${site.url}/og.png`],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NEXT_EXPORT !== '1') await connection();
  return (
    <html lang="en">
      <body className="font-body">
        {children}
        {process.env.NEXT_PUBLIC_ENABLE_HOST_ANALYTICS === '1' && <><Analytics /><SpeedInsights /></>}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              inLanguage: 'en',
              name: `${site.name} · ${site.localised}`,
              alternateName: site.tagline,
              url: new URL('/', site.url).href,
              description: 'Product introduction for VELYQUA, a manual-first freshwater aquarium software prototype by Andrew Lam. Physical sensing and precision aquaculture remain research directions.',
              author: { '@id': 'https://authority-engine-app.vercel.app/#andrew-lam', '@type': 'Person', name: 'Andrew Lam', url: 'https://authority-engine-app.vercel.app/' },
              about: { '@id': 'https://velyqua.vercel.app/#software', '@type': 'SoftwareApplication', name: 'VELYQUA', applicationCategory: 'LifestyleApplication', url: 'https://velyqua.vercel.app/' },
            }),
          }}
        />
      </body>
    </html>
  );
}
