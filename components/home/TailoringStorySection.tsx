'use client';

import React, { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Container } from '@/components/layout/container';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, MoveHorizontal, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FabricSwatch {
  id: string;
  name: string;
  origin: string;
  gsm: string;
  drape: string;
  swatchClass: string;
  note: string;
}

const FABRIC_SWATCHES: FabricSwatch[] = [
  {
    id: 'merino',
    name: 'Super 150s Merino',
    origin: 'Biella, Italy',
    gsm: '260 GSM',
    drape: 'Fluid & Crisp',
    swatchClass: 'from-[#1a2639] via-[#273c5a] to-[#111927]',
    note: 'High-twist year-round suiting with natural crease recovery.',
  },
  {
    id: 'linen',
    name: 'Belgian Solbiati Linen',
    origin: 'Flanders, Belgium',
    gsm: '290 GSM',
    drape: 'Relaxed Structure',
    swatchClass: 'from-[#d8cbb8] via-[#c7b79e] to-[#b3a186]',
    note: 'Breathable open weave tailored for warm-weather elegance.',
  },
  {
    id: 'silk',
    name: 'Silk-Wool Jacquard',
    origin: 'Varanasi & Como',
    gsm: '310 GSM',
    drape: 'Sculpted Lustre',
    swatchClass: 'from-[#2e1f27] via-[#4a2e3b] to-[#1c1217]',
    note: 'Ceremonial richness engineered for bandhgalas and eveningwear.',
  },
  {
    id: 'cotton',
    name: 'Giza 87 Poplin',
    origin: 'Nile Delta, Egypt',
    gsm: '135 GSM',
    drape: 'Featherlight',
    swatchClass: 'from-[#f4f1ea] via-[#e8e2d5] to-[#d9d0be]',
    note: 'Extra-long staple shirting with a luminous, silk-like handfeel.',
  },
];

