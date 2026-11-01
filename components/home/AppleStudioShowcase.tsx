'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  Scissors,
  CheckCircle2,
  Lock,
  Clock,
} from 'lucide-react';
import { Container } from '@/components/layout/container';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface GarmentConfig {
  id: string;
  category: string;
  title: string;
  image: string;
  swatchName: string;
  swatchHex: string;
  swatchBorderHex: string;
  fabricGrade: string;
  canvas: string;
}

const CATEGORIES = ['Suits', 'Bandhgala', 'Shirts', 'Sherwanis'];

const GARMENT_CONFIGS: GarmentConfig[] = [
  {
    id: 'navy-double-breasted',
    category: 'Suits',
    title: 'Savile Double-Breasted Suit',
    image: '/images/products/bespoke-suits-model-one.png',
    swatchName: 'Midnight Navy',
    swatchHex: '#1D2A44',
    swatchBorderHex: '#31446B',
    fabricGrade: 'Super 130s Merino Wool',
    canvas: 'Full Floating Canvas',
  },
  {
    id: 'charcoal-suit',
    category: 'Suits',
    title: 'Executive Charcoal Two-Piece',
    image: '/images/products/classic-two-piece-suit.png',
    swatchName: 'Charcoal',
    swatchHex: '#393C40',
    swatchBorderHex: '#52575D',
    fabricGrade: 'Super 150s Tropical Worsted',
    canvas: 'Soft Floating Canvas',
  },
  {
    id: 'onyx-bandhgala',
    category: 'Bandhgala',
    title: 'Imperial Onyx Bandhgala',
    image: '/images/products/tailored-bandhgala-coat.png',
    swatchName: 'Imperial Onyx',
    swatchHex: '#161B26',
    swatchBorderHex: '#2A3347',
    fabricGrade: 'Cashmere-Wool Blend',
    canvas: 'Hand-Canvassed Front',
  },
  {
    id: 'white-shirt',
    category: 'Shirts',
    title: 'Made-to-Measure Dress Shirt',
    image: '/images/products/made-to-measure-formal-shirt.png',
    swatchName: 'Pearl White',
    swatchHex: '#FFFFFF',
    swatchBorderHex: '#CBD5E1',
    fabricGrade: 'Giza 87 Egyptian Cotton',
    canvas: 'Soft Interlining',
  },
  {
    id: 'burgundy-modi',
    category: 'Bandhgala',
    title: 'Royal Burgundy Modi Coat',
    image: '/images/products/modi-coat-heritage.png',
    swatchName: 'Burgundy',
    swatchHex: '#561C24',
    swatchBorderHex: '#7E2A36',
    fabricGrade: 'Handspun Matka Raw Silk',
    canvas: 'Natural Canvas',
  },
  {
    id: 'emerald-sherwani',
    category: 'Sherwanis',
    title: 'Royal Emerald Sherwani',
    image: '/images/products/regal-sherwanis-model-one.png',
    swatchName: 'Emerald',
    swatchHex: '#183D2B',
    swatchBorderHex: '#2D6B4D',
    fabricGrade: 'Mulberry Raw Silk',
    canvas: 'Handcrafted Foundation',
  },
];

