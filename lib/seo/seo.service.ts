import { cache } from 'react';
import type { Metadata } from 'next';
import { apiData, httpService } from '@/lib/api/http';
import { buildPageJsonLd } from '@/lib/seo/build-json-ld';
import { buildPageMetadata } from '@/lib/seo/build-metadata';
import { getStaticSeoSite } from '@/lib/seo/static-site-seo';
import { getStaticSeoPage, mergeSeoPageInput } from '@/lib/seo/static-pages';
import type {
  SeoPageId,
  ISeoApiPage,
  ISeoApiSite,
  ISeoPageInput,
  ISeoJsonLdInput,
  IResolvedPageSeo,
} from '@/lib/seo/types';

/** Organization + JSON-LD flags — hardcoded in `static-site-seo.ts`, not from backend. */
function mapSiteToInput(site: ISeoApiSite, pageId: SeoPageId): Partial<ISeoPageInput> {
  const isHome = pageId === 'home';

  return {
    organization: site.organization,
    jsonLd: {
      includeOrganization: isHome && Boolean(site.json_ld.include_organization),
      includeWebSite: isHome && Boolean(site.json_ld.include_web_site),
      includeWebPage: site.json_ld.include_web_page ?? true,
    },
  };
}

function mapApiPageToInput(record: ISeoApiPage): Partial<ISeoPageInput> {
  const pageJsonLd: ISeoJsonLdInput | undefined = record.json_ld?.breadcrumbs?.length
    ? { breadcrumbs: record.json_ld.breadcrumbs }
    : undefined;

  return {
    pageKey: record.page_key,
    path: record.path,
    title: record.title,
    description: record.description,
    indexable: record.indexable,
    keywords: record.keywords,
    openGraph: record.open_graph
      ? {
          title: record.open_graph.title,
          description: record.open_graph.description,
          image: record.open_graph.image,
          imageAlt: record.open_graph.image_alt,
        }
      : undefined,
    jsonLd: pageJsonLd,
    onPage: record.on_page ?? undefined,
  };
}

/** CMS-backed SEO pages — `GET customer/seoPage?page_key=...` */
const CMS_SEO_PAGE_KEYS: Partial<Record<SeoPageId, string>> = {
  home: 'home',
  'about-us': 'about-us',
};

async function fetchSeoPageFromApi(
  pageKey: string,
  options?: { signal?: AbortSignal },
): Promise<ISeoApiPage | null> {
  try {
    const body = await httpService.get<ISeoApiPage>(
      `customer/seoPage?page_key=${encodeURIComponent(pageKey)}`,
      {
        signal: options?.signal,
        silent: true,
        errorFallback: 'Failed to load SEO',
      },
    );
    const data = apiData(body);
    if (!data?.page_key) {
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

const fetchSeoPageFromApiCached = cache(fetchSeoPageFromApi);

function resolvePageInput(pageId: SeoPageId, patch?: Partial<ISeoPageInput>): ISeoPageInput {
  const base = getStaticSeoPage(pageId);
  const sitePatch = mapSiteToInput(getStaticSeoSite(), pageId);
  return mergeSeoPageInput(base, {
    ...sitePatch,
    ...patch,
    jsonLd: patch?.jsonLd ? { ...sitePatch.jsonLd, ...patch.jsonLd } : sitePatch.jsonLd,
  });
}

export function resolvePageSeo(
  pageId: SeoPageId,
  patch?: Partial<ISeoPageInput>,
): IResolvedPageSeo {
  const page = resolvePageInput(pageId, patch);

  return {
    metadata: buildPageMetadata(page),
    jsonLd: buildPageJsonLd(page),
    page,
  };
}

export function pageMetadata(pageId: SeoPageId, patch?: Partial<ISeoPageInput>): Metadata {
  return resolvePageSeo(pageId, patch).metadata;
}

/**
 * Merges static SEO with `customer/seoPage` when the page is CMS-backed (home, about-us).
 * Other pages use the static registry + hardcoded site SEO only.
 */
async function loadPageSeo(
  pageId: SeoPageId,
  patch?: Partial<ISeoPageInput>,
): Promise<IResolvedPageSeo> {
  const staticBase = getStaticSeoPage(pageId);
  const sitePatch = mapSiteToInput(getStaticSeoSite(), pageId);
  const cmsPageKey = CMS_SEO_PAGE_KEYS[pageId];
  const apiRecord = cmsPageKey ? await fetchSeoPageFromApiCached(cmsPageKey) : null;
  const pageApiPatch = apiRecord ? mapApiPageToInput(apiRecord) : {};

  const page = mergeSeoPageInput(staticBase, {
    ...sitePatch,
    ...pageApiPatch,
    jsonLd: {
      ...staticBase.jsonLd,
      ...sitePatch.jsonLd,
      ...pageApiPatch.jsonLd,
    },
    ...patch,
  });

  return {
    metadata: buildPageMetadata(page),
    jsonLd: buildPageJsonLd(page),
    page,
  };
}

/** Cached per request — safe to call from `generateMetadata` and the page component. */
export const loadPageSeoCached = cache(loadPageSeo);