export function TailoringStorySection() {
  const [sliderPos, setSliderPos] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedSwatch, setSelectedSwatch] = useState<FabricSwatch>(
    FABRIC_SWATCHES[0]
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.round((x / rect.width) * 100);
    setSliderPos(Math.max(8, Math.min(92, percent)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="tailoring-story"
      aria-label="The Art of Tailoring — Where Fabric Becomes Form"
      className="relative w-full bg-ivory dark:bg-[#071714] text-foreground py-16 sm:py-24 lg:py-28 overflow-hidden transition-colors"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          {/* LEFT: INTERACTIVE BEFORE/AFTER FABRIC-TO-FORM SLIDER (7 cols) */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              role="slider"
              aria-label="Drag to compare raw shirting craft and finished bespoke suit"
              aria-valuemin={8}
              aria-valuemax={92}
              aria-valuenow={sliderPos}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(8, p - 5));
                if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(92, p + 5));
              }}
              className="relative w-full aspect-[4/4.3] sm:aspect-[16/11] rounded-[28px] overflow-hidden bg-surface-muted shadow-soft-lg border border-sand/50 dark:border-forest-muted/60 select-none touch-none cursor-ew-resize group"
            >
              {/* BASE LAYER (RIGHT): FINISHED BESPOKE FORM */}
              <div className="absolute inset-0">
                <Image
                  src="/images/collections/suits-blazers.png"
                  alt="Finished Bespoke Suit Silhouette"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-top pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15 pointer-events-none" />
              </div>

              {/* CLIPPED LAYER (LEFT): FINE SHIRTING & CRAFT */}
              <div
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                className="absolute inset-0"
              >
                <Image
                  src="/images/products/made-to-measure-formal-shirt.png"
                  alt="Fine Fabric & Single-Needle Tailoring"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-top pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15 pointer-events-none" />
              </div>

              {/* VERTICAL BRASS DIVIDER LINE & HANDLE */}
              <div
                style={{ left: `${sliderPos}%` }}
                className="absolute top-0 bottom-0 -translate-x-1/2 w-[2px] bg-brass shadow-[0_0_16px_rgba(196,164,104,0.8)] pointer-events-none z-20"
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-forest-dark border-2 border-brass text-brass shadow-xl flex items-center justify-center transition-transform group-hover:scale-110">
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>

              {/* CORNER LABELS */}
              <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[11px] uppercase tracking-[0.16em] text-ivory font-sans pointer-events-none">
                01 · Fine Cloth
              </div>
              <div className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[11px] uppercase tracking-[0.16em] text-brass font-sans pointer-events-none">
                02 · Bespoke Form
              </div>

              {/* BOTTOM QUICK PRESET PILLS */}
              <div
                onPointerDown={(e) => e.stopPropagation()}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 p-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15"
              >
                {[
                  { label: 'Cloth', val: 85 },
                  { label: '50 / 50', val: 50 },
                  { label: 'Form', val: 15 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setSliderPos(preset.val)}
                    className={cn(
                      'px-3 py-1 rounded-full text-[11px] font-sans tracking-wide transition-colors',
                      Math.abs(sliderPos - preset.val) < 10
                        ? 'bg-brass text-forest-dark font-medium'
                        : 'text-ivory/80 hover:text-ivory'
                    )}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: HEADLINE + TACTILE FABRIC SWATCH SELECTOR + CTAs (5 cols) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/8 dark:bg-brass/15 border border-forest/15 dark:border-brass/25 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-brass" />
                <span className="text-[11px] uppercase tracking-[0.2em] font-sans font-medium text-forest dark:text-brass">
                  Drag to Transform
                </span>
              </div>

              <h2 className="font-serif font-light text-forest-dark dark:text-ivory leading-[1.06] text-[clamp(2.25rem,3.8vw,3.6rem)] text-balance">
                Where Fabric <br />
                <span className="italic font-normal text-brass">Becomes Form</span>
              </h2>

              <p className="font-sans text-sm sm:text-base text-charcoal/80 dark:text-ivory/80 leading-relaxed font-light mt-4">
                Slide across the canvas to see how raw, breathable textiles are
                sculpted into an effortless bespoke silhouette.
              </p>
            </div>

            {/* TACTILE FABRIC SWATCH PICKER */}
            <div className="p-5 rounded-2xl bg-white/70 dark:bg-white/[0.03] border border-sand/60 dark:border-forest-muted/60 shadow-soft">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-[0.18em] font-sans text-charcoal/65 dark:text-ivory/65">
                  Select a Mill Swatch
                </span>
                <span className="text-xs font-serif italic text-brass">
                  {selectedSwatch.origin}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2.5 mb-4">
                {FABRIC_SWATCHES.map((swatch) => {
                  const isSelected = swatch.id === selectedSwatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => setSelectedSwatch(swatch)}
                      aria-label={`Select ${swatch.name}`}
                      className={cn(
                        'relative h-12 rounded-xl bg-gradient-to-br transition-all duration-200 border',
                        swatch.swatchClass,
                        isSelected
                          ? 'ring-2 ring-brass ring-offset-2 ring-offset-ivory dark:ring-offset-[#071714] scale-[1.03] border-brass'
                          : 'border-black/10 dark:border-white/10 opacity-80 hover:opacity-100'
                      )}
                    />
                  );
                })}
              </div>

              <motion.div
                key={selectedSwatch.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg text-forest-dark dark:text-ivory font-medium">
                    {selectedSwatch.name}
                  </h3>
                  <span className="text-xs font-sans font-medium text-brass">
                    {selectedSwatch.gsm} · {selectedSwatch.drape}
                  </span>
                </div>
                <p className="font-sans text-xs text-charcoal/75 dark:text-ivory/75 mt-1 leading-relaxed">
                  {selectedSwatch.note}
                </p>
              </motion.div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/tailoring" className="flex-1 sm:flex-initial">
                <Button
                  size="lg"
                  className="w-full sm:w-auto gap-2 bg-forest hover:bg-forest/90 text-ivory dark:bg-sage dark:text-forest-dark dark:hover:bg-sage/90 shadow-soft font-sans font-medium hover:scale-[1.02] transition-transform"
                >
                  <span>Explore Tailoring</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </Link>

              <Link href="/contact" className="flex-1 sm:flex-initial">
                <button
                  type="button"
                  className="w-full sm:w-auto h-12 px-7 text-xs uppercase tracking-widest-editorial font-sans font-medium rounded-lg border border-forest/30 dark:border-ivory/30 bg-transparent hover:bg-forest/5 dark:hover:bg-white/5 text-forest dark:text-ivory transition-all active:scale-[0.98]"
                >
                  Visit Showroom
                </button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
