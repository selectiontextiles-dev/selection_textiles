'use client';

import { useEffect } from 'react';
import { Section } from '@/components/layout/section';
import { Button, ButtonLink } from '@/components/ui/button';
import { SITE } from '@/lib/site';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section variant="default" className="min-h-[70vh]">
      <div className="mx-auto max-w-xl py-10 text-center">
        <h1 className="font-serif text-4xl tracking-tight text-forest sm:text-5xl">
          This page didn&apos;t load
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          Please try again. If it keeps happening, call us and we&apos;ll help you directly.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={reset}>Try again</Button>
          <ButtonLink href={SITE.mobile.href} variant="outline">
            Call {SITE.mobile.display}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
