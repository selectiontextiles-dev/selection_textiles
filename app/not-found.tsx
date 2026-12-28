import type { Metadata } from 'next';
import { Section } from '@/components/layout/section';
import { ButtonLink } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Section variant="default" className="min-h-[70vh]">
      <div className="mx-auto max-w-xl py-10 text-center">
        <p className="text-sm font-semibold text-muted">Error 404</p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight text-forest sm:text-5xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          It may have moved, or the link may be out of date. Browse our collections, or ask us and
          we&apos;ll point you to the right place.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/collections">Browse collections</ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
