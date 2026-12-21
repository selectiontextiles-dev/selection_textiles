import { AtelierHero } from '@/components/home/atelier/Hero';
import { looks } from '@/components/home/atelier/looks';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Section } from '@/components/layout/section';
import { Button } from '@/components/ui/button';
import { HeritageFoundersSection } from '@/components/home/HeritageFoundersSection';
import { FabricBrandsSection } from '@/components/home/FabricBrandsSection';
import { HomeCoreOfferings } from '@/components/home/HomeCoreOfferings';
import { TailoringLookbook } from '@/components/home/TailoringLookbook';
import { HomePatronReviews } from '@/components/home/HomePatronReviews';
import { TrustedClientsSection } from '@/components/home/TrustedClientsSection';
import { ArrowUpRight, MapPin, Phone, Mail, Clock } from 'lucide-react';

export const metadata = {
  title: 'Selection Textiles | Bengaluru Est. 1979 • Men\'s Clothing, Tailoring & Corporate Uniforms',
  description:
    'Established in 1979 on B.V.K. Iyengar Road, Bengaluru. Selection Textiles specializes in fine fabrics, bespoke menswear tailoring, wedding occasionwear, and institutional corporate uniforms across 11 sectors.',
};

export default function HomePage() {
  return (
    <div className="flex flex-col text-foreground">
      {/* ========================================================================= */}
      {/* 1. INTERACTIVE LOOKBOOK AND SHOWROOM MILESTONES             */}
      {/* ========================================================================= */}
      <AtelierHero looks={looks} />
      <dl
        aria-label="Selection Textiles milestones"
        className="grid grid-cols-2 border-y border-[#dfd8c8] bg-[#fffdf7] py-6 text-center text-forest sm:py-9"
      >
        <div className="flex flex-col-reverse gap-1 border-r border-[#d6c9ac]">
          <dt className="text-xs sm:text-sm">Years in Bengaluru</dt>
          <dd className="font-serif text-3xl tracking-tight sm:text-5xl">
            {new Date().getFullYear() - 1979}
          </dd>
        </div>
        <div className="flex flex-col-reverse gap-1">
          <dt className="text-xs sm:text-sm">Customers served</dt>
          <dd className="font-serif text-3xl tracking-tight sm:text-5xl">1,00,000+</dd>
        </div>
      </dl>

      {/* ========================================================================= */}
      {/* 2. ABOUT SELECTION TEXTILES & FOUNDER HERITAGE                            */}
      {/* Nakode S. Krishnan (Founder, 1979) & Nakode K. Subramani (Joined 2002)    */}
      {/* ========================================================================= */}
      <HeritageFoundersSection />

      {/* ========================================================================= */}
      {/* 3. DOCUMENTED FABRIC MILL BRAND ASSOCIATIONS (FABRICS)                    */}
      {/* Raymond, Siyaram's, Linen Club, Mafatlal, Uathayam, Italian Mills  */}
      {/* ========================================================================= */}
      <FabricBrandsSection />

      {/* ========================================================================= */}
      {/* 4. WIDEST RANGE OF MENSWEAR FOR EVERY OCCASION (CORE 4-PILLAR OFFERINGS)  */}
      {/* Positioned right after fabrics for natural sartorial narrative flow       */}
      {/* ========================================================================= */}
      <HomeCoreOfferings />

      {/* ========================================================================= */}
      {/* 5. CUSTOM TAILORING LOOKBOOK                                             */}
      {/* ========================================================================= */}
      <TailoringLookbook />

      {/* ========================================================================= */}
      {/* 7. WHAT OUR PATRONS HAVE TO SAY (TESTIMONIALS & REVIEWS)                 */}
      {/* ========================================================================= */}
      <HomePatronReviews />

      {/* ========================================================================= */}
      {/* 7B. BRANDS WE DEAL IN & CLIENTS WHO TRUST US                              */}
      {/* ========================================================================= */}
      <TrustedClientsSection />

      {/* ========================================================================= */}
      {/* 8. SHOWROOM & CLOSING CONTACT DESTINATION                                 */}
      {/* B.V.K. Iyengar Road destination, verified contacts & consultation booking */}
      {/* ========================================================================= */}
      <Section
        variant="default"
        title="Visit Our B.V.K. Iyengar Road Showroom"
        description="Experience running cloth bolts with your own hands, discuss custom made-to-measure tailoring with master cutters, or schedule a corporate uniform consultation."
      >
        <div className="p-8 sm:p-12 lg:p-16 rounded-[2.5rem] border border-border bg-surface shadow-soft-lg grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h3 className="font-serif text-3xl sm:text-4xl text-foreground font-normal leading-tight">
              Selection Textiles Bengaluru
            </h3>

            <div className="space-y-3 pt-2 text-sm text-foreground/80 font-sans">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-forest shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  #16-17, &ldquo;D.Rangaiah Complex&rdquo;,<br />
                  B.V.K. Iyengar Road, Bengaluru – 560053,<br />
                  Karnataka, India
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 pt-1">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-forest shrink-0" />
                  <a href="tel:+918660451300" className="hover:underline">
                    +91-86604 51300
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-forest shrink-0" />
                  <a href="tel:+9108041264992" className="hover:underline">
                    080-41264992
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-forest shrink-0" />
                <a href="mailto:selection.textiles@gmail.com" className="hover:underline">
                  selection.textiles@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-3 pt-1">
                <Clock className="w-5 h-5 text-forest shrink-0 mt-0.5" />
                <div className="flex flex-col leading-relaxed">
                  <span>Mon – Sat: 10:30 AM – 9:00 PM</span>
                  <span>Sun: 10:30 AM – 8:00 PM</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4">
              <Link href="/contact">
                <Button
                  variant="primary"
                  size="md"
                  className="gap-2 bg-forest hover:bg-forest/90 text-ivory shadow-soft"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </Link>
              <a
                href="https://maps.google.com/?q=Selection+Textiles+BVK+Iyengar+Road+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="md">
                  Get Directions
                </Button>
              </a>
              <a href="tel:+918660451300">
                <Button variant="ghost" size="md">
                  Call Showroom
                </Button>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/3] sm:aspect-[1/1] rounded-3xl overflow-hidden shadow-soft border border-border bg-surface-muted">
              <Image
                src="/images/pages/showroom-hero.webp"
                alt="Fabric shelves and a tailoring table in a menswear showroom"
                fill
                quality={92}
                sizes="(max-width: 1023px) 100vw, (max-width: 1536px) 52vw, 800px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
