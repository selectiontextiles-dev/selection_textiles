import type { Metadata } from 'next';
import { SITE } from './site';

const DEFAULT_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Selection Textiles, B.V.K. Iyengar Road, Bengaluru',
};

interface PageMetadata {
  /** Page name only. The homepage leads with the business name. */
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}

/** Builds a page's own title, canonical URL and social preview. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
}: PageMetadata): Metadata {
  const images = image ? [{ url: image, alt: imageAlt ?? title }] : [DEFAULT_IMAGE];
  const socialTitle = path === '/' ? `${SITE.name} | ${title}` : `${title} | ${SITE.name}`;

  return {
    title: { absolute: socialTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: SITE.name,
      locale: 'en_IN',
      type: 'website',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: images.map(({ url }) => url),
    },
  };
}