export function AppleStudioShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mobileTab, setMobileTab] = useState<'preview' | 'specs'>('preview');
  const [cursorPos, setCursorPos] = useState({ x: 17, y: 25 });
  const [isClicking, setIsClicking] = useState(false);
  const [progress, setProgress] = useState(0);

  const currentGarment = GARMENT_CONFIGS[currentIndex];
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Precise coordinates inside the 3x2 relative swatch grid
  const swatchTargets = [
    { x: 17, y: 25 }, // Swatch 1: Midnight Navy (Row 1, Col 1)
    { x: 50, y: 25 }, // Swatch 2: Charcoal (Row 1, Col 2)
    { x: 83, y: 25 }, // Swatch 3: Onyx (Row 1, Col 3)
    { x: 17, y: 75 }, // Swatch 4: White (Row 2, Col 1)
    { x: 50, y: 75 }, // Swatch 5: Burgundy (Row 2, Col 2)
    { x: 83, y: 75 }, // Swatch 6: Emerald (Row 2, Col 3)
  ];

  // User manual swatch click handler
  const handleSelectGarment = (index: number) => {
    setCurrentIndex(index);
    setCursorPos(swatchTargets[index]);
    setIsClicking(true);
    setTimeout(() => setIsClicking(false), 200);
  };

  const handleCategoryClick = (cat: string) => {
    const matchIdx = GARMENT_CONFIGS.findIndex((g) => g.category === cat);
    if (matchIdx !== -1) {
      handleSelectGarment(matchIdx);
    }
  };

  // Autonomous animation cycle
  useEffect(() => {
    const CYCLE_DURATION_MS = 4600;
    const PROGRESS_TICK_MS = 50;

    setProgress(0);
    const startTime = Date.now();

    progressIntervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min((elapsed / CYCLE_DURATION_MS) * 100, 100);
      setProgress(pct);
    }, PROGRESS_TICK_MS);

    timerRef.current = setTimeout(() => {
      const nextIndex = (currentIndex + 1) % GARMENT_CONFIGS.length;
      const targetPos = swatchTargets[nextIndex];

      // 1. Move cursor to next swatch
      setCursorPos(targetPos);

      // 2. Click after arrival
      setTimeout(() => {
        setIsClicking(true);

        // 3. Switch garment after click down
        setTimeout(() => {
          setCurrentIndex(nextIndex);
          setIsClicking(false);
        }, 220);
      }, 700);
    }, CYCLE_DURATION_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [currentIndex]);

  return (
    <section
      id="apple-studio-showcase"
      className="relative py-10 sm:py-14 lg:py-16 bg-white dark:bg-neutral-950 border-t border-neutral-200 dark:border-white/10 overflow-hidden select-none"
    >
      <Container size="wide" className="relative z-10">
        {/* ========================================================================= */}
        {/* SECTION HEADER — CLEAN & UNCLUTTERED                                      */}
        {/* ========================================================================= */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-neutral-900 dark:text-white font-normal tracking-tight text-balance leading-tight">
            Crafted to Measure. Visualized in Real Time.
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed text-balance max-w-xl font-light">
            Interactive silhouette preview and cloth configurator.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* THE APPLE MACBOOK PRO HARDWARE FRAME (PROPER SCREEN FIT, ZERO OVERFLOW)  */}
        {/* ========================================================================= */}
        <div className="max-w-5xl xl:max-w-6xl mx-auto">
          {/* Authentic MacBook Pro Enclosure */}
          <div className="relative rounded-[20px] sm:rounded-[28px] border border-[#CBD0D8] dark:border-white/10 bg-[#E8EAEF] dark:bg-[#1E2024] p-2 sm:p-2.5 shadow-2xl shadow-neutral-900/15 transition-all duration-300">
            {/* Top Display Bezel with FaceTime Camera Sensor */}
            <div className="flex items-center justify-center pb-1 pt-0.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#121316] border border-white/20 flex items-center justify-center shadow-inner">
                <div className="w-1 h-1 rounded-full bg-[#202538]" />
              </div>
            </div>

            {/* macOS Screen Container */}
            <div className="rounded-[12px] sm:rounded-[18px] overflow-hidden border border-[#D0D4DC] dark:border-white/10 bg-white dark:bg-[#121316] shadow-sm">
              {/* macOS Safari Window Titlebar */}
              <div className="h-9 sm:h-10 px-3 sm:px-5 bg-[#F2F4F7] dark:bg-[#252830] border-b border-[#D8DBE0] dark:border-white/10 flex items-center justify-between gap-3 select-none">
                {/* Traffic Light Buttons */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E] shadow-2xs block" />
                  <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123] shadow-2xs block" />
                  <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29] shadow-2xs block" />
                </div>

                {/* Centered URL Bar */}
                <div className="flex-1 max-w-sm mx-auto flex items-center justify-center gap-2 px-3.5 py-1 rounded-md bg-white dark:bg-black/30 border border-[#D0D4DC] dark:border-white/10 text-xs font-mono text-neutral-900 dark:text-neutral-100 shadow-2xs">
                  <Lock className="w-3 h-3 text-[#0E382B] dark:text-[#52B788] shrink-0" />
                  <span className="font-semibold tracking-tight text-[11px] sm:text-xs">selectiontextiles.com</span>
                </div>

                {/* Right Status Indicator */}
                <div className="w-14 sm:w-16 shrink-0 flex justify-end items-center gap-1.5 text-[10px] font-mono text-neutral-600 dark:text-neutral-400">
                  <span className="w-2 h-2 rounded-full bg-[#0E382B] dark:bg-[#52B788] animate-pulse" />
                  <span className="hidden sm:inline font-semibold">LIVE</span>
                </div>
              </div>

              {/* Loop Progress Bar */}
              <div className="h-[2px] w-full bg-neutral-200 dark:bg-white/5">
                <div
                  className="h-full bg-[#0E382B] dark:bg-[#52B788] transition-all duration-75 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* INSIDE ATELIER INTERIOR STAGE */}
              <div className="p-3.5 sm:p-5 lg:p-6 bg-white dark:bg-[#121316] text-neutral-900 dark:text-white">
                {/* Clean Sub-Header Bar (Minimal, No Clutter) */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-neutral-200 dark:border-white/10 text-xs font-sans text-neutral-600 dark:text-neutral-300">
                  <div className="flex items-center gap-2">
                    <span className="text-[#0E382B] dark:text-[#52B788] font-serif font-semibold text-xs sm:text-sm tracking-wide">
                      {currentGarment.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
                    <Clock className="w-3 h-3 text-[#0E382B] dark:text-[#52B788]" />
                    <span className="font-medium">Est. 1979 • Bengaluru</span>
                  </div>
                </div>

                {/* Mobile View Toggle (< md) */}
                <div className="flex md:hidden items-center justify-center gap-2 pt-3 pb-1">
                  <button
                    type="button"
                    onClick={() => setMobileTab('preview')}
                    className={cn(
                      'flex-1 py-1.5 px-3 rounded-lg text-xs font-sans font-medium transition-all text-center',
                      mobileTab === 'preview'
                        ? 'bg-[#0E382B] text-white shadow-2xs'
                        : 'bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-300'
                    )}
                  >
                    Garment View
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileTab('specs')}
                    className={cn(
                      'flex-1 py-1.5 px-3 rounded-lg text-xs font-sans font-medium transition-all text-center',
                      mobileTab === 'specs'
                        ? 'bg-[#0E382B] text-white shadow-2xs'
                        : 'bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-300'
                    )}
                  >
                    Palette & Craft
                  </button>
                </div>

                {/* Main Workspace Split Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 items-stretch pt-3 sm:pt-4">
                  {/* LEFT COLUMN: Garment Model & Presentation */}
                  <div
                    className={cn(
                      'md:col-span-5 flex flex-col justify-between',
                      mobileTab === 'specs' ? 'hidden md:flex' : 'flex'
                    )}
                  >
                    {/* Garment Image Card with High-Res Fit */}
                    <div className="relative w-full aspect-[4/5] sm:aspect-[4/4.8] md:h-[390px] lg:h-[420px] rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 shadow-soft">
                      {GARMENT_CONFIGS.map((cfg, idx) => (
                        <div
                          key={cfg.id}
                          className={cn(
                            'absolute inset-0 transition-opacity duration-700 ease-in-out',
                            idx === currentIndex
                              ? 'opacity-100 z-10'
                              : 'opacity-0 z-0 pointer-events-none'
                          )}
                        >
                          <Image
                            src={cfg.image}
                            alt={cfg.title}
                            fill
                            unoptimized
                            priority
                            sizes="(max-width: 768px) 100vw, 40vw"
                            className="object-cover object-top"
                          />
                        </div>
                      ))}

                      {/* Clean Bottom Title Tag on Image */}
                      <div className="absolute inset-x-0 bottom-0 z-20 p-3 sm:p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
                        <h3 className="font-serif text-base sm:text-lg text-white font-medium drop-shadow-sm leading-snug">
                          {currentGarment.title}
                        </h3>
                      </div>
                    </div>

                    {/* Quick Swatch Thumbnails on Mobile Preview */}
                    <div className="flex md:hidden items-center justify-center gap-2 mt-3">
                      {GARMENT_CONFIGS.map((cfg, idx) => (
                        <button
                          key={cfg.id}
                          type="button"
                          onClick={() => handleSelectGarment(idx)}
                          className={cn(
                            'w-7 h-7 rounded-full border transition-transform duration-200 relative',
                            idx === currentIndex
                              ? 'ring-2 ring-[#0E382B] scale-110'
                              : 'opacity-70 hover:opacity-100'
                          )}
                          style={{
                            backgroundColor: cfg.swatchHex,
                            borderColor: cfg.swatchBorderHex,
                          }}
                          aria-label={cfg.swatchName}
                        />
                      ))}
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Interactive Atelier Configurator */}
                  <div
                    className={cn(
                      'md:col-span-7 flex flex-col justify-between gap-3 bg-neutral-50/70 dark:bg-white/5 border border-neutral-200 dark:border-white/10 rounded-xl p-3.5 sm:p-4 shadow-2xs',
                      mobileTab === 'preview' ? 'hidden md:flex' : 'flex'
                    )}
                  >
                    {/* Top: Silhouette Category Selector */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                          Silhouette
                        </span>
                      </div>

                      {/* Silhouette Category Selector */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        {CATEGORIES.map((cat) => {
                          const isCatActive = currentGarment.category === cat;
                          return (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => handleCategoryClick(cat)}
                              className={cn(
                                'px-2.5 py-1.5 rounded-lg text-xs font-sans transition-all duration-200 flex items-center justify-center gap-1 text-center cursor-pointer',
                                isCatActive
                                  ? 'bg-[#0E382B] text-white font-medium shadow-2xs'
                                  : 'bg-white dark:bg-white/5 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-white/10 hover:border-neutral-300'
                              )}
                            >
                              {isCatActive && <CheckCircle2 className="w-3 h-3 text-white shrink-0" />}
                              <span>{cat}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Middle: Color & Cloth Palette */}
                    <div className="pt-2 border-t border-neutral-200 dark:border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                          Color & Cloth
                        </span>
                        <span className="text-xs font-sans font-semibold text-[#0E382B] dark:text-[#52B788]">
                          {currentGarment.swatchName}
                        </span>
                      </div>

                      {/* Swatches Grid */}
                      <div className="relative">
                        <div className="grid grid-cols-3 gap-2">
                          {GARMENT_CONFIGS.map((cfg, idx) => {
                            const isSelected = idx === currentIndex;
                            return (
                              <button
                                key={cfg.id}
                                type="button"
                                onClick={() => handleSelectGarment(idx)}
                                className={cn(
                                  'py-2 px-1.5 rounded-lg border transition-all duration-300 flex flex-col items-center text-center gap-1 cursor-pointer hover:border-[#0E382B]/50',
                                  isSelected
                                    ? 'bg-white dark:bg-white/15 border-[#0E382B] dark:border-[#52B788] shadow-2xs ring-1 ring-[#0E382B]/30'
                                    : 'bg-white/80 dark:bg-black/20 border-neutral-200 dark:border-white/10 opacity-75 hover:opacity-100'
                                )}
                              >
                                <div className="relative">
                                  <span
                                    className="w-6 h-6 rounded-full border shadow-inner block transition-transform duration-300"
                                    style={{
                                      backgroundColor: cfg.swatchHex,
                                      borderColor: cfg.swatchBorderHex,
                                    }}
                                  />
                                  {isSelected && (
                                    <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#0E382B] text-white flex items-center justify-center text-[8px] font-bold shadow-2xs">
                                      ✓
                                    </span>
                                  )}
                                </div>
                                <span className="text-[10px] font-sans font-medium text-neutral-800 dark:text-neutral-200 truncate w-full">
                                  {cfg.swatchName}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Autonomous Virtual macOS Cursor */}
                        <div
                          className="absolute z-30 pointer-events-none transition-all duration-700 ease-out"
                          style={{
                            left: `${cursorPos.x}%`,
                            top: `${cursorPos.y}%`,
                            transform: 'translate(-3px, -3px)',
                          }}
                        >
                          {isClicking && (
                            <span className="absolute -inset-2.5 rounded-full border-2 border-[#0E382B] bg-[#0E382B]/20 animate-ping opacity-75" />
                          )}
                          <div
                            className={cn(
                              'transition-transform duration-150',
                              isClicking ? 'scale-85' : 'scale-100'
                            )}
                          >
                            <svg
                              width="22"
                              height="22"
                              viewBox="0 0 24 24"
                              fill="none"
                              className="drop-shadow-[0_2px_5px_rgba(0,0,0,0.35)]"
                            >
                              <path
                                d="M5.5 3.5L19 12L12 14L8.5 20.5L5.5 3.5Z"
                                fill="#1A1A1A"
                                stroke="#FFFFFF"
                                strokeWidth="1.5"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom: Streamlined Spec Highlight */}
                    <div className="pt-2 border-t border-neutral-200 dark:border-white/10">
                      <div className="bg-white dark:bg-black/30 rounded-lg px-3 py-2 border border-neutral-200/80 dark:border-white/10 flex items-center justify-between text-[11px] shadow-2xs">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="text-neutral-400 dark:text-neutral-500 uppercase tracking-wider text-[9px] font-semibold shrink-0">Cloth</span>
                          <span className="text-neutral-900 dark:text-white font-medium truncate">{currentGarment.fabricGrade}</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0 ml-3">
                          <span className="text-neutral-400 dark:text-neutral-500 uppercase tracking-wider text-[9px] font-semibold shrink-0">Craft</span>
                          <span className="text-[#0E382B] dark:text-[#52B788] font-semibold">{currentGarment.canvas}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom MacBook Aluminum Lip with Center Thumb Notch */}
            <div className="h-3 sm:h-3.5 w-full bg-[#D6D9E0] dark:bg-[#18191D] border-t border-neutral-300 dark:border-white/10 flex items-center justify-center rounded-b-[18px] sm:rounded-b-[26px]">
              <div className="w-20 sm:w-28 h-1 rounded-full bg-neutral-400/50 dark:bg-white/20" />
            </div>
          </div>

          {/* Slim Post-Showcase Showroom Invitation Strip */}
          <div className="mt-4 sm:mt-5 p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15171B] border border-neutral-200 dark:border-white/10 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#0E382B]/10 dark:bg-[#52B788]/15 text-[#0E382B] dark:text-[#52B788] flex items-center justify-center shrink-0">
                <Scissors className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-base sm:text-lg text-neutral-900 dark:text-white font-normal leading-snug">
                  Experience These Cloth Bolts in Person
                </h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
                  Drafted & tailored by master cutters at our B.V.K. Iyengar Road showroom in Bengaluru.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0 justify-end">
              <Link href="/contact" className="flex-1 sm:flex-initial">
                <Button
                  variant="primary"
                  size="sm"
                  className="w-full sm:w-auto gap-1.5 bg-[#0E382B] hover:bg-[#0A261D] text-white shadow-soft text-xs"
                >
                  <span>Book Atelier Consultation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
              <Link href="/collections" className="flex-1 sm:flex-initial">
                <Button variant="outline" size="sm" className="w-full sm:w-auto text-xs border-neutral-300 dark:border-white/20">
                  View Collections
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
