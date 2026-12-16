import type { MetadataRoute } from 'next';
import { siteUrl, privatePaths } from '@/lib/config/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [...privatePaths, '/login', '/forbidden', '/not-found'],
    },
    sitemap: new URL('/sitemap.xml', siteUrl()).toString(),
  };
}
