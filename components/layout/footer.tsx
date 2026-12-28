import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from './container';
import {
  ArrowUpRight,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  Clock,
} from 'lucide-react';
import { SITE } from '@/lib/site';

const collections = [
  ['/collections/suits-blazers', 'Suits & Blazers'],
  ['/collections/sherwanis', 'Sherwanis & Achkans'],
  ['/collections/shirts-trousers', 'Shirts & Trousers'],
  ['/collections/modi-coats-jackets', 'Modi Jackets'],
  ['/collections/waistcoats', 'Waistcoats'],
  ['/collections/ethnics', 'Kurtas & Ethnic Wear'],
  ['/fabrics', 'Fabrics'],
  ['/corporate', 'Corporate Uniforms'],
  ['/collections/polo-t-shirts', 'Polo T-Shirts'],
  ['/collections/sports-wear', 'Sportswear'],
] as const;

const showroom = [
  ['/about', 'About Us'],
  ['/collections', 'All Collections'],
  ['/tailoring', 'Custom Tailoring'],
  ['/showroom', 'Digital Showroom'],
  ['/contact', 'Contact & Enquiries'],
] as const;

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: readonly (readonly [string, string])[];
}) {
  const list = (
    <ul className="grid grid-cols-2 gap-x-3 pb-3 text-[13px] md:grid-cols-1 md:gap-2.5 md:pb-0">
      {links.map(([href, label]) => (
        <li key={href}>
          <Link
            href={href}
            className="inline-flex min-h-11 items-center hover:text-forest md:min-h-0"
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <nav aria-label={title}>
      <details className="group border-t border-forest/15 md:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-semibold text-forest [&::-webkit-details-marker]:hidden">
          {title}
          <ChevronDown
            aria-hidden="true"
            className="size-4 group-open:rotate-180 motion-safe:transition-transform"
          />
        </summary>
        {list}
      </details>
      <div className="hidden md:block">
        <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-forest">
          {title}
        </h2>
        {list}
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-[#EBF2ED] pt-6 text-foreground/85 md:pt-10">
      <Container>
        <div className="md:grid md:grid-cols-[1.8fr_1fr_1fr] md:gap-6 md:pb-8 lg:grid-cols-[2fr_1fr_1fr] lg:gap-16">
          <div className="mb-5 md:mb-0 md:max-w-sm">
            <div className="mb-4 flex items-center justify-between gap-2">
              <Link href="/" aria-label="Selection Textiles home">
                <Image
                  src="/images/Logo/Logo.png"
                  quality={85}
                  sizes="(max-width: 767px) 108px, 130px"
                  alt="Selection Textiles"
                  width={2067}
                  height={761}
                  className="w-[108px] object-contain md:w-[130px]"
                />
              </Link>
              <div className="flex items-center gap-0.5 sm:gap-1">
                <a
                  href="https://www.instagram.com/selectiontextiles?utm_source=qr&knvt=NXMwNGdtd211aHIw"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Selection Textiles on Instagram"
                  className="flex size-10 items-center justify-center text-forest transition-colors hover:bg-forest/10"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/share/1E52DqL5Rw/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Selection Textiles on Facebook"
                  className="flex size-10 items-center justify-center text-forest transition-colors hover:bg-forest/10"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="https://youtube.com/@selectiontextiles3278?si=WKREurPqYqaeESVC"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Selection Textiles on YouTube"
                  className="flex size-10 items-center justify-center text-forest transition-colors hover:bg-forest/10"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/subramani-nakode-4a19aa143?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Selection Textiles on LinkedIn"
                  className="flex size-10 items-center justify-center text-forest transition-colors hover:bg-forest/10"
                >
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            <address className="text-[13px] not-italic leading-relaxed md:space-y-2.5">
              <a
                href="https://maps.google.com/?q=Selection+Textiles+BVK+Iyengar+Road+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions to Selection Textiles, 16–17 D. Rangaiah Complex, B.V.K. Iyengar Road, Bengaluru 560053, Karnataka, India"
                className="flex w-fit gap-2.5 text-forest"
              >
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                <span>
                  16–17, D. Rangaiah Complex
                  <br />
                  B.V.K. Iyengar Road, Bengaluru 560053
                </span>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </a>
              <div className="flex flex-wrap items-center gap-x-2.5">
                <Phone
                  aria-hidden="true"
                  className="size-4 shrink-0 text-forest"
                />
                <a href={SITE.mobile.href}>{SITE.mobile.display}</a>
                <span
                  aria-hidden="true"
                  className="h-3 border-l border-forest/30"
                />
                <a href={SITE.landline.href}>{SITE.landline.display}</a>
              </div>
              <a
                href="mailto:selection.textiles@gmail.com"
                className="flex items-center gap-2.5"
              >
                <Mail
                  aria-hidden="true"
                  className="size-4 shrink-0 text-forest"
                />
                selection.textiles@gmail.com
              </a>
            </address>
            <div className="mt-2 flex items-start gap-2.5 text-[13px] leading-relaxed md:mt-2.5">
              <Clock
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-forest"
              />
              <div className="grid grid-cols-[auto_auto] gap-x-5">
                <span>Mon – Sat</span>
                <span>10:30 am – 9 pm</span>
                <span>Sunday</span>
                <span>10:30 am – 8 pm</span>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link
                href="/contact"
                className="flex min-h-11 items-center justify-center gap-2 bg-forest px-2 text-white hover:bg-forest-dark"
              >
                Book a fitting{' '}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/corporate#quote"
                className="flex min-h-11 items-center justify-center gap-2 border border-forest/40 px-2 text-forest hover:bg-surface"
              >
                Uniform quote{' '}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
          <FooterLinks title="Collections" links={collections} />
          <FooterLinks title="Showroom & services" links={showroom} />
        </div>
        <p className="border-t border-forest/15 py-4 text-center text-xs text-muted md:text-left">
          © {new Date().getFullYear()} Selection Textiles, Bengaluru
        </p>
      </Container>
    </footer>
  );
}
