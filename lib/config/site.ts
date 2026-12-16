export const siteName = "TSOI";

export function siteUrl(): URL {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://customer-web-dev.bharatkarwaan.com";
  return new URL(configured);
}

export const privatePaths = [] as const;

export const indexablePaths = ["/"] as const;

export const noIndex: { index: false; follow: false } = {
  index: false,
  follow: false,
};
