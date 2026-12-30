import { COLLECTIONS_DATA } from '@/lib/data/collections';
import type { Look } from './Hero';

type Styling = Pick<Look, 'title' | 'description' | 'sway'>;
const styles: Record<string, Styling> = {
  'suits-blazers': {
    title: 'Suits & Blazers',
    description:
      'Stitched to your measurements for work, weddings and receptions.',
    sway: 0.6,
  },
  sherwanis: {
    title: 'Sherwanis',
    description: 'Embroidered sherwanis for the groom and his family.',
    sway: 0.4,
  },
  'shirts-trousers': {
    title: 'Shirts & Trousers',
    description: 'Smart, comfortable shirts and trousers for the office.',
    sway: 0.8,
  },
  'modi-coats-jackets': {
    title: 'Modi Jackets',
    description: 'Pair a Modi jacket with your favourite kurta or shirt.',
    sway: 0.5,
  },
  waistcoats: {
    title: 'Waistcoats',
    description: 'Wear one over a shirt or as part of a three-piece suit.',
    sway: 0.4,
  },
  ethnics: {
    title: 'Kurtas & Ethnic Wear',
    description:
      'Kurta sets and traditional wear for festivals and family functions.',
    sway: 0.9,
  },
  fabrics: {
    title: 'Fabrics',
    description: 'Choose suit and shirt fabrics by the metre.',
    sway: 0.5,
  },
  'polo-t-shirts': {
    title: 'Polo T-Shirts',
    description: 'Collared T-shirts for casual wear and corporate uniforms.',
    sway: 1,
  },
  'sports-wear': {
    title: 'Sportswear',
    description: 'Tracksuits and sportswear for practice and matches.',
    sway: 1.2,
  },
  'corporate-uniforms': {
    title: 'Corporate Uniforms',
    description: 'Uniforms for offices, hotels, hospitals and schools.',
    sway: 0.5,
  },
};

export const looks: Look[] = COLLECTIONS_DATA.map(({ slug }) => ({
  ...styles[slug],
  slug,
  photo: '/atelier/man/' + slug + '.webp?v=2',
  href:
    slug === 'fabrics'
      ? '/fabrics'
      : slug === 'corporate-uniforms'
        ? '/corporate'
        : '/collections/' + slug,
  model: '/atelier/man/' + slug + '.glb?v=2',
}));
