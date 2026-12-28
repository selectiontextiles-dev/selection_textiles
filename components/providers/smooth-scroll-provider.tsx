'use client';

import React, { useRef } from 'react';
import { ReactLenis, useLenis, type LenisRef } from 'lenis/react';

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

/**
 * Lenis Smooth Scroll Provider
 * Keep native wheel input while preserving Lenis consumers. Next.js resets the
 * scroll position on navigation and restores it on Back, including #anchors.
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
      {children}
    </ReactLenis>
  );
}

export { useLenis };

