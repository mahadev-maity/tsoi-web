import type { MetadataRoute } from 'next';
import { siteUrl, indexablePaths } from '@/lib/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl();
  return indexablePaths.map((path) => ({
    url: new URL(path, origin).toString(),
    changeFrequency: path === '/' || path === '/blog' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }));
}
