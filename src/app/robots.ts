import type { MetadataRoute } from 'next';
import { NOINDEX, SITE_URL } from '@/content/site';

export const dynamic = 'force-static';

/** Enquanto é prévia (NOINDEX), nada se indexa; no «publica» corre-se o build com NOINDEX=0. */
export default function robots(): MetadataRoute.Robots {
  return NOINDEX
    ? { rules: [{ userAgent: '*', disallow: '/' }] }
    : { rules: [{ userAgent: '*', allow: '/' }], sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL };
}
