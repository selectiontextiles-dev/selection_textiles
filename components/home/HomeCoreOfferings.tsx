'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/layout/container';
import { ArrowUpRight } from 'lucide-react';

interface OfferingPillar {
  id: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  href: string;
  actionText: string;
}

const PILLARS: OfferingPillar[] = [
  {
    id: 'fabrics',
    category: 'Pure Mill Yardage',
    title: 'Fabrics For The Discerning',
    tagline: 'Pure Worsteds, Irish Linens & Giza Cottons',
    description:
      'Running cloth bolts sourced directly from Raymond, Linen Club, Siyaram’s, Mafatlal, and Italian worsted mills. Tactile inspection and certified purity for custom suits and shirts.',
    image: '/images/collections/fabrics.png',
    href: '/fabrics',
    actionText: 'Explore Fabrics',
  },
  {
    id: 'tailoring',
    category: 'Master Sartorial Craft',
    title: 'Bespoke Suits & Tailoring',
    tagline: 'Hand-Drafted & Made to Fit',
    description:
      'Full-canvas two-piece and three-piece suits, formal blazers, safari suits, bandhgalas, and trousers. Hand-drafted individual paper patterns with master basted fittings.',
    image: '/images/collections/suits-blazers.png',
    href: '/tailoring',
    actionText: 'Bespoke Atelier',
  },
  {
    id: 'weddings',
    category: 'Celebratory Regalia',
    title: 'Wedding & Ceremonial Wear',
    tagline: 'Sherwanis, Tuxedos & Indo-Westerns',
    description:
      'Royal wedding sherwanis, Jodhpuri bandhgalas, Modi coats, and festive kurta-bandi sets tailored for grooms and celebrations across Karnataka.',
    image: '/images/collections/sherwanis.png',
    href: '/collections/ceremonial-ethnic',
    actionText: 'Wedding Collections',
  },
  {
    id: 'corporate',
    category: 'Institutional Fleets',
    title: 'Corporate & Workplace Uniforms',
    tagline: '11 Outfitted Industry Sectors',
    description:
      'Precision bulk corporate identity apparel for aviation, healthcare, hospitality, industrial manufacturing, and corporate offices with high-durability fabrics.',
    image: '/images/corporate/corporate-suits-blazers.png',
    href: '/corporate',
    actionText: 'Corporate Division',
  },
];

export function HomeCoreOfferings() {
  return (
    <section
      id="core-offerings"
      aria-label="Core Menswear Offerings and Services"
      className="relative py-20 sm:py-28 bg-background border-b border-border/80 text-foreground overflow-hidden"
    >
      <Container size="wide">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground font-normal tracking-tight text-balance leading-tight">
            Widest Range of Menswear for Every Occasion
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-muted font-sans leading-relaxed text-balance max-w-2xl font-light">
            From running bolts of India’s and Europe’s finest mill yardage to master-cut wedding sherwanis and large-scale corporate fleet outfitting.
          </p>
        </div>

        {/* 4-Pillar Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {PILLARS.map((pillar) => (
            <Link
              key={pillar.id}
              href={pillar.href}
              className="group flex flex-col rounded-3xl bg-surface border border-border/80 overflow-hidden shadow-soft hover:shadow-soft-xl hover:border-forest/40 transition-all duration-300"
            >
              {/* Clean Image Area — Zero text overlay on image */}
              <div className="relative w-full aspect-[4/5] bg-surface-muted overflow-hidden">
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  quality={92}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1536px) 25vw, 384px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
              </div>

              {/* Clean Typography & Context Below Image */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1 gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-sans font-semibold text-forest dark:text-brass block mb-1">
                    {pillar.category}
                  </span>

                  <h3 className="font-serif text-xl sm:text-2xl text-foreground font-medium group-hover:text-forest dark:group-hover:text-brass transition-colors leading-snug">
                    {pillar.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-muted font-sans leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>

                {/* Bottom Action Footer with Clean Arrow */}
                <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs font-sans">
                  <span className="font-medium text-forest dark:text-brass group-hover:underline underline-offset-4">
                    {pillar.actionText}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-forest/10 dark:bg-brass/10 text-forest dark:text-brass flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
