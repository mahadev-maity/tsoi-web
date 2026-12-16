import { siteUrl, siteName } from '@/lib/config/site';
import type {
  ISeoFaqItem,
  ISeoPageInput,
  ISeoArticleInput,
  ISeoBreadcrumbItem,
  ISeoOrganizationInput,
} from '@/lib/seo/types';

const ORG_PHONE = '+919038389666';

export function organizationSchema(origin: string, organization?: ISeoOrganizationInput) {
  return {
    '@type': 'Organization',
    name: organization?.name ?? siteName,
    url: organization?.url ?? origin,
    logo: organization?.logo ?? `${origin}/images/logo.png`,
    telephone: organization?.telephone ?? ORG_PHONE,
  };
}

export function webSiteSchema(origin: string) {
  return {
    '@type': 'WebSite',
    name: siteName,
    url: origin,
  };
}

export function webPageSchema(page: ISeoPageInput, origin: string) {
  const url = new URL(page.path, origin).toString();
  return {
    '@type': 'WebPage',
    name: page.title,
    description: page.description,
    url,
    isPartOf: { '@type': 'WebSite', url: origin, name: siteName },
  };
}

export function faqPageSchema(faqs: ISeoFaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function breadcrumbListSchema(items: ISeoBreadcrumbItem[], origin: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, origin).toString(),
    })),
  };
}

export function articleSchema(article: ISeoArticleInput, page: ISeoPageInput, origin: string) {
  const url = new URL(page.path, origin).toString();
  return {
    '@type': 'Article',
    headline: article.headline,
    description: page.description,
    url,
    image: article.image ? new URL(article.image, origin).toString() : undefined,
    datePublished: article.datePublished,
    dateModified: article.dateModified ?? article.datePublished,
    author: { '@type': 'Organization', name: siteName },
    publisher: {
      '@type': 'Organization',
      name: siteName,
      logo: { '@type': 'ImageObject', url: `${origin}/images/logo.png` },
    },
  };
}

export function siteOrigin(): string {
  return siteUrl().origin;
}
