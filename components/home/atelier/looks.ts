import { COLLECTIONS_DATA } from '@/lib/data/collections';
import type { Look } from './Hero';

// Display names can be shorter than the catalogue names. Keep the original
// route keys and registration offsets for the layered artwork.
type Style = {
  name: string;
  offset: number;
  sway: number;
  description: string;
};
const styles: Record<string, Style> = {
  'suits-blazers': {
    name: 'Suits & Blazers',
    offset: 13,
    sway: 0.6,
    description:
      'Stitched to your measurements for work, weddings and receptions.',
  },
  sherwanis: {
    name: 'Sherwanis',
    offset: -1,
    sway: 0.4,
    description: 'Embroidered sherwanis for the groom and his family.',
  },
  'shirts-trousers': {
    name: 'Shirts & Trousers',
    offset: 7,
    sway: 0.8,
    description: 'Smart, comfortable shirts and trousers for the office.',
  },
  'modi-coats-jackets': {
    name: 'Modi Jackets',
    offset: 16,
    sway: 0.5,
    description: 'Pair a Modi jacket with your favourite kurta or shirt.',
  },
  waistcoats: {
    name: 'Waistcoats',
    offset: -1,
    sway: 0.4,
    description: 'Wear one over a shirt or as part of a three-piece suit.',
  },
  ethnics: {
    name: 'Kurtas & Ethnic Wear',
    offset: 7,
    sway: 0.9,
    description:
      'Kurta sets and traditional wear for festivals and family functions.',
  },
  fabrics: {
    name: 'Fabrics',
    offset: 16,
    sway: 0.5,
    description: 'Choose suit and shirt fabrics by the metre.',
  },
  'polo-t-shirts': {
    name: 'Polo T-Shirts',
    offset: -1,
    sway: 1,
    description: 'Collared T-shirts for casual wear and staff uniforms.',
  },
  'sports-wear': {
    name: 'Sportswear',
    offset: 7,
    sway: 1.2,
    description: 'Tracksuits and sportswear for practice and matches.',
  },
  'corporate-uniforms': {
    name: 'Staff Uniforms',
    offset: 16,
    sway: 0.5,
    description: 'Uniforms for offices, hotels, hospitals and schools.',
  },
};

export const looks: Look[] = COLLECTIONS_DATA.map(({ slug, title }) => {
  const style = styles[slug];
  return {
    slug,
    title: style?.name ?? title,
    description: style?.description ?? '',
    offset: style?.offset ?? 0,
    sway: style?.sway ?? 0.6,
    href:
      slug === 'fabrics'
        ? '/fabrics'
        : slug === 'corporate-uniforms'
          ? '/corporate'
          : '/collections/' + slug,
    model:
      process.env.ATELIER_MODELS === '1' ? '/atelier/' + slug + '.glb' : null,
  };
});
