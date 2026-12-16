import type { Metadata } from 'next';
import { noIndex } from '@/lib/config/site';
import type { ISeoPageInput } from '@/lib/seo/types';

export function buildPageMetadata(page: ISeoPageInput): Metadata {
  const ogTitle = page.openGraph?.title ?? page.title;
  const ogDescription = page.openGraph?.description ?? page.description;

  const metadata: Metadata = {
    title: page.title,
    description: page.description,
    ...(page.keywords?.trim() ? { keywords: page.keywords.trim() } : {}),
  };

  if (page.indexable) {
    metadata.robots = { index: true, follow: true };
    metadata.alternates = { canonical: page.path };
    metadata.openGraph = {
      title: ogTitle,
      description: ogDescription,
      url: page.path,
    };
    if (page.openGraph?.image) {
      metadata.openGraph.images = [
        {
          url: page.openGraph.image,
          alt: page.openGraph.imageAlt ?? ogTitle,
        },
      ];
    }
  } else {
    metadata.robots = noIndex;
  }

  return metadata;
}
