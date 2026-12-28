import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CollectionsBrowser } from '@/components/collections/CollectionsBrowser';
import { PageHero } from '@/components/layout/page-hero';
import { ButtonLink, buttonVariants } from '@/components/ui/button';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Menswear Collections: Suits, Sherwanis & Ethnic Wear',
  description:
    'Browse suits, blazers, sherwanis, kurtas, Modi coats, shirts, fabrics and corporate uniforms at Selection Textiles on B.V.K. Iyengar Road, Bengaluru.',
  path: '/collections',
  image: '/images/pages/collections-hero.webp',
});

export default function CollectionsPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        title="Collections"
        subtitle="Bespoke formalwear, wedding & ethnic ensembles, fabrics, and corporate uniforms."
        image="/images/pages/collections-hero.webp"
        imageAlt="Selection Textiles Collections"
      >
        <ButtonLink href="/contact" variant="primary" size="sm" className="bg-white text-forest hover:bg-white/90">Book a Consultation <ArrowUpRight className="ml-1.5 h-4 w-4" /></ButtonLink>
        <Link href="/fabrics" className={buttonVariants({ variant: 'heroOutline', size: 'sm' })}>
          Explore Fabrics
        </Link>
      </PageHero>
      <CollectionsBrowser />
    </div>
  );
}
