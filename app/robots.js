import { siteUrl } from '@/lib/site';

export default function robots() {
  const base = siteUrl();
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/booking/', '/book/'] }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
