import { SITE_URL } from "@/content/seo";

/* Everything is open to search and to AI search; the sitemap lists it */
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: new URL(SITE_URL).host,
  };
}
