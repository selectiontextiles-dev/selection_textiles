import type { MetadataRoute } from 'next';

const BASE_URL = 'https://selectiontextiles.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/fabrics', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/collections', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/collections/suits-blazers', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/collections/ethnics', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/collections/sherwanis', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/collections/shirts-trousers', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/collections/waistcoats', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/tailoring', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/corporate', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/heritage', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/showroom', priority: 0.75, changeFrequency: 'monthly' as const },
  ];

  const now = new Date();
  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
