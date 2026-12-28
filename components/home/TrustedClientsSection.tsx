'use client';

import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/layout/container';
import { Building2, Award } from 'lucide-react';

const BRANDS_DEALT = [
  { name: 'Raymond', sub: 'Fine Suitings', logo: '/images/brands/img_07.jpeg' },
  { name: "Siyaram's", sub: 'Unicode Uniforms', logo: '/images/brands/siyarams-unicode.png' },
  { name: 'S. Kumars', sub: 'The Fabric of India', logo: '/images/brands/s-kumars-clean.png' },
  { name: 'Mafatlal', sub: 'Since 1905', logo: '/images/brands/mafatlal-clean.png' },
  { name: 'Darshan Valji', sub: 'Suitings & Shirtings', logo: '/images/brands/img_11.png' },
  { name: 'Selection Indigo', sub: 'House Label', logo: '/images/brands/img_12.png' },
  { name: 'GRADO', sub: 'From the House of OCM', logo: '/images/brands/img_13.png' },
  { name: 'Arvind', sub: 'Fashioning Possibilities', logo: '/images/brands/img_14.png' },
  { name: 'Pee Gee Fabrics', sub: 'Pehno Garv Se', logo: '/images/brands/img_18.png' },
  { name: 'BSL Suitings', sub: 'Premium Worsteds', logo: '/images/brands/img_15.jpeg' },
  { name: 'Aditya Birla Grasim', sub: 'Bespoke Textiles', logo: '/images/brands/img_16.jpeg' },
  { name: 'Söktaş', sub: 'European Shirting', logo: '/images/brands/img_17.jpeg' },
  { name: 'Scott International', sub: 'Apparel & Tees', logo: '/images/brands/scott-international.png' },
  { name: 'AMG Sport', sub: 'Activewear', logo: '/images/brands/img_20.jpeg' },
  { name: 'Six Degrees', sub: 'Contemporary Wear', logo: '/images/brands/img_21.png' },
  { name: 'Uathayam', sub: 'Premium Cotton & Dhotis', logo: '/images/brands/img_22.png' },
];

const TRUSTED_CLIENTS = [
  { name: 'Gopalan Enterprises', sector: 'Real Estate & Hospitality', logo: '/images/clients-clean/gopalan-enterprises.png' },
  { name: 'Hosmat Hospital', sector: 'Healthcare', logo: '/images/clients-clean/hosmat-hospital.png' },
  { name: 'Infosys', sector: 'IT & Enterprise', logo: '/images/clients-clean/infosys.png' },
  { name: 'Grand Mercure', sector: '5-Star Hospitality', logo: '/images/clients-clean/grand-mercure.png' },
  { name: 'The Fern Hotels & Resorts', sector: 'Hospitality', logo: '/images/clients-clean/the-fern.png' },
  { name: 'Surya Nissan', sector: 'Automotive', logo: '/images/clients-clean/surya-nissan.png' },
  { name: 'Pavan Hyundai', sector: 'Automotive', logo: '/images/clients-clean/pavan-hyundai.png' },
  { name: 'Volkswagen Whitefield', sector: 'Apple Auto Pvt. Ltd.', logo: '/images/clients-clean/volkswagen-whitefield.png' },
  { name: 'Gopalan Aerospace', sector: 'Aerospace', logo: '/images/clients-clean/gopalan-aerospace.png' },
  { name: 'Gopalan Cinemas', sector: 'Entertainment', logo: '/images/clients-clean/gopalan-cinemas.png' },
  { name: 'Al Balad Construction', sector: 'Muscat, Oman (Exports)', logo: '/images/clients-clean/al-balad.png' },
  { name: 'RR Power Technologies', sector: 'Power & Engineering', logo: '/images/clients-clean/rr-power.png' },
  { name: 'Donata', sector: 'Corporate', logo: '/images/clients-clean/donata.png' },
  { name: 'Greatrek', sector: 'Outdoor & Gear', logo: '/images/clients-clean/greatrek.png' },
  { name: 'BuildX', sector: 'Construction', logo: '/images/clients-clean/buildx.png' },
  { name: 'back2basics', sector: 'Organic & Retail', logo: '/images/clients-clean/back2basics.png' },
  { name: 'Marvel', sector: 'Elevators & Engineering', logo: '/images/clients-clean/marvel.png' },
  { name: 'StrArcon', sector: 'Design Consultants LLP', logo: '/images/clients-clean/strarcon.png' },
  { name: 'Ashu Aluminium', sector: 'Ashutosh Glass House', logo: '/images/clients-clean/ashu-aluminium.png' },
  { name: 'Tech Sync Solutions', sector: 'Technology', logo: '/images/clients-clean/tech-sync.png' },
  { name: 'Sainik Packers & Movers', sector: 'Logistics', logo: '/images/clients-clean/sainik.png' },
  { name: 'Star Comfort Industries', sector: 'Manufacturing', logo: '/images/clients-clean/star-comfort.png' },
  { name: 'Ferns Meadows', sector: 'Resorts & Estates', logo: '/images/clients-clean/ferns-meadows.png' },
  { name: 'All Round Security Services', sector: 'Security', logo: '/images/clients-clean/all-round-security.png' },
  { name: 'Clarion Security', sector: 'Integrated Services', logo: '/images/clients-clean/clarion.png' },
  { name: 'Kaadgal Resort', sector: 'Hospitality', logo: '/images/clients-clean/kaadgal.png' },
  { name: 'Gokarna Adventure', sector: 'Tourism & Hospitality', logo: '/images/clients-clean/gokarna-adventure.png' },
  { name: 'Vishranthi', sector: 'Hospitality', logo: '/images/clients-clean/vishranthi.png' },
  { name: 'JMJ Benren', sector: 'Comfort Seating', logo: '/images/clients-clean/jmj-benren.png' },
];

