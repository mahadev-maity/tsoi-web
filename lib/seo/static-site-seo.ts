import { siteUrl } from "@/lib/config/site";
import type { ISeoApiSite } from "@/lib/seo/types";

/** Site-wide organization + JSON-LD flags (hardcoded; not stored in backend). */
export function getStaticSeoSite(): ISeoApiSite {
  const origin = siteUrl().origin;

  return {
    organization: {
      name: "TSOI",
      url: origin,
      logo: `${origin}/images/logo.png`,
      telephone: "+919038389666",
    },
    json_ld: {
      include_organization: true,
      include_web_site: true,
      include_web_page: true,
    },
  };
}
