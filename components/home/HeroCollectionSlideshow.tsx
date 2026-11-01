
'use client';

import React, { useRef, useState } from 'react';
import { HERO_COLLECTIONS } from '@/lib/data/hero-collections';
import {
  ConcaveCarousel,
  ConcaveCarouselHandle,
  ConcaveCarouselItem,
} from '@/components/ui/concave-carousel';
import {
  Calendar,
  ShieldCheck,
  Scissors,
  Building2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react';

export function HeroCollectionSlideshow() {
  const carouselRef = useRef<ConcaveCarouselHandle>(null);
  const [activeIndex, setActiveIndex] = useState(1);

  const carouselItems: ConcaveCarouselItem[] = HERO_COLLECTIONS.map((c) => ({
    src: c.heroImage,
    alt: `${c.title} — ${c.pill}`,
    title: c.title,
    subtitle: c.subtitle,
    href: `#${c.sectionId}`,
    sectionId: c.sectionId,
  }));

  const currentSlide = HERO_COLLECTIONS[activeIndex] || HERO_COLLECTIONS[0];

  const handleTitleClick = (e: React.MouseEvent) => {
    if (currentSlide.sectionId) {
      e.preventDefault();
      window.dispatchEvent(
        new CustomEvent('expand-collection', { detail: { sectionId: currentSlide.sectionId } })
      );
      const el = document.getElementById(currentSlide.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.classList.add('ring-2', 'ring-forest', 'transition-all');
        setTimeout(() => el.classList.remove('ring-2', 'ring-forest'), 2500);
      }
    }
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-background border-b border-border/60 text-foreground select-none"
      aria-label="Selection Textiles Curated Collections Gallery"
    >
      {/* 1. HERO VIEWPORT STAGE: Strictly fitted to 100dvh so Carousel + Title + Buttons all fit inside the screen */}
      <div className="relative w-full h-[100dvh] min-h-[580px] max-h-[100dvh] flex flex-col justify-between pt-24 sm:pt-28 lg:pt-32 pb-4 sm:pb-5 overflow-hidden">
        {/* CONCAVE CAROUSEL COMPONENT (Zoomed, Responsive 3D Wall) */}
        <div className="relative z-10 w-full flex-1 min-h-[380px] flex items-center justify-center">
          <ConcaveCarousel
            ref={carouselRef}
            items={carouselItems}
            startIndex={1}
            aspect={0.78}
            size={0.62}
            curvature={0.42}
            distance={3.15}
            tilt={0}
            gap={24}
            radius={16}
            reflection={0}
            dim={0}
            autoplay="drift"
            speed={0.05}
            interval={4}
            snap={true}
            inertia={0.5}
            pauseOnHover={true}
            draggable={true}
            wheel={true}
            captions={false}
            controls={false}
            onIndexChange={setActiveIndex}
            backgroundColor="transparent"
            dpr={2}
            className="w-full h-full"
          />
        </div>

        {/* CENTERED ACTIVE CAPTION & CONTROLS DOCK (In Viewport Flow - Guaranteed Fit on Screen) */}
        <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 shrink-0 pt-1 pb-1">
          {/* Active Collection Title & Subtitle */}
          <div className="max-w-[min(90vw,640px)]">
            <a
              href={`#${currentSlide.sectionId}`}
              onClick={handleTitleClick}
              className="group inline-flex items-center justify-center gap-1.5 text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-forest hover:text-emerald-900 tracking-tight transition-colors cursor-pointer"
            >
              <span>{currentSlide.title}</span>
              <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity -mr-1 text-forest" />
            </a>
            {currentSlide.subtitle && (
              <p className="text-xs sm:text-sm text-forest/75 font-sans mt-0.5 sm:mt-1 line-clamp-1 max-w-lg mx-auto">
                {currentSlide.subtitle}
              </p>
            )}
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center justify-center gap-4 mt-2 sm:mt-2.5">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => carouselRef.current?.previous()}
              className="w-8 h-8 rounded-full border border-forest/20 hover:border-forest/40 bg-white/80 hover:bg-white text-forest flex items-center justify-center transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.2]" />
            </button>

            <span className="font-mono font-medium tracking-wider text-xs px-3 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest select-none shadow-xs">
              <span className="font-semibold">{String(activeIndex + 1).padStart(2, '0')}</span>
              <span className="opacity-45"> / </span>
              <span className="opacity-70">{String(HERO_COLLECTIONS.length).padStart(2, '0')}</span>
            </span>

            <button
              type="button"
              aria-label="Next slide"
              onClick={() => carouselRef.current?.next()}
              className="w-8 h-8 rounded-full border border-forest/20 hover:border-forest/40 bg-white/80 hover:bg-white text-forest flex items-center justify-center transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.2]" />
            </button>
          </div>
        </div>
      </div>

      {/* 4-Stat Heritage Metric Strip */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 p-6 sm:p-8 rounded-3xl bg-surface border border-border shadow-soft">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-forest/10 dark:bg-brass/10 text-forest dark:text-brass flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl text-foreground font-medium">
                1979
              </div>
              <div className="text-xs text-muted font-sans font-light mt-0.5">
                Established on B.V.K. Iyengar Road
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-forest/10 dark:bg-brass/10 text-forest dark:text-brass flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl text-foreground font-medium">
                47+ Years
              </div>
              <div className="text-xs text-muted font-sans font-light mt-0.5">
                Merchant goodwill & patron trust
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-forest/10 dark:bg-brass/10 text-forest dark:text-brass flex items-center justify-center shrink-0">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl text-foreground font-medium">
                10,000+
              </div>
              <div className="text-xs text-muted font-sans font-light mt-0.5">
                Bespoke suits & garments tailored
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-forest/10 dark:bg-brass/10 text-forest dark:text-brass flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-serif text-2xl sm:text-3xl text-foreground font-medium">
                11 Sectors
              </div>
              <div className="text-xs text-muted font-sans font-light mt-0.5">
                Corporate uniform fleets outfitted
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
