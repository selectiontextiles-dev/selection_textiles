'use client';

import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { IconButton } from './icon-button';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  /** Names the dialog for screen readers when there is no visible title. */
  label?: string;
  side?: 'left' | 'right' | 'bottom';
  children: React.ReactNode;
}

export function Drawer({
  isOpen,
  onClose,
  title,
  label = 'Menu',
  side = 'right',
  children,
}: DrawerProps) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);

  useEffect(() => {
    close.current = onClose;
  }, [onClose]);

  // While open: lock the page behind, keep keyboard focus inside, and give focus back on close.
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    panel.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close.current();
        return;
      }
      if (e.key !== 'Tab' || !panel.current) return;
      const items = panel.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea'
      );
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panel.current)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', handleKeyDown);
      opener?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sideStyles = {
    right: 'inset-y-0 right-0 max-w-md w-full border-l border-border animate-in slide-in-from-right duration-300',
    left: 'inset-y-0 left-0 max-w-md w-full border-r border-border animate-in slide-in-from-left duration-300',
    bottom: 'inset-x-0 bottom-0 max-h-[85vh] w-full border-t border-border rounded-t-3xl animate-in slide-in-from-bottom duration-300',
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-label={title ?? label}>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer content */}
      <div
        ref={panel}
        tabIndex={-1}
        data-lenis-prevent
        className={cn(
          'fixed bg-surface p-6 sm:p-8 flex flex-col justify-between shadow-soft-lg z-10 overflow-y-auto overscroll-contain outline-none',
          sideStyles[side]
        )}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-border/80 mb-6">
          {title ? (
            <h3 className="font-serif text-xl sm:text-2xl text-foreground font-normal">
              {title}
            </h3>
          ) : <div />}
          <IconButton
            variant="ghost"
            size="lg"
            ariaLabel="Close menu"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </IconButton>
        </div>

        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
