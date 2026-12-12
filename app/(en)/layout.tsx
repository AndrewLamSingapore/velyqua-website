import type { Metadata } from 'next';
import { connection } from 'next/server';
import '../globals.css';
import { site } from '@/lib/site';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'VELYQUA — Intelligence for Living Water',
    template: '%s · VELYQUA',
  },
  description:
    'Observe subtle change. VELYQUA turns your water tests, observations and care history into one calm, private picture of your aquarium.',
  alternates: { canonical: new URL('/', site.url).href, languages: { en: new URL('/', site.url).href, 'zh-CN': new URL('/zh-CN', site.url).href } },
  openGraph: {
    type: 'website',
    url: new URL('/', site.url).href,
    siteName: site.name,
    title: 'VELYQUA — Intelligence for Living Water',
    description:
      'Observe subtle change. VELYQUA turns water tests, observations and care history into one calm, private picture of your aquarium.',
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: 'VELYQUA — Intelligence for living water' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VELYQUA — Intelligence for Living Water',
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
              description: 'Intelligence for living water. Observe subtle change and support better care decisions.',
            }),
          }}
        />
      </body>
    </html>
  );
}
