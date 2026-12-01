import React from 'react';
import Image from 'next/image';

interface PageHeroProps {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  children?: React.ReactNode;
}

/**
 * Clean, full-bleed page hero with no gradients.
 * Mobile-optimized height (fits in the first half of the screen without stretching).
 */
export function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
  children,
}: PageHeroProps) {
  return (
    <section className="relative w-full min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-14 lg:pb-16 flex items-center overflow-hidden border-b border-border bg-forest">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Flat dark scrim for text legibility — no gradients */}
      <div className="absolute inset-0 bg-black/45" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 flex flex-col justify-center">
        <div className="max-w-2xl">
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white leading-[1.1]">
            {title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/90 font-sans font-light leading-relaxed">
            {subtitle}
          </p>
          {children && <div className="mt-6 flex flex-wrap items-center gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
