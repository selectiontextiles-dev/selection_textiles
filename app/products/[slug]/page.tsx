import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, ChevronRight } from 'lucide-react';
import { Section } from '@/components/layout/section';
import { ButtonLink } from '@/components/ui/button';
import { ProductCard } from '@/components/ui/product-card';
import { getHomeCollection, getRelatedProducts } from '@/lib/data/collection-products';
import { getProductBySlug, STATIC_PRODUCTS } from '@/lib/data/products';
import { pageMetadata } from '@/lib/metadata';
import type { Product } from '@/types/product';

interface Props {
  params: { slug: string };
}

const SERVICE_POINTS = [
  'Pattern drafted individually to your measurements',
  'Made-to-measure tailoring with your choice of cloth',
  'Crafted at Selection Textiles, Bengaluru',
];

/** Any address without a matching garment is a genuine 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(STATIC_PRODUCTS).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) return {};

  return pageMetadata({
    title: product.name,
    description: product.shortDescription.includes('Bengaluru')
      ? product.shortDescription
      : `${product.shortDescription} Visit Selection Textiles in Bengaluru.`,
    path: `/products/${product.slug}`,
    image: product.heroImage.url,
    imageAlt: product.heroImage.alt,
  });
}

function getRequirement({ division }: Product) {
  if (division === 'corporate_uniform_studio') return 'corporate_uniforms';
  if (division === 'ceremonial_heritage') return 'sherwanis_occasionwear';
  return 'tailoring_menswear';
}

export default function ProductSlugPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const collection = getHomeCollection(product);
  const related = getRelatedProducts(product);
  const isUniform = product.division === 'corporate_uniform_studio';
  const enquiry = new URLSearchParams({
    item: product.name,
    requirement: getRequirement(product),
    fabric: product.subtitle,
    tailoring: product.construction,
  });

  const facts = [
    ['Construction', product.construction],
    ['Handwork', `${product.handworkHours}+ hours`],
    ['Fitting', 'Custom fit'],
  ];

  return (
    <div className="flex flex-col">
      <Section variant="surface" className="pb-12 sm:pb-16 lg:pb-20">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/collections" className="inline-flex min-h-9 items-center hover:text-forest hover:underline">
                Collections
              </Link>
            </li>
            {collection.href !== '/collections' && (
              <li className="flex items-center gap-1.5">
                <ChevronRight aria-hidden className="h-3.5 w-3.5" />
                <Link href={collection.href} className="inline-flex min-h-9 items-center hover:text-forest hover:underline">
                  {collection.label}
                </Link>
              </li>
            )}
            <li aria-current="page" className="flex items-center gap-1.5 text-foreground">
              <ChevronRight aria-hidden className="h-3.5 w-3.5" />
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-border bg-surface-muted shadow-soft sm:mx-auto sm:max-w-xl lg:col-span-6 lg:max-w-none">
            <Image
              src={product.heroImage.url}
              alt={product.heroImage.alt || product.name}
              fill
              priority
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 576px, 50vw"
              className="object-cover object-top"
            />
          </div>

          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-6">
            <div>
              <h1 className="font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-foreground/85">{product.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{product.shortDescription}</p>
            </div>

            <dl className="grid grid-cols-3 divide-x divide-border border-y border-border py-4">
              {facts.map(([label, value]) => (
                <div key={label} className="px-3 first:pl-0 last:pr-0">
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>

            <ul className="space-y-3">
              {SERVICE_POINTS.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-foreground">
                  <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  {point}
                </li>
              ))}
            </ul>

            <div>
              <p className="mb-3 text-sm text-foreground">{product.price.formattedDisplay}</p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <ButtonLink href={`/contact?${enquiry}`}>
                  {isUniform ? 'Request a quote' : 'Enquire about this style'}
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline">
                  Visit the showroom
                </ButtonLink>
              </div>
              <p className="mt-4 text-xs text-muted">Reference: {product.sku}</p>
            </div>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section variant="default" className="py-12 sm:py-16 lg:py-20">
          <h2 className="mb-6 font-serif text-2xl text-foreground sm:text-3xl">You may also like</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                slug={item.slug}
                name={item.name}
                category={item.category}
                division={item.division}
                fabricSummary={item.subtitle}
                priceDisplay={item.price.formattedDisplay}
                imageUrl={item.heroImage.url}
              />
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}
