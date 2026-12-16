/** FAQ row for FAQPage JSON-LD (and future CMS/API payloads). */
export interface ISeoFaqItem {
  question: string;
  answer: string;
}

export interface ISeoBreadcrumbItem {
  name: string;
  path: string;
}

interface ISeoOpenGraphInput {
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}

export interface ISeoArticleInput {
  headline: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}

export interface ISeoJsonLdInput {
  /** Adds Organization node (typically home only). */
  includeOrganization?: boolean;
  /** Adds WebSite node (typically home only). */
  includeWebSite?: boolean;
  /** Adds WebPage for this route (default: true when indexable). */
  includeWebPage?: boolean;
  faqs?: ISeoFaqItem[];
  breadcrumbs?: ISeoBreadcrumbItem[];
  article?: ISeoArticleInput;
}

/** Site-wide JSON-LD flags (hardcoded in `static-site-seo.ts`). */
interface ISeoApiSiteJsonLd {
  include_organization?: boolean;
  include_web_site?: boolean;
  include_web_page?: boolean;
}

/** Page-only JSON-LD from `GET customer/seoPage` (snake_case). */
interface ISeoApiPageJsonLd {
  breadcrumbs?: ISeoBreadcrumbItem[];
}

/** Global SEO shape — hardcoded in app, not from backend. */
export interface ISeoApiSite {
  organization: ISeoOrganizationInput;
  json_ld: ISeoApiSiteJsonLd;
}

export interface ISeoOrganizationInput {
  name: string;
  url?: string;
  logo?: string;
  telephone?: string;
}

interface ISeoOnPageInput {
  h1?: string;
}

/**
 * Page SEO input — pass from static registry or map from API (`ISeoApiPage`).
 * Keep fields aligned with a future `customer/seoPage` (or similar) response.
 */
export interface ISeoPageInput {
  pageKey: string;
  path: string;
  title: string;
  description: string;
  indexable: boolean;
  keywords?: string;
  openGraph?: ISeoOpenGraphInput;
  jsonLd?: ISeoJsonLdInput;
  organization?: ISeoOrganizationInput;
  onPage?: ISeoOnPageInput;
}

/** Per-page SEO — `GET customer/seoPage?page_key=...` */
export interface ISeoApiPage {
  page_key: string;
  path: string;
  title: string;
  description: string;
  indexable: boolean;
  keywords?: string;
  open_graph?: {
    title?: string;
    description?: string;
    image?: string;
    image_alt?: string;
  };
  json_ld?: ISeoApiPageJsonLd | null;
  on_page?: ISeoOnPageInput | null;
}

export interface IResolvedPageSeo {
  metadata: import('next').Metadata;
  jsonLd: Record<string, unknown> | null;
  page: ISeoPageInput;
}

export type SeoPageId =
  | 'home'
  | 'vehicle-listing'
  | 'package-listing'
  | 'about-us'
  | 'privacy-policy'
  | 'terms-conditions'
  | 'blog'
  | 'blog-details'
  | 'checkout'
  | 'booking-confirmation'
  | 'payment-result'
  | 'deep-link'
  | 'redirects'
  | 'share-booking'
  | 'booking-details'
  | 'vehicle-review-booking'
  | 'package-review-booking'
  | 'account'
  | 'forbidden'
  | 'not-found'
  | 'login';
