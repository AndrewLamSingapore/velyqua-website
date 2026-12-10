import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const en = new URL('/', site.url).href;
  const zh = new URL('/zh-CN', site.url).href;
  const alternates = { languages: { en, 'zh-CN': zh } };
  return [
    { url: en, changeFrequency: 'monthly', priority: 1, alternates },
    { url: zh, changeFrequency: 'monthly', priority: 0.9, alternates },
  ];
}
