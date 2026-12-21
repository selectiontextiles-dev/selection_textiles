import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container } from './container';
import { ArrowUpRight, Phone, Mail, MapPin, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#EBF2ED] text-foreground/80 relative overflow-hidden pt-16 pb-8 border-t border-border">
      {/* Main Footer Grid */}
      <Container size="wide" className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-border/80">
          {/* Col 1: Brand & Heritage */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <Link href="/" className="flex flex-col items-start gap-1">
              <Image
                src="/images/Logo/Logo.png"
                quality={96}
                sizes="(max-width: 640px) 148px, 180px"
                alt="Selection Textiles"
                width={2067}
                height={761}
                className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 hover:scale-[1.02]"
              />
              <span className="text-[10px] tracking-[0.25em] text-forest uppercase font-sans font-semibold mt-1">
                Bengaluru • Established 1979
              </span>
            </Link>

            <p className="text-xs text-muted max-w-sm leading-relaxed font-sans mt-1">
              A heritage textile showroom and made-to-measure tailoring institution established on B.V.K. Iyengar Road, Bengaluru in 1979. Serving bespoke tailoring, wholesale cloth, and corporate uniform clients for over four decades.
            </p>

            <div className="pt-2 text-xs font-sans flex flex-col gap-2.5">
              <div className="flex items-start gap-2.5 text-foreground/85">
                <MapPin className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  #16-17, &ldquo;D.Rangaiah Complex&rdquo;,<br />
                  B.V.K. Iyengar Road, Bengaluru – 560053,<br />
                  Karnataka, India
                </p>
              </div>
              <div className="flex items-center gap-2.5 text-foreground/85 flex-wrap">
                <Phone className="w-4 h-4 text-forest shrink-0" />
                <a href="tel:+918660451300" className="hover:text-forest transition-colors font-medium">
                  +91-86604 51300
                </a>
                <span className="text-foreground/30">/</span>
                <a href="tel:+9108041264992" className="hover:text-forest transition-colors font-medium">
                  080-41264992
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-foreground/85">
                <Mail className="w-4 h-4 text-forest shrink-0" />
                <a href="mailto:selection.textiles@gmail.com" className="hover:text-forest transition-colors font-medium">
                  selection.textiles@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-2.5 text-foreground/85 font-medium">
                <Clock className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                <div className="flex flex-col leading-relaxed">
                  <span>Mon – Sat: 10:30 AM – 9:00 PM</span>
                  <span>Sun: 10:30 AM – 8:00 PM</span>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-3 flex items-center gap-3">
              <a
                href="https://www.instagram.com/selectiontextiles?utm_source=qr&knvt=NXMwNGdtd211aHIw"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Selection Textiles on Instagram"
                className="w-9 h-9 rounded-full bg-surface border border-border/80 flex items-center justify-center text-foreground/80 hover:text-forest hover:border-forest/50 hover:scale-105 transition-all shadow-xs"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                className="w-9 h-9 rounded-full bg-surface border border-border/80 flex items-center justify-center text-foreground/80 hover:text-forest hover:border-forest/50 hover:scale-105 transition-all shadow-xs"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@selectiontextiles3278?si=WKREurPqYqaeESVC"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Selection Textiles on YouTube"
                className="w-9 h-9 rounded-full bg-surface border border-border/80 flex items-center justify-center text-foreground/80 hover:text-forest hover:border-forest/50 hover:scale-105 transition-all shadow-xs"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/subramani-nakode-4a19aa143?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Selection Textiles on LinkedIn"
                className="w-9 h-9 rounded-full bg-surface border border-border/80 flex items-center justify-center text-foreground/80 hover:text-forest hover:border-forest/50 hover:scale-105 transition-all shadow-xs"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Collections */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <span className="text-xs uppercase tracking-widest font-sans font-bold text-forest">
              10 Collections
            </span>
            <ul className="flex flex-col gap-2 text-xs font-sans text-foreground/75">
              <li>
                <Link href="/collections/suits-blazers" className="hover:text-forest transition-colors">
                  Suits & Blazers
                </Link>
              </li>
              <li>
                <Link href="/collections/sherwanis" className="hover:text-forest transition-colors">
                  Sherwanis & Achkans
                </Link>
              </li>
              <li>
                <Link href="/collections/shirts-trousers" className="hover:text-forest transition-colors">
                  Shirts & Trousers
                </Link>
              </li>
              <li>
                <Link href="/collections/modi-coats-jackets" className="hover:text-forest transition-colors">
                  Modi Coats & Jackets
                </Link>
              </li>
              <li>
                <Link href="/collections/waistcoats" className="hover:text-forest transition-colors">
                  Waistcoats
                </Link>
              </li>
              <li>
                <Link href="/collections/ethnics" className="hover:text-forest transition-colors">
                  Ethnics & Kurta Pyjama
                </Link>
              </li>
              <li>
                <Link href="/fabrics" className="hover:text-forest transition-colors">
                  Fabrics & Mill Archives
                </Link>
              </li>
              <li>
                <Link href="/corporate" className="hover:text-forest transition-colors">
                  Corporate Uniforms (11 Sectors)
                </Link>
              </li>
              <li>
                <Link href="/collections/polo-t-shirts" className="hover:text-forest transition-colors">
                  Polo T-Shirts
                </Link>
              </li>
              <li>
                <Link href="/collections/sports-wear" className="hover:text-forest transition-colors">
                  Sports Wear & Tracksuits
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation & Services */}
          <div className="lg:col-span-2 flex flex-col gap-3.5">
            <span className="text-xs uppercase tracking-widest font-sans font-bold text-forest">
              Navigation
            </span>
            <ul className="flex flex-col gap-2 text-xs font-sans text-foreground/75">
              <li>
                <Link href="/collections" className="hover:text-forest transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/tailoring" className="hover:text-forest transition-colors">
                  Tailoring & Fit
                </Link>
              </li>
              <li>
                <Link href="/corporate" className="hover:text-forest transition-colors">
                  Corporate Uniforms
                </Link>
              </li>
              <li>
                <Link href="/fabrics" className="hover:text-forest transition-colors">
                  Fabrics & Mills
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-forest transition-colors">
                  About Us (Est. 1979)
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-forest transition-colors">
                  Heritage & Founders
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-forest transition-colors">
                  Contact & Enquiries
                </Link>
              </li>
              <li>
                <Link href="/showroom" className="hover:text-forest transition-colors">
                  Digital Showroom
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Showroom & Consultation */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <span className="text-xs uppercase tracking-widest font-sans font-bold text-forest">
              Showroom Consultation
            </span>
            <p className="text-xs text-muted leading-relaxed font-sans">
              Visit our Bengaluru showroom on B.V.K. Iyengar Road to experience mill fabrics in person, receive custom measurements, or discuss fleet uniform programs.
            </p>

            <div className="flex flex-col gap-2.5 mt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-forest text-ivory text-xs font-semibold hover:bg-forest/90 shadow-soft transition-all group"
              >
                <span>Book Bespoke Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <Link
                href="/corporate"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-surface border border-border text-foreground text-xs font-semibold hover:bg-surface-muted transition-all group"
              >
                <span>Request Corporate Uniform Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <a
                href="https://maps.google.com/?q=Selection+Textiles+BVK+Iyengar+Road+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-forest hover:underline font-semibold font-sans w-fit mt-1"
              >
                <span>Get Google Maps Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-muted font-sans">
          <p className="text-center sm:text-left">
            © 1979 – {new Date().getFullYear()} Selection Textiles. Bengaluru, India. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/collections" className="hover:text-forest transition-colors">
              Collections
            </Link>
            <Link href="/tailoring" className="hover:text-forest transition-colors">
              Tailoring
            </Link>
            <Link href="/corporate" className="hover:text-forest transition-colors">
              Corporate
            </Link>
            <Link href="/fabrics" className="hover:text-forest transition-colors">
              Fabrics
            </Link>
            <Link href="/about" className="hover:text-forest transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-forest transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
