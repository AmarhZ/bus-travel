import { siteUrl } from '@/lib/site';

export default function sitemap() {
  const base = siteUrl();
  return [
    { url: `${base}/`, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/cek`, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