export function TrustedClientsSection() {
  return (
    <section className="py-16 sm:py-24 bg-surface-muted/40 border-y border-border/70">
      <Container size="wide">
        {/* Brands That We Deal In */}
        <div className="mb-16">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-forest mb-2">
              <Award className="w-3.5 h-3.5" />
              Authorized Mill &amp; Apparel Partners
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground font-normal tracking-tight">
              Brands That We Deal In
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-muted font-sans">
              Direct mill partnerships and leading uniform, suiting, shirting, and activewear brands.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4">
            {BRANDS_DEALT.map((brand) => (
              <div
                key={brand.name}
                className="rounded-xl border border-border/80 bg-white px-4 py-4 flex flex-col items-center justify-center text-center shadow-xs hover:border-forest/40 hover:shadow-soft transition-all"
              >
                <div className="relative w-full h-16 sm:h-20 mb-2 flex items-center justify-center">
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    fill
                    quality={85}
                    sizes="(max-width: 639px) 40vw, 240px"
                    className="object-contain"
                  />
                </div>
                <span className="text-[11px] font-sans font-semibold text-neutral-800 tracking-tight">
                  {brand.name}
                </span>
                <span className="text-[11px] font-sans text-neutral-500 uppercase tracking-wider mt-0.5">
                  {brand.sub}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Clients Who Trust Us */}
        <div>
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-forest mb-2">
              <Building2 className="w-3.5 h-3.5" />
              Enterprise &amp; Institutional Portfolio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground font-normal tracking-tight">
              Clients Who Trust Us
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-muted font-sans">
              Trusted by leading hospitality groups, automotive dealerships, hospitals, IT campuses, and international export clients.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {TRUSTED_CLIENTS.map((client) => (
              <div
                key={client.name}
                className="rounded-xl border border-border/70 bg-white px-3.5 py-3.5 flex flex-col items-center justify-center text-center hover:border-accent/50 transition-colors"
              >
                <div className="relative w-full h-14 sm:h-16 mb-2 flex items-center justify-center">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    quality={85}
                    sizes="(max-width: 639px) 40vw, 240px"
                    className="object-contain"
                  />
                </div>
                <span className="font-sans text-xs font-semibold text-neutral-800 leading-snug">
                  {client.name}
                </span>
                <span className="text-[11px] font-sans text-neutral-500 mt-0.5">
                  {client.sector}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
