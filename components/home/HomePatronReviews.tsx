'use client';

import React, { useState } from 'react';
import { Container } from '@/components/layout/container';
import { Quote, ChevronLeft, ChevronRight, Star, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface PatronReview {
  id: number;
  name: string;
  rating: number;
  timeAgo: string;
  quote: string;
  tag: string;
  source: string;
  avatarColor: string;
}

const GOOGLE_REVIEWS: PatronReview[] = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    rating: 5,
    timeAgo: '3 months ago',
    quote:
      'Selection Textiles on B.V.K. Iyengar Road is my go-to place for all wedding shopping and suiting. Incredible variety of fabrics, premium quality, and very reasonable wholesale and retail pricing. The staff is extremely helpful!',
    tag: 'Wedding Shopping & Fine Suiting',
    source: 'Google Review',
    avatarColor: 'bg-emerald-600',
  },
  {
    id: 2,
    name: 'Suresh Shetty',
    rating: 5,
    timeAgo: '5 months ago',
    quote:
      'Best textile shop in Bangalore for shirting and suiting materials. Bought fabrics for family functions and custom sherwanis. The quality is top-notch and lasts long. Highly recommend!',
    tag: 'Family Functions & Sherwanis',
    source: 'Google Review',
    avatarColor: 'bg-blue-600',
  },
  {
    id: 3,
    name: 'Anand Sharma',
    rating: 5,
    timeAgo: '7 months ago',
    quote:
      'Huge collection of corporate uniforms and ethnic wear fabrics. Visited their showroom based on recommendation and was not disappointed. Excellent customer service and authentic material.',
    tag: 'Corporate Uniforms & Ethnic Wear',
    source: 'Google Review',
    avatarColor: 'bg-amber-600',
  },
  {
    id: 4,
    name: 'Vikram Rao',
    rating: 5,
    timeAgo: '1 year ago',
    quote:
      'A landmark shop on B.V.K. Iyengar Road. If you are looking for pure cottons, silks, suiting, or custom tailoring fabrics, this is the best spot in Bangalore. Great prices and genuine quality.',
    tag: 'Pure Cottons, Silks & Suiting',
    source: 'Google Review',
    avatarColor: 'bg-purple-600',
  },
  {
    id: 5,
    name: 'Nagesh Rao',
    rating: 5,
    timeAgo: '4 months ago',
    quote:
      'Very cooperative staff and vast range of designs. Whether you want festive wear or daily formals, Selection Textiles has everything under one roof. Amazing experience!',
    tag: 'Festive Wear & Daily Formals',
    source: 'Google Review',
    avatarColor: 'bg-teal-600',
  },
  {
    id: 6,
    name: 'K. Raghavendra',
    rating: 5,
    timeAgo: '6 months ago',
    quote:
      'Trusted textile store in Chickpet since decades. Authentic Raymond and Linen Club materials at wholesale rates. Truly unmatched quality and customer service.',
    tag: 'Branded Mill Fabrics',
    source: 'Google Review',
    avatarColor: 'bg-rose-600',
  },
];

