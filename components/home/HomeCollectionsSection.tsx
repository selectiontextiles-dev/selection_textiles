'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/layout/container';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, Scissors, Layers, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { HERO_COLLECTIONS, HeroCollectionSlide } from '@/lib/data/hero-collections';

type CategoryFilter = 'all' | 'tailoring' | 'ceremonial' | 'fabrics-corporate';

interface FilterOption {
  id: CategoryFilter;
  label: string;
  count: number;
}

const matchesFilter = (item: HeroCollectionSlide, filter: CategoryFilter): boolean => {
  if (filter === 'tailoring') {
    return item.id === 'fine-suits' || item.id === 'custom-tailorings';
  }
  if (filter === 'ceremonial') {
    return item.id === 'ethnics' || item.id === 'weddings-collections' || item.id === 'fine-suits';
  }
  if (filter === 'fabrics-corporate') {
    return item.id === 'fabrics' || item.id === 'corporate-uniforms';
  }
  return true;
};

const FILTERS: FilterOption[] = [
  { id: 'all', label: 'All Collections', count: HERO_COLLECTIONS.length },
  {
    id: 'tailoring',
    label: 'Bespoke Tailoring & Suits',
    count: HERO_COLLECTIONS.filter((item) => matchesFilter(item, 'tailoring')).length,
  },
  {
    id: 'ceremonial',
    label: 'Traditional & Weddings',
    count: HERO_COLLECTIONS.filter((item) => matchesFilter(item, 'ceremonial')).length,
  },
  {
    id: 'fabrics-corporate',
    label: 'Fabrics & Enterprise',
    count: HERO_COLLECTIONS.filter((item) => matchesFilter(item, 'fabrics-corporate')).length,
  },
];

export function HomeCollectionsSection() {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const filteredCollections = HERO_COLLECTIONS.filter((item) => matchesFilter(item, activeFilter));

  return (
    <section className="relative py-20 sm:py-28 lg:py-32 bg-background border-t border-b border-border/60 text-foreground overflow-hidden">
      <Container size="wide">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground font-light tracking-tight text-balance leading-tight">
            Our Master Collections
          </h2>

          <p className="mt-3.5 text-base sm:text-lg text-muted font-sans leading-relaxed text-balance max-w-2xl font-light">
            Every collection is built on genuine mill provenance, precise pattern drafting, and four decades of bespoke tailoring craft in Bengaluru.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 select-none">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs font-sans font-semibold transition-all cursor-pointer shadow-xs',
                  activeFilter === f.id
                    ? 'bg-forest text-white shadow-soft scale-[1.02]'
                    : 'bg-surface border border-border/80 text-muted hover:text-foreground hover:bg-surface-muted'
                )}
              >
                <span>{f.label}</span>
                <span className="ml-1.5 opacity-70">({f.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Collections Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {filteredCollections.map((col, idx) => (
            <div
              key={col.id}
              className="group relative flex flex-col justify-between rounded-3xl bg-surface border border-border/80 overflow-hidden shadow-soft hover:shadow-soft-xl transition-all duration-300"
            >
              {/* Card Image Stage */}
              <div className="relative w-full h-72 sm:h-80 overflow-hidden bg-forest/5">
                <Image
                  src={col.heroImage}
                  alt={`Selection Textiles — ${col.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Card Content & Details */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-foreground font-medium tracking-tight mb-2">
                    {col.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted font-sans leading-relaxed">
                    {col.subtitle}
                  </p>

                  {/* Highlights Bullet Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {col.highlights.slice(0, 3).map((item, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-md bg-surface-muted border border-border/60 text-[11px] font-sans text-foreground/90 font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Link */}
                <div className="mt-6 pt-5 border-t border-border/70 flex items-center justify-between">
                  <Link
                    href={col.exploreRoute}
                    className="w-full h-11 rounded-xl bg-forest hover:bg-forest/90 text-white font-sans text-xs uppercase tracking-wider font-bold shadow-soft flex items-center justify-center gap-2 group-hover:scale-[1.01] transition-all"
                  >
                    <span>Explore {col.title}</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Comprehensive Advisory Banner */}
        <div className="mt-16 sm:mt-20 p-8 rounded-3xl bg-forest text-white flex flex-col lg:flex-row items-center justify-between gap-6 shadow-soft-lg">
          <div>
            <span className="text-[11px] font-sans uppercase tracking-widest text-sage/90 font-bold block mb-1">
              Private Fitting & Fabric Consultation
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
              Looking for a custom ensemble or institutional consultation?
            </h3>
            <p className="text-xs sm:text-sm text-white/80 font-sans mt-1.5 max-w-2xl font-light">
              Visit our Bengaluru showroom on B.V.K. Iyengar Road for personal fabric inspection, made-to-measure fitting, or bulk uniform sampling.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="h-11 px-6 rounded-xl bg-white text-forest hover:bg-ivory font-sans text-xs uppercase tracking-wider font-bold shadow-soft flex items-center gap-2 transition-all"
            >
              <span>Book Appointment</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/tailoring"
              className="h-11 px-6 rounded-xl border border-white/30 hover:bg-white/10 text-white font-sans text-xs uppercase tracking-wider font-semibold transition-all flex items-center"
            >
              <span>Tailoring Process</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
