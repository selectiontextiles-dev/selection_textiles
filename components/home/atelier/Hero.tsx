'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Hand, MousePointer2 } from 'lucide-react';
import { Portrait } from './Portrait';
import { useGaze } from './useGaze';
import Link from 'next/link';
import styles from './hero.module.css';
import type { Studio } from './studio';

export type Look = {
  title: string;
  slug: string;
  href: string;
  offset: number;
  description: string;
  sway: number;
  model: string | null;
};

const clamp = (v: number) => Math.min(1, Math.max(-1, v));

export function AtelierHero({ looks }: { looks: Look[] }) {
  const [look, select] = useState(looks[0]);
  const [visible, show] = useState(false);
  const [motion, animate] = useState(false);
  const root = useRef<HTMLElement>(null);
  const gaze = useGaze(root, visible && motion);
  const anchor = useRef<{ x: number; y: number }>();
  const swipe = useRef<{ x: number; y: number }>();
  const swiped = useRef(false);
  const hovering = useRef(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [studio, setStudio] = useState<Studio>();
  const pending = useRef<number>();
  const requested = useRef(0);
  const revision = useRef(0);
  const lastChange = useRef(0);
  const position = looks.findIndex((item) => item.slug === look.slug);

  function cancelHover() {
    window.clearTimeout(pending.current);
    pending.current = undefined;
  }

  function choose(index: number, automatic = false) {
    hovering.current = automatic;
    cancelHover();
    requested.current = index;
    const id = ++revision.current;
    const next = looks[index];
    if (next.slug === look.slug) return;
    const image = new Image();
    image.src = '/atelier/' + next.slug + '.webp';
    image
      .decode()
      .then(() => {
        if (id === revision.current) {
          hovering.current = false;
          lastChange.current = performance.now();
          select(next);
        }
      })
      .catch(() => {
        if (id === revision.current) {
          hovering.current = false;
          requested.current = position;
        }
      });
  }

  function step(direction: number, automatic = false) {
    choose(
      (requested.current + direction + looks.length) % looks.length,
      automatic,
    );
  }

  // Freeze the displayed look while the customer is using the collection link.
  function pausePreview() {
    anchor.current = undefined;
    cancelHover();
    if (hovering.current) {
      ++revision.current;
      requested.current = position;
      hovering.current = false;
    }
  }

  useEffect(() => {
    const el = root.current!;
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => animate(!query.matches);
    update();
    query.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => {
      show(entry.isIntersecting);
      if (!entry.isIntersecting) {
        anchor.current = undefined;
        cancelHover();
      }
    });
    observer.observe(el);
    return () => {
      ++revision.current;
      observer.disconnect();
      query.removeEventListener('change', update);
      cancelHover();
    };
  }, []);

  useEffect(() => {
    const el = root.current!;
    if (!visible || !motion) {
      el.style.removeProperty('--progress');
      return;
    }
    function scroll() {
      const progress = Math.min(
        1,
        Math.max(0, -el.getBoundingClientRect().top / el.offsetHeight),
      );
      el.style.setProperty('--progress', String(progress));
    }
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    return () => window.removeEventListener('scroll', scroll);
  }, [visible, motion]);

  function neutral() {
    pausePreview();
    gaze.current(0, 0);
  }

  function track(event: React.PointerEvent<HTMLElement>) {
    if (!visible || !motion || event.pointerType === 'touch') return;
    const box = event.currentTarget.getBoundingClientRect();
    gaze.current(
      clamp((event.clientX - box.left - box.width / 2) / (box.width * 0.42)),
      clamp((event.clientY - box.top - box.height * 0.4) / (box.height * 0.38)),
    );

    if (
      (event.target as Element).closest('[data-copy]') ||
      (box.width > box.height && event.clientX - box.left < box.width * 0.31)
    ) {
      pausePreview();
      return;
    }

    // Measure travel from the last intentional movement, not individual events.
    // A small movement still drives the eyes without changing the garment.
    const point = { x: event.clientX, y: event.clientY };
    const start = anchor.current;
    if (
      !start ||
      hovering.current ||
      pending.current !== undefined ||
      performance.now() - lastChange.current < 420
    ) {
      anchor.current = point;
      return;
    }
    const dx = point.x - start.x,
      dy = point.y - start.y;
    if (Math.hypot(dx, dy) < Math.min(115, Math.max(55, box.width * 0.075)))
      return;
    anchor.current = point;
    // A return sweep should show another outfit, not undo the previous one.
    pending.current = window.setTimeout(() => step(1, true), 90);
  }

  function navigate(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  }

  const enabled = !!look.model && motion && visible;
  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: { saveData: boolean };
      deviceMemory?: number;
    };
    if (
      !enabled ||
      nav.connection?.saveData ||
      (nav.deviceMemory ?? 8) <= 2 ||
      nav.hardwareConcurrency <= 2
    )
      return;
    const surface = canvas.current!;
    if (!surface.getContext('webgl2', { alpha: true, antialias: true })) return;
    let dead = false,
      instance: Studio | undefined;
    import('./studio')
      .then(({ createStudio }) => {
        if (!dead) {
          instance = createStudio(surface, root.current!);
          setStudio(instance);
        }
      })
      .catch(() => {});
    return () => {
      dead = true;
      instance?.dispose();
      setStudio(undefined);
    };
  }, [enabled]);

  useEffect(() => {
    if (enabled) void studio?.dress(look);
  }, [look, enabled, studio]);

  return (
    <section
      ref={root}
      aria-label="Menswear lookbook"
      className={styles.hero}
      data-moving={motion && visible}
      onPointerMove={track}
      onKeyDown={navigate}
      onPointerLeave={neutral}
      onPointerCancel={neutral}
    >
      <div
        className={styles.copy}
        data-copy=""
        onPointerEnter={pausePreview}
        onFocus={pausePreview}
      >
        <div>
          <p className={styles.label}>Menswear · Bengaluru</p>
          <h1 aria-live="polite" aria-atomic="true">
            {look.title}
          </h1>
          <p className={styles.description}>{look.description}</p>
        </div>
        <Link
          className={styles.shop}
          href={look.href}
          prefetch={false}
          aria-label={'View ' + look.title}
        >
          <span>
            View<span className={styles.extra}> collection</span>
          </span>{' '}
          <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
      <div className={styles.stage}>
        <div aria-hidden="true">
          <Portrait look={look} motion={motion} />
          <canvas ref={canvas} />
        </div>
        <button
          className={styles.change}
          type="button"
          aria-label="Change outfit"
          aria-describedby="outfit-hint"
          aria-keyshortcuts="ArrowLeft ArrowRight"
          onTouchStart={(event) => {
            swiped.current = false;
            const finger = event.touches[0];
            swipe.current =
              event.touches.length === 1
                ? { x: finger.clientX, y: finger.clientY }
                : undefined;
          }}
          onTouchCancel={() => {
            swipe.current = undefined;
          }}
          onTouchEnd={(event) => {
            const start = swipe.current;
            swipe.current = undefined;
            if (!start) return;
            const finger = event.changedTouches[0];
            const dx = finger.clientX - start.x,
              dy = finger.clientY - start.y;
            if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
              swiped.current = true;
              step(dx < 0 ? 1 : -1);
            }
          }}
          onClick={(event) => {
            if (!swiped.current || event.detail === 0) step(1);
            swiped.current = false;
          }}
        >
          <span id="outfit-hint" className={styles.hint}>
            <MousePointer2 className={styles.mouse} size={16} aria-hidden />
            <Hand className={styles.touch} size={16} aria-hidden />
            <span className={styles.move}>
              Move your cursor to explore outfits
            </span>
            <span className={styles.click}>Click to change outfits</span>
            <span className={styles.swipe}>Swipe to change outfits</span>
            <span className={styles.tap}>Tap me</span>
          </span>
        </button>
      </div>
    </section>
  );
}