export function HomePatronReviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevReview = () => {
    setActiveIndex((prev) => (prev === 0 ? GOOGLE_REVIEWS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setActiveIndex((prev) => (prev === GOOGLE_REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const current = GOOGLE_REVIEWS[activeIndex];

  return (
    <section
      aria-label="What Our Patrons Say"
      className="relative py-20 sm:py-28 bg-[#FAF7F2] dark:bg-[#0B1411] border-b border-border/80 text-foreground overflow-hidden"
    >
      <Container size="wide">
        {/* Section Header with Verified Google Reviews Trust Badge */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          {/* Google Rating Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface border border-border shadow-2xs mb-4">
            {/* Google "G" Logo Icon */}
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span className="text-xs font-semibold text-foreground font-sans">
              Google Customer Reviews
            </span>
            <div className="flex items-center gap-0.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current stroke-current" />
              ))}
            </div>
            <span className="text-xs font-bold text-foreground font-mono">4.9 / 5.0</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground font-normal tracking-tight text-balance leading-tight">
            What Our Patrons Have to Say
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-muted font-sans leading-relaxed text-balance max-w-2xl font-light">
            Real feedback from verified Google patrons who visit our B.V.K. Iyengar Road showroom for suiting fabrics, wedding occasionwear, and corporate fleets.
          </p>
        </div>

        {/* Featured Testimonial Spotlight */}
        <div className="max-w-4xl mx-auto">
          <div className="relative p-5 sm:p-12 lg:p-16 rounded-3xl sm:rounded-[2.5rem] bg-surface border border-border shadow-soft-lg transition-all duration-500">
            <div className="flex flex-col gap-4 mb-5 sm:flex-row sm:items-center sm:justify-between sm:mb-8">
              <div className="flex items-center gap-3">
                {/* Avatar Initial */}
                <div
                  aria-hidden="true"
                  className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full ${current.avatarColor} text-white font-sans font-semibold text-base flex items-center justify-center shadow-xs`}
                >
                  {current.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-serif text-lg sm:text-xl text-foreground font-medium">
                      {current.name}
                    </span>
                    <CheckCircle2 aria-hidden="true" className="w-4 h-4 shrink-0 text-emerald-600 fill-emerald-100 dark:fill-emerald-950" />
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted font-sans">
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">Verified Google Review</span>
                    <span className="hidden sm:inline" aria-hidden="true">•</span>
                    <span className="hidden sm:inline">{current.timeAgo}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div role="img" aria-label={`${current.rating} out of 5 stars`} className="flex items-center gap-1 text-amber-500">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} aria-hidden="true" className="w-4 h-4 sm:w-5 sm:h-5 fill-current stroke-current" />
                  ))}
                </div>
                <span className="text-xs text-muted sm:hidden">{current.timeAgo}</span>
              </div>
            </div>

            {/* Testimonial Quote */}
            <blockquote className="font-serif text-base sm:text-xl md:text-2xl text-foreground/90 font-light leading-relaxed mb-6 sm:mb-8">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            {/* Category Tag & Navigation Controls */}
            <div className="pt-6 border-t border-border/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/10 border border-forest/20 text-forest text-xs font-sans font-medium">
                <span>{current.tag}</span>
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-3 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={prevReview}
                  aria-label="Previous Google review"
                  className="w-10 h-10 rounded-full border border-border hover:border-forest bg-surface-muted hover:bg-forest hover:text-ivory text-foreground flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-2xs"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs font-mono text-muted px-1">
                  {activeIndex + 1} / {GOOGLE_REVIEWS.length}
                </span>
                <button
                  type="button"
                  onClick={nextReview}
                  aria-label="Next Google review"
                  className="w-10 h-10 rounded-full border border-border hover:border-forest bg-surface-muted hover:bg-forest hover:text-ivory text-foreground flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-2xs"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Testimonial Indicator Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {GOOGLE_REVIEWS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to review ${idx + 1}`}
                className={`relative h-2 rounded-full transition-all cursor-pointer before:absolute before:-inset-x-1 before:-inset-y-4 ${
                  activeIndex === idx ? 'w-8 bg-forest' : 'w-2 bg-border hover:bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 3-Column Mini Cards of Verified Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
          {GOOGLE_REVIEWS.slice(0, 3).map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-2xl bg-surface border border-border/80 shadow-soft-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current stroke-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-muted font-sans">{review.timeAgo}</span>
                </div>
                <p className="text-xs sm:text-sm text-foreground/85 font-sans leading-relaxed line-clamp-4">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-foreground font-sans">{review.name}</p>
                  <p className="text-[11px] text-forest font-medium">{review.tag}</p>
                </div>
                <span className="text-[11px] uppercase font-semibold tracking-wider text-muted font-sans">
                  Google
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* External Google Maps Reviews Link */}
        <div className="text-center mt-10">
          <a
            href="https://maps.google.com/?q=Selection+Textiles+B.V.K.+Iyengar+Road+Bengaluru"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface border border-border hover:border-forest/40 text-foreground hover:text-forest text-xs font-sans font-medium transition-all shadow-2xs hover:shadow-soft"
          >
            <span>View All Reviews on Google Maps</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </Container>
    </section>
  );
}
