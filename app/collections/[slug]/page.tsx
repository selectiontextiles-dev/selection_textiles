import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/layout/page-hero';
import { Section } from '@/components/layout/section';
import { ButtonLink, buttonVariants } from '@/components/ui/button';
import { ProductCard } from '@/components/ui/product-card';
import { COLLECTIONS_DATA } from '@/lib/data/collections';
import { getProductsForCollection } from '@/lib/data/collection-products';
import { pageMetadata } from '@/lib/metadata';

interface Props {
  params: { slug: string };
}

/** Fabrics and corporate uniforms have their own pages; see the redirects in next.config.mjs. */
const COLLECTIONS = COLLECTIONS_DATA.filter(
  ({ slug }) => slug !== 'fabrics' && slug !== 'corporate-uniforms'
);

const HERO_IMAGES: Record<string, string> = {
  'suits-blazers': '/images/pages/suits-hero.webp',
  ethnics: '/images/pages/ethnics-hero.webp',
  'modi-coats-jackets': '/images/pages/indo-western-hero.webp',
};

const findCollection = (slug: string) => COLLECTIONS.find((item) => item.slug === slug);

/** Any other address is a genuine 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return COLLECTIONS.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props) {
  const collection = findCollection(params.slug);
  if (!collection) return {};

  const searchTitles: Record<string, string> = {
    sherwanis: 'Wedding Sherwanis',
    ethnics: "Men's Ethnic Wear & Kurta Pyjamas",
  };

  return pageMetadata({
    title: `${searchTitles[collection.slug] ?? collection.title} in Bengaluru`,
    description: `${collection.description} Visit Selection Textiles in Chickpet, Bengaluru. Est. 1979.`,
    path: `/collections/${collection.slug}`,
    image: HERO_IMAGES[collection.slug] ?? collection.imageUrl,
    imageAlt: collection.title,
  });
}

export default function CollectionSlugPage({ params }: Props) {
  const collection = findCollection(params.slug);
  if (!collection) notFound();

  const { slug, title, description } = collection;
  const products = getProductsForCollection(slug);

  return (
    <div className="flex flex-col">
      <PageHero
        title={title}
        subtitle={description}
        image={HERO_IMAGES[slug] ?? collection.imageUrl}
        imageAlt={title}
      >
        <ButtonLink
          href={`/contact?collection=${encodeURIComponent(title)}`}
          variant="primary"
          size="md"
          className="bg-white text-forest hover:bg-white/90"
        >
          Enquire About {title}
        </ButtonLink>
        <Link href="/tailoring" className={buttonVariants({ variant: 'heroOutline', size: 'md' })}>
          Tailoring Consultation
        </Link>
      </PageHero>

      <Section variant="default">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
          <h2 className="font-serif text-2xl font-normal text-foreground sm:text-3xl">
            Available Styles
          </h2>
          <p className="text-sm text-muted">
            {products.length} {products.length === 1 ? 'style' : 'styles'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((garment) => (
            <ProductCard
              key={garment.id}
              slug={garment.slug}
              name={garment.name}
              category={garment.category.replace(/_/g, ' ')}
              division={garment.division}
              fabricSummary={garment.subtitle}
              craftsmanshipTag={garment.construction}
              priceDisplay={garment.price.formattedDisplay}
              imageUrl={garment.heroImage.url}
            />
          ))}
        </div>
      </Section>
    </div>
  );
}
