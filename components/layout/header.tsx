'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, MessageSquareQuote } from 'lucide-react';
import { MobileNavigation, MAIN_NAV_ITEMS } from './mobile-navigation';
import { cn } from '@/lib/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 25);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out backdrop-blur-xl border-b border-border/70 flex items-center',
          isScrolled
            ? 'h-16 bg-surface/95 shadow-soft-sm'
            : 'h-20 sm:h-24 bg-surface/95 shadow-2xs'
        )}
      >
        <div className="w-full max-w-[1536px] mx-auto h-full px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between gap-1 sm:gap-3">
          {/* Brand Logo - Enlarged for striking visibility at top, smoothly compact when scrolled */}
          <Link
            href="/"
            className="group flex items-center select-none focus-visible:outline-none shrink-0 py-1 transition-all duration-300"
            aria-label="Selection Textiles Home"
          >
            <Image
              src="/images/Logo/Logo.png"
              quality={85}
              sizes="(max-width: 640px) 148px, 180px"
              alt="Selection Textiles - Bengaluru Est. 1979"
              width={2067}
              height={761}
              priority
              className={cn(
                'w-auto object-contain transition-all duration-300 ease-in-out group-hover:scale-[1.02]',
                isScrolled
                  ? 'h-8 sm:h-9 lg:h-10'
                  : 'h-10 sm:h-14'
              )}
            />
          </Link>

          {/* Desktop Navigation Links (Visible on 1200px+) */}
          {/* EXACT LIST: Fabrics | Fine Suits | Ethnics | Indo Westerns | Custom Tailoring | Corporate Uniforms | About Us | Contacts */}
          <nav
            className="hidden min-[1200px]:flex items-center gap-3 2xl:gap-6"
            aria-label="Main Navigation"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href} aria-current={isActive ? "page" : undefined}
                  href={item.href}
                  className={cn(
                    'relative text-[11px] xl:text-[12px] 2xl:text-xs tracking-[0.08em] 2xl:tracking-[0.12em] uppercase font-sans py-1.5 transition-colors duration-200 select-none flex items-center gap-1 font-medium whitespace-nowrap',
                    isActive
                      ? 'text-forest font-semibold'
                      : 'text-foreground/80 hover:text-forest'
                  )}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] px-1.5 py-0.2 rounded-none font-medium -ml-0.5 bg-forest/10 text-forest">
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-none bg-forest shadow-2xs" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls: Direct Enquiry Form Button */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Direct Header Enquiry Link */}
            <Link
              id="header-enquiry-btn"
              href="/contact"
              className={cn(
                'min-h-11 gap-1.5 uppercase font-sans font-semibold rounded-none transition-all shadow-xs active:scale-95 bg-forest hover:bg-forest/90 text-ivory cursor-pointer flex items-center',
                isScrolled
                  ? 'text-[11px] tracking-[0.10em] px-3.5 py-1.5 h-8 sm:h-9'
                  : 'text-xs tracking-[0.12em] px-3 sm:px-5 py-2 h-9 sm:h-10'
              )}
            >
              <MessageSquareQuote className="w-3.5 h-3.5 stroke-[2.2]" />
              <span>Enquiry</span>
            </Link>

            {/* Mobile Menu Trigger (Visible on screens below 1200px) */}
            <button
              type="button"
              aria-label="Open menu" aria-haspopup="dialog" aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
              className="min-[1200px]:hidden w-11 h-11 rounded-none flex items-center justify-center transition-all cursor-pointer active:scale-95 ml-0.5 border border-border hover:border-foreground/30 bg-surface hover:bg-surface-muted text-foreground shadow-2xs"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
