import type { Product } from '@/types/product';
import { STATIC_PRODUCTS } from './products';

const hasTag = (product: Product, ...tags: string[]) =>
  tags.some((tag) => product.tags.includes(tag));

/** Which products belong to each collection page. */
const COLLECTION_RULES: Record<string, (product: Product) => boolean> = {
  'suits-blazers': (p) =>
    p.category === 'two_piece_suit' ||
    p.category === 'three_piece_suit' ||
    hasTag(p, 'Suits & Blazers', 'Fine Suits'),
  sherwanis: (p) => p.category === 'regal_sherwani' || hasTag(p, 'Sherwanis'),
  'shirts-trousers': (p) =>
    p.category === 'dress_shirt' ||
    p.category === 'bespoke_trouser' ||
    hasTag(p, 'Shirts & Trousers', 'Formal Menswear'),
  'modi-coats-jackets': (p) =>
    p.category === 'modi_coat' || hasTag(p, 'Modi Coats & Jackets', 'Coats', 'Indo-Western'),
  waistcoats: (p) => p.category === 'waistcoat' || hasTag(p, 'Waistcoats'),
  ethnics: (p) =>
    p.category === 'kurta_pyjama' ||
    p.category === 'regal_sherwani' ||
    p.division === 'ceremonial_heritage' ||
    hasTag(
      p,
      'Ethnics',
      'Wedding Collections',
      "Men's Kurta Pyjama",
      'Sherwanis',
      'Traditional Occasionwear'
    ),
  'polo-t-shirts': (p) => p.category === 'polo_tshirts' || hasTag(p, 'Polo T-Shirts'),
  'sports-wear': (p) => p.category === 'sports_wear' || hasTag(p, 'Sports Wear'),
};

const isSouthIndian = (p: Product) =>
  /dhoti|veshti|uathayam|south indian|panche|mundu/i.test(
    `${p.name} ${p.subtitle} ${p.shortDescription} ${p.tags.join(' ')}`
  );

export function getProductsForCollection(slug: string): Product[] {
  const rule = COLLECTION_RULES[slug];
  if (!rule) return [];

  const products = Object.values(STATIC_PRODUCTS).filter(rule);
  // The ethnic wear page leads with South Indian styles.
  return slug === 'ethnics'
    ? products.sort((a, b) => Number(isSouthIndian(b)) - Number(isSouthIndian(a)))
    : products;
}

const HOME_COLLECTION: Partial<Record<Product['category'], { href: string; label: string }>> = {
  two_piece_suit: { href: '/collections/suits-blazers', label: 'Suits & Blazers' },
  three_piece_suit: { href: '/collections/suits-blazers', label: 'Suits & Blazers' },
  regal_sherwani: { href: '/collections/sherwanis', label: 'Sherwanis' },
  dress_shirt: { href: '/collections/shirts-trousers', label: 'Shirts & Trousers' },
  bespoke_trouser: { href: '/collections/shirts-trousers', label: 'Shirts & Trousers' },
  modi_coat: { href: '/collections/modi-coats-jackets', label: 'Modi Coats & Jackets' },
  waistcoat: { href: '/collections/waistcoats', label: 'Waistcoats' },
  kurta_pyjama: { href: '/collections/ethnics', label: 'Ethnics' },
  polo_tshirts: { href: '/collections/polo-t-shirts', label: 'Polo T-Shirts' },
  sports_wear: { href: '/collections/sports-wear', label: 'Sports Wear' },
  corporate_uniforms: { href: '/corporate', label: 'Corporate Uniforms' },
};

/** The collection a product page links back to. */
export function getHomeCollection(product: Product) {
  return HOME_COLLECTION[product.category] ?? { href: '/collections', label: 'Collections' };
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const others = Object.values(STATIC_PRODUCTS).filter((p) => p.slug !== product.slug);
  const sameCategory = others.filter((p) => p.category === product.category);
  const sameDivision = others.filter(
    (p) => p.category !== product.category && p.division === product.division
  );
  return [...sameCategory, ...sameDivision].slice(0, limit);
}
