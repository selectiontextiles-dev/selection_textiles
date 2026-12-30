'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/layout/container';
import { ButtonLink } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';

export function HeritageFoundersSection() {
  return (
    <section
      aria-label="About Selection Textiles and Founder Heritage"
      className="relative py-16 sm:py-24 lg:py-28 bg-[#FAF7F2] border-t border-b border-[#E8E1D5] text-foreground overflow-hidden"
    >
      <Container size="wide">
        <div className="max-w-6xl mx-auto flex flex-col gap-10 lg:gap-12">
          {/* ======================================================================= */}
          {/* TOP: EDITORIAL HEADING                                                  */}
          {/* ======================================================================= */}
          <div className="flex flex-col gap-3 max-w-3xl">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground font-normal tracking-tight leading-tight">
              Fabrics &amp; menswear in Chickpet, Bengaluru since 1979
            </h2>
            <p className="leading-relaxed text-muted">
              At our showroom on B.V.K. Iyengar Road, you can compare{' '}
              <Link className="underline underline-offset-4" href="/fabrics">suiting and shirting fabrics</Link>{' '}
              by the metre, try on wedding sherwanis or book a fitting for a{' '}
              <Link className="underline underline-offset-4" href="/tailoring">made-to-measure suit</Link>.
              We also supply <Link className="underline underline-offset-4" href="/corporate">corporate uniforms</Link> for teams across Karnataka.
            </p>
          </div>

          {/* ======================================================================= */}
          {/* UNIFIED LEADERSHIP CARD                                                 */}
          {/* Row 1: Krishnan (Image Left, Text Right)                                */}
          {/* Row 2: Subramani (Text Left, Image Right)                               */}
          {/* ======================================================================= */}
          <div className="rounded-3xl p-6 sm:p-8 lg:p-10 bg-surface border border-border/80 shadow-soft-lg flex flex-col gap-8 sm:gap-10">
            {/* ROW 1: MR. NAKODE S. KRISHNAN (IMAGE LEFT, TEXT RIGHT) */}
            <div className="flex flex-col md:flex-row gap-6 lg:gap-10 items-center md:items-start group">
              {/* Archival Portrait Frame (Left) */}
              <div className="relative w-40 h-52 sm:w-48 sm:h-60 shrink-0 rounded-2xl overflow-hidden bg-gradient-to-b from-[#F2ECE1] via-[#E8E0D1] to-[#DDD4C2] border-2 border-[#D5C9B5] shadow-soft">
                <Image
                  src="/images/founders/founder_krishnan_hq.jpg"
                  alt="Mr. Nakode S. Krishnan - Founder of Selection Textiles"
                  fill
                  quality={82}
                  sizes="(max-width: 639px) 175px, 210px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Bio Content (Right) */}
              <div className="flex flex-col flex-1 text-center md:text-left justify-between">
                <div>
                  <div className="text-xs font-sans text-forest font-semibold uppercase tracking-wider mb-1">
                    Founder • First Generation
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-foreground font-medium">
                    Mr. Nakode S. Krishnan
                  </h3>
                  <p className="text-sm sm:text-base text-foreground/85 font-sans leading-relaxed mt-3">
                    In 1979, <strong className="text-foreground font-semibold">Sri Nakode S. Krishnan</strong> founded Selection Textiles in <strong className="text-foreground font-semibold">Bengaluru</strong>. Drawing upon deep, hands-on experience in textile suiting and shirting, he established the business on foundational principles: direct sourcing from India&apos;s finest mills, uncompromising cloth authenticity, and trusted, personal service for every patron.
                  </p>
                  <p className="text-xs sm:text-sm font-sans text-muted leading-relaxed mt-2.5">
                    Built four decades of trusted goodwill through direct mill relationships, uncompromised yardage integrity, and authentic suiting and shirting fabrics.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-border/60" />

            {/* ROW 2: MR. NAKODE K. SUBRAMANI (TEXT LEFT, IMAGE RIGHT) */}
            <div className="flex flex-col-reverse md:flex-row gap-6 lg:gap-10 items-center md:items-start group">
              {/* Bio Content (Left) */}
              <div className="flex flex-col flex-1 text-center md:text-left justify-between">
                <div>
                  <div className="text-xs font-sans text-forest font-semibold uppercase tracking-wider mb-1">
                    Managing Partner &amp; Director • Second Generation Leadership
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-foreground font-medium">
                    Mr. Nakode K. Subramani
                  </h3>
                  <p className="text-sm sm:text-base text-foreground/85 font-sans leading-relaxed mt-3">
                    In 2002, after completing his B.Com, <strong className="text-foreground font-semibold">Nakode K. Subramani</strong> joined the family enterprise. Under his stewardship, Selection Textiles broadened its traditional fabric trade into full-scale <strong className="text-foreground font-semibold">bespoke menswear tailoring</strong>, ceremonial occasionwear, and institutional <strong className="text-foreground font-semibold">corporate uniform supply</strong>—now outfitting executive teams, hospitality venues, and industrial workforces across Karnataka.
                  </p>
                  <p className="text-xs sm:text-sm font-sans text-muted leading-relaxed mt-2.5">
                    Spearheaded the modern expansion into custom bespoke tailoring ateliers, ceremonial occasionwear, and turnkey corporate uniform programs.
                  </p>
                </div>
              </div>

              {/* Archival Portrait Frame (Right) */}
              <div className="relative w-40 h-52 sm:w-48 sm:h-60 shrink-0 rounded-2xl overflow-hidden bg-gradient-to-b from-[#F2ECE1] via-[#E8E0D1] to-[#DDD4C2] border-2 border-[#D5C9B5] shadow-soft">
                <Image
                  src="/images/founders/successor_subramani_hq.jpg"
                  alt="Mr. Nakode K. Subramani - Managing Partner of Selection Textiles"
                  fill
                  quality={82}
                  sizes="(max-width: 639px) 175px, 210px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* ======================================================================= */}
          {/* BOTTOM: ACTION CTAS                                                    */}
          {/* ======================================================================= */}
          <div className="pt-4 flex flex-wrap items-center justify-center sm:justify-end gap-3 border-t border-border/80">
            <ButtonLink href="/about" variant="primary" size="md" className="gap-2 bg-forest hover:bg-forest/90 text-ivory shadow-soft">
                <span>Discover Our Story</span>
                <ArrowUpRight className="w-4 h-4" />
              </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="md">
                Visit Showroom
              </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

