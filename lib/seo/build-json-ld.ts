import type { ISeoPageInput } from '@/lib/seo/types';
import {
  siteOrigin,
  articleSchema,
  faqPageSchema,
  webPageSchema,
  webSiteSchema,
  organizationSchema,
  breadcrumbListSchema,
} from '@/lib/seo/schemas';

export function buildPageJsonLd(page: ISeoPageInput): Record<string, unknown> | null {
  if (!page.indexable) {
    return null;
  }

  const jsonLd = page.jsonLd;
  if (!jsonLd) {
    return {
      '@context': 'https://schema.org',
      '@graph': [webPageSchema(page, siteOrigin())],
    };
  }

  const origin = siteOrigin();
  const graph: Record<string, unknown>[] = [];

  if (jsonLd.includeOrganization) {
    graph.push(organizationSchema(origin, page.organization));
  }
  if (jsonLd.includeWebSite) {
    graph.push(webSiteSchema(origin));
  }

  const includeWebPage = jsonLd.includeWebPage ?? true;
  if (includeWebPage) {
    graph.push(webPageSchema(page, origin));
  }

  if (jsonLd.breadcrumbs?.length) {
    graph.push(breadcrumbListSchema(jsonLd.breadcrumbs, origin));
  }

  const faqs = jsonLd.faqs ?? [];
  if (faqs.length) {
    graph.push(faqPageSchema(faqs));
  }

  if (jsonLd.article) {
    graph.push(articleSchema(jsonLd.article, page, origin));
  }

  if (!graph.length) {
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
