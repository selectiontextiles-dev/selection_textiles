'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Drawer } from '@/components/ui/drawer';
import { Button, ButtonLink } from '@/components/ui/button';
import { SITE } from '@/lib/site';
import { cn } from '@/lib/utils';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: 'Fabrics', href: '/fabrics' },
  { label: 'Fine Suits', href: '/collections/suits-blazers' },
  { label: 'Ethnics', href: '/collections/ethnics' },
  { label: 'Custom Tailoring', href: '/tailoring' },
  { label: 'Corporate Uniforms', href: '/corporate' },
  { label: 'About Us', href: '/about' },
  { label: 'Contacts', href: '/contact' },
];

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({
  isOpen,
  onClose,
}: MobileNavigationProps) {
  const pathname = usePathname();

  return (
    <Drawer isOpen={isOpen} onClose={onClose} side="right">
      <div className="flex flex-col justify-between h-full gap-6">
        {/* Top brand & search */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col items-start">
            <Link href="/" onClick={onClose} className="inline-block py-1">
              <Image
                src="/images/Logo/Logo.png"
                quality={85}
                sizes="(max-width: 640px) 148px, 180px"
                alt="Selection Textiles"
                width={2067}
                height={761}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <span className="text-[11px] uppercase tracking-widest text-muted font-sans mt-0.5">
              Bengaluru • Established 1979
            </span>
          </div>

          {/* Links list */}
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1 pt-1">
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-sans transition-colors',
                    isActive
                      ? 'bg-surface-muted text-forest font-semibold'
                      : 'text-foreground hover:bg-surface-muted/50'
                  )}
                >
                  <span className="font-sans text-base font-medium">{item.label}</span>
                  {item.badge ? (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-forest/15 text-forest border border-forest/30 font-sans">
                      {item.badge}
                    </span>
                  ) : (
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted opacity-60" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="pt-4 border-t border-border flex flex-col gap-3">
          <ButtonLink href="/contact" onClick={onClose} variant="outline" className="w-full py-2.5 text-xs uppercase tracking-wider font-semibold">
              Showroom Location &amp; Hours
            </ButtonLink>

          <div className="text-[11px] text-muted text-center leading-relaxed flex flex-col items-center gap-1">
            <span className="flex items-center gap-1 font-medium text-foreground">
              <MapPin className="w-3 h-3 text-forest" />
              B.V.K. Iyengar Road, Bengaluru
            </span>
            <p>#16-17, &ldquo;D.Rangaiah Complex&rdquo; – 560053</p>
            <p className="mt-0.5 flex flex-wrap items-center justify-center gap-x-2 text-sm">
              <Phone aria-hidden className="h-3.5 w-3.5 text-forest" />
              <a href={SITE.mobile.href} className="inline-flex min-h-11 items-center text-foreground hover:text-forest">
                {SITE.mobile.display}
              </a>
              <span aria-hidden>/</span>
              <a href={SITE.landline.href} className="inline-flex min-h-11 items-center text-foreground hover:text-forest">
                {SITE.landline.display}
              </a>
            </p>
          </div>

          {/* Social Media Links in Mobile Drawer */}
          <div className="flex items-center justify-center gap-3 pt-1">
            <a
              href="https://www.instagram.com/selectiontextiles?utm_source=qr&knvt=NXMwNGdtd211aHIw"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Selection Textiles on Instagram"
              className="w-11 h-11 rounded-full bg-surface-muted border border-border flex items-center justify-center text-foreground/80 hover:text-forest hover:border-forest/50 transition-colors"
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
              className="w-11 h-11 rounded-full bg-surface-muted border border-border flex items-center justify-center text-foreground/80 hover:text-forest hover:border-forest/50 transition-colors"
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
              className="w-11 h-11 rounded-full bg-surface-muted border border-border flex items-center justify-center text-foreground/80 hover:text-forest hover:border-forest/50 transition-colors"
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
              className="w-11 h-11 rounded-full bg-surface-muted border border-border flex items-center justify-center text-foreground/80 hover:text-forest hover:border-forest/50 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </Drawer>
  );
}
