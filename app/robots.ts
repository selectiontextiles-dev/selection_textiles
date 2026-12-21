import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://selectiontextiles.com/sitemap.xml',
    host: 'https://selectiontextiles.com',
  };
}
