'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { ReactLenis, useLenis, type LenisRef } from 'lenis/react';

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

/**
 * Ensures scroll state is properly reset on page navigation in Next.js App Router.
 */
function PathnameScrollSync() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname, lenis]);

  return null;
}

/**
 * Lenis Smooth Scroll Provider
 * Keep native wheel input while preserving Lenis consumers and route resets.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<LenisRef>(null);

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        lerp: 0.09,
        duration: 1.2,
        smoothWheel: false,
        wheelMultiplier: 1,
        touchMultiplier: 1.2,
        infinite: false,
        autoResize: true,
      }}
    >
      <PathnameScrollSync />
      {children}
    </ReactLenis>
  );
}

export { useLenis };

