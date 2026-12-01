'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Search, Menu, MessageSquareQuote, ArrowUpRight } from 'lucide-react';
import { HERO_COLLECTIONS } from '@/lib/data/hero-collections';
import { Button } from '@/components/ui/button';
import { MobileNavigation, MAIN_NAV_ITEMS } from './mobile-navigation';
import { Modal } from '@/components/ui/modal';
import { cn } from '@/lib/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const results: { title: string; subtitle: string; href: string; category: string }[] = [];

    for (const col of HERO_COLLECTIONS) {
      const colMatch =
        col.title.toLowerCase().includes(q) ||
        col.subtitle.toLowerCase().includes(q) ||
        col.description.toLowerCase().includes(q) ||
        col.highlights.some((h) => h.toLowerCase().includes(q));

      if (colMatch) {
        results.push({
          title: col.title,
          subtitle: col.subtitle,
          href: `/collections#${col.sectionId}`,
          category: 'Collection',
        });
      }

      for (const item of col.gallery) {
        if (
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        ) {
          results.push({
            title: item.title,
            subtitle: `${col.title} • ${item.category}`,
            href: `/collections#${col.sectionId}`,
            category: 'Garment / Fabric',
          });
        }
      }
    }

    const pages = [
      { title: 'Bespoke Tailoring', subtitle: 'Made-to-measure suits, sherwanis & alterations', href: '/tailoring', category: 'Page' },
      { title: 'Global Fabrics', subtitle: 'Raymond, Scabal, Loro Piana, Linen Club & more', href: '/fabrics', category: 'Page' },
      { title: 'Corporate Studio', subtitle: 'Institutional & workplace uniform fleets', href: '/corporate', category: 'Page' },
      { title: 'Digital Showroom', subtitle: '360° virtual tour of B.V.K. Iyengar Road store', href: '/showroom', category: 'Page' },
      { title: 'Contact & Enquiries', subtitle: 'WhatsApp consultation & showroom directions', href: '/contact', category: 'Page' },
      { title: 'About Us & Heritage', subtitle: 'Serving Bengaluru since 1979', href: '/about', category: 'Page' },
    ];

    for (const p of pages) {
      if (p.title.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q)) {
        results.push(p);
      }
    }

    return results.slice(0, 8);
  }, [searchQuery]);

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
            ? 'h-16 sm:h-18 bg-surface/95 shadow-soft-sm'
            : 'h-24 sm:h-28 lg:h-32 bg-surface/90 shadow-2xs'
        )}
      >
        <div className="w-full max-w-[1536px] mx-auto h-full px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between gap-3 lg:gap-6">
          {/* Brand Logo - Enlarged for striking visibility at top, smoothly compact when scrolled */}
          <Link
            href="/"
            className="group flex items-center select-none focus-visible:outline-none shrink-0 py-1 transition-all duration-300"
            aria-label="Selection Textiles Home"
          >
            <Image
              src="/images/Logo/Logo.png"
              alt="Selection Textiles - Bengaluru Est. 1979"
              width={2067}
              height={761}
              priority
              className={cn(
                'w-auto object-contain transition-all duration-300 ease-in-out group-hover:scale-[1.02]',
                isScrolled
                  ? 'h-8 sm:h-9 lg:h-10'
                  : 'h-14 sm:h-18 lg:h-22 xl:h-24'
              )}
            />
          </Link>

          {/* Desktop Navigation Links (Visible on lg: 1024px+) */}
          {/* EXACT LIST: Fabrics | Fine Suits | Ethnics | Indo Westerns | Custom Tailoring | Corporate Uniforms | About Us | Contacts */}
          <nav
            className="hidden lg:flex items-center gap-2.5 xl:gap-4 2xl:gap-6"
            aria-label="Main Navigation"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative text-[11px] xl:text-[12px] 2xl:text-xs tracking-[0.08em] xl:tracking-[0.12em] uppercase font-sans py-1.5 transition-colors duration-200 select-none flex items-center gap-1 font-medium whitespace-nowrap',
                    isActive
                      ? 'text-forest font-semibold'
                      : 'text-foreground/80 hover:text-forest'
                  )}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] px-1.5 py-0.2 rounded-full font-medium -ml-0.5 bg-forest/10 text-forest">
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-forest shadow-2xs" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls: Search + Direct Enquiry Form Button */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Quick Search Button */}
            <button
              type="button"
              aria-label="Search catalog"
              onClick={() => setSearchModalOpen(true)}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all cursor-pointer active:scale-95 border border-border hover:border-foreground/30 bg-surface hover:bg-surface-muted text-foreground/80 hover:text-foreground shadow-2xs"
            >
              <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            {/* Direct Header Enquiry Link */}
            <Link
              id="header-enquiry-btn"
              href="/contact"
              className={cn(
                'gap-1.5 uppercase font-sans font-semibold rounded-full transition-all shadow-xs active:scale-95 bg-forest hover:bg-forest/90 text-ivory cursor-pointer flex items-center',
                isScrolled
                  ? 'text-[11px] tracking-[0.10em] px-3.5 py-1.5 h-8 sm:h-9'
                  : 'text-xs tracking-[0.12em] px-4 sm:px-5 py-2 h-9 sm:h-10'
              )}
            >
              <MessageSquareQuote className="w-3.5 h-3.5 stroke-[2.2]" />
              <span>Enquiry</span>
            </Link>

            {/* Mobile Menu Trigger (Visible on screens < lg) */}
            <button
              type="button"
              aria-label="Open mobile menu"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all cursor-pointer active:scale-95 ml-0.5 border border-border hover:border-foreground/30 bg-surface hover:bg-surface-muted text-foreground shadow-2xs"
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
        onOpenSearch={() => setSearchModalOpen(true)}
      />

      {/* Search Modal */}
      <Modal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        title="Search Selection Textiles"
        description="Find bespoke silhouettes, rare mill fabrics, and tailoring appointments."
      >
        <div className="flex flex-col gap-4 mt-2">
          <div className="relative">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchResults.length > 0) {
                  setSearchModalOpen(false);
                  window.location.href = searchResults[0].href;
                }
              }}
              placeholder="e.g. Sherwani, Bandhgala, Raymond, Linen, Corporate..."
              className="w-full h-12 pl-10 pr-4 text-sm bg-surface-muted border border-border rounded-xl text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>

          {searchQuery.trim() ? (
            <div className="flex flex-col gap-1.5 max-h-64 overflow-y-auto pr-1" data-lenis-prevent>
              {searchResults.length > 0 ? (
                searchResults.map((res, idx) => (
                  <Link
                    key={`${res.href}-${idx}`}
                    href={res.href}
                    onClick={() => setSearchModalOpen(false)}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-surface-muted/60 hover:bg-surface-muted border border-transparent hover:border-border transition-colors group"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-foreground truncate group-hover:text-forest transition-colors">
                        {res.title}
                      </div>
                      <div className="text-xs text-muted truncate">{res.subtitle}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-surface border border-border text-muted">
                        {res.category}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-forest transition-colors" />
                    </div>
                  </Link>
                ))
              ) : (
                <div className="py-6 text-center text-sm text-muted">
                  No matching collections or fabrics found for &ldquo;{searchQuery}&rdquo;.
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-[11px] text-muted self-center mr-1">Popular:</span>
              {['Sherwanis', 'Bandhgalas', 'Raymond', 'Linen', 'Modi Coats', 'Corporate'].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchQuery(term)}
                  className="text-xs px-2.5 py-1 rounded-md bg-surface-muted hover:bg-border text-foreground transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
            <span className="text-xs text-muted">
              {searchQuery.trim() ? `${searchResults.length} result${searchResults.length === 1 ? '' : 's'}` : 'Type to search collections, fabrics & pages'}
            </span>
            <Link
              href="/collections"
              onClick={() => setSearchModalOpen(false)}
              className="text-xs font-medium text-forest hover:underline flex items-center gap-1"
            >
              Browse All Collections
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </Modal>
    </>
  );
}
