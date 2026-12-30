'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Hand, MousePointer2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './hero.module.css';
import type { Studio } from './studio';

export type Look = {
  title: string;
  slug: string;
  href: string;
  photo: string;
  description: string;
  sway: number;
  model: string;
};

export function AtelierHero({ looks }: { looks: Look[] }) {
  const [look, select] = useState(looks[0]);
  const [visible, show] = useState(false);
  const [entered, setEntered] = useState(false);
  const [motion, animate] = useState(false);
  const root = useRef<HTMLElement>(null);
  const pointer = useRef<{ clientX: number; clientY: number }>();
  const liveStudio = useRef<Studio>();
  const anchor = useRef<{ x: number; y: number }>();
  const swipe = useRef<{ x: number; y: number }>();
  const swiped = useRef(false);
  const hovering = useRef(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [studio, setStudio] = useState<Studio>();
  const pending = useRef<number>();
  const requested = useRef(0);
  const displayed = useRef(0);
  const revision = useRef(0);
  const lastChange = useRef(0);
  const position = looks.findIndex((item) => item.slug === look.slug);

  const cancelHover = useCallback(() => {
    window.clearTimeout(pending.current);
    pending.current = undefined;
  }, []);

  const resetGaze = useCallback(() => {
    pointer.current = undefined;
    liveStudio.current?.reset();
  }, []);

  function follow(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType === 'touch') return;
    const { clientX, clientY } = event;
    pointer.current = { clientX, clientY };
    liveStudio.current?.point(pointer.current);
  }

  // Invalidate any image decode still in flight.
  const advanceRevision = useCallback(() => ++revision.current, []);

  function choose(index: number, automatic = false) {
    hovering.current = false;
    cancelHover();
    requested.current = index;
    const id = advanceRevision();
    const next = looks[index];
    if (next.slug === look.slug) return;
    hovering.current = automatic;
    const image = new window.Image();
    image.src = next.photo;
    image
      .decode()
      .then(() => {
        if (id === revision.current) {
          hovering.current = false;
          displayed.current = index;
          lastChange.current = performance.now();
          select(next);
        }
      })
      .catch(() => {
        if (id === revision.current) {
          hovering.current = false;
          requested.current = displayed.current;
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
  const pausePreview = useCallback(() => {
    anchor.current = undefined;
    cancelHover();
    if (hovering.current) {
      advanceRevision();
      requested.current = displayed.current;
      hovering.current = false;
    }
  }, [advanceRevision, cancelHover]);

  useEffect(() => {
    const el = root.current!;
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      if (query.matches) pausePreview();
      animate(!query.matches);
    };
    update();
    query.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => {
      show(entry.isIntersecting);
      if (entry.isIntersecting) setEntered(true);
      if (!entry.isIntersecting) {
        resetGaze();
        pausePreview();
      }
    });
    observer.observe(el);
    window.addEventListener('blur', pausePreview);
    window.addEventListener('blur', resetGaze);
    return () => {
      advanceRevision();
      observer.disconnect();
      window.removeEventListener('blur', pausePreview);
      window.removeEventListener('blur', resetGaze);
      query.removeEventListener('change', update);
      cancelHover();
    };
  }, [advanceRevision, cancelHover, pausePreview, resetGaze]);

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

  function track(event: React.PointerEvent<HTMLDivElement>) {
    if (!visible || !motion || event.pointerType === 'touch') return;
    const box = event.currentTarget.getBoundingClientRect();
    // Inspecting the face should turn the head without changing clothes.
    const model = canvas.current?.getBoundingClientRect();
    if (model && event.clientY < model.top + model.height * 0.36 &&
        Math.abs(event.clientX - model.left - model.width / 2) < model.width * 0.32) {
      pausePreview();
      return;
    }
    // Looking towards the collection link must not change its destination.
    if (box.width > box.height && event.clientX - box.left < box.width * 0.31) {
      pausePreview();
      return;
    }
    // Measure travel from the last intentional movement, not individual events.
    // Small movements turn the head and eyes without skipping a look.
    const point = { x: event.clientX, y: event.clientY };
    const start = anchor.current;
    if (
      !start ||
      hovering.current ||
      pending.current !== undefined ||
      performance.now() - lastChange.current < 680
    ) {
      anchor.current = point;
      return;
    }
    const dx = point.x - start.x,
      dy = point.y - start.y;
    // Reserve vertical movement for gaze tracking and inspecting the fabric.
    if (Math.abs(dy) > Math.abs(dx)) {
      anchor.current = point;
      return;
    }
    if (Math.abs(dx) < Math.min(240, Math.max(130, box.width * 0.15))) return;
    anchor.current = point;
    // A return sweep should show another outfit, not undo the previous one.
    pending.current = window.setTimeout(() => step(1, true), 90);
  }

  function navigate(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  }

  const enabled = motion && entered;
  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: { saveData: boolean; effectiveType?: string };
      deviceMemory?: number;
    };
    if (
      !enabled ||
      nav.connection?.saveData ||
      (!matchMedia('(any-hover: hover)').matches &&
        (/2g/.test(nav.connection?.effectiveType ?? '') ||
          (nav.deviceMemory ?? 8) <= 2 ||
          nav.hardwareConcurrency <= 2))
    )
      return;
    const surface = canvas.current!;
    if (!surface.getContext('webgl2', { alpha: true, antialias: true })) return;
    let dead = false,
      instance: Studio | undefined;
    const start = () => {
      if (dead) return;
      import('./studio')
        .then(({ createStudio }) => {
          if (!dead) {
            instance = createStudio(surface);
            liveStudio.current = instance;
            if (pointer.current) instance.point(pointer.current);
            setStudio(instance);
          }
        })
        .catch(() => {});
    };
    // Start on intersection so unrelated page images cannot delay tracking.
    start();
    return () => {
      dead = true;
      liveStudio.current = undefined;
      instance?.dispose();
      setStudio(undefined);
    };
  }, [enabled]);

  useEffect(() => {
    studio?.setVisible(visible);
  }, [studio, visible]);

  useEffect(() => {
    if (enabled) void studio?.dress(look);
  }, [look, enabled, studio]);

  return (
    <section
      ref={root}
      aria-label="Menswear lookbook"
      className={styles.hero}
      data-moving={motion && visible}
      onPointerEnter={follow}
      onPointerMove={follow}
      onPointerLeave={resetGaze}
      onPointerCancel={resetGaze}
      onKeyDown={navigate}
    >
      <div
        className={styles.copy}
        onPointerEnter={pausePreview}
        onFocus={pausePreview}
      >
        <div>
          <h1 className={styles.label}>Selection Textiles</h1>
          <h2 aria-live="polite" aria-atomic="true">
            <span key={look.slug}>{look.title}</span>
          </h2>
          <p key={look.slug} className={styles.description}>
            {look.description}
          </p>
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
      <div
        className={styles.stage}
        onPointerMove={track}
        onPointerLeave={pausePreview}
        onPointerCancel={pausePreview}
      >
        <Image
          className={styles.portrait}
          src={look.photo}
          alt=""
          width={1005}
          height={1290}
          unoptimized
          priority={position === 0}
        />
        <canvas ref={canvas} aria-hidden="true" />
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
              Move left or right to change outfits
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
