import React from 'react';
import Image from 'next/image';

interface PageHeroProps {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  children?: React.ReactNode;
}

export function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
  children,
}: PageHeroProps) {
  return (
    <section className="border-b border-border bg-[#f5f1e8] pt-20 sm:pt-24">
      <div className="mx-auto grid grid-cols-1 max-w-[1536px] items-stretch md:grid-cols-2">
        <div className="self-center px-5 py-9 sm:px-10 lg:px-[6vw] lg:py-16">
          <div aria-hidden className="mb-5 h-px w-14 bg-[#aa803a]" />
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-forest leading-[1.02]">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-forest/85 leading-relaxed">
            {subtitle}
          </p>
          {children && (
            <div className="page-actions mt-6 flex flex-wrap items-center gap-3">
              {children}
            </div>
          )}
        </div>
        <div className="relative min-h-[220px] md:min-h-[360px] lg:min-h-[420px]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(min-width:768px) 50vw,100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
