import type { MetadataRoute } from 'next';
import { COLLECTIONS_DATA } from '@/lib/data/collections';
import { STATIC_PRODUCTS } from '@/lib/data/products';
import { SITE } from '@/lib/site';

type Entry = MetadataRoute.Sitemap[number];

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (
    path: string,
    priority: number,
    changeFrequency: Entry['changeFrequency'] = 'monthly'
  ): Entry => ({ url: `${SITE.url}${path}`, priority, changeFrequency });

  return [
    entry('', 1, 'weekly'),
    entry('/corporate', 0.95, 'weekly'),
    entry('/fabrics', 0.9, 'weekly'),
    entry('/tailoring', 0.9),
    entry('/collections', 0.9, 'weekly'),
    // Fabrics and corporate uniforms are listed above under their own addresses.
    ...COLLECTIONS_DATA.filter(
      ({ slug }) => slug !== 'fabrics' && slug !== 'corporate-uniforms'
    ).map(({ slug }) => entry(`/collections/${slug}`, 0.85, 'weekly')),
    entry('/contact', 0.85),
    entry('/about', 0.8),
    entry('/showroom', 0.75),
    ...Object.keys(STATIC_PRODUCTS).map((slug) => entry(`/products/${slug}`, 0.6)),
  ];
}
