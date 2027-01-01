import type { MetadataRoute } from 'next';
import { categories } from '@/data/support';

const BASE = 'https://groundgameops.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/features', '/field', '/security', '/pricing', '/support', '/contact'].map((p) => ({ url: `${BASE}${p}` }));
  const articles = categories.flatMap((c) => c.articles.map((a) => ({ url: `${BASE}/support/${c.slug}/${a.slug}` })));
  return [...pages, ...articles];
}
