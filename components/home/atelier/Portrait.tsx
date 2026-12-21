import { memo, useEffect, useState } from 'react';
import type { Look } from './Hero';
import styles from './hero.module.css';

const suit = '/atelier/suits-blazers.webp';

// All layers share the suit portrait's 850-unit coordinate system.
// Keep the beard in front of the collar even at the limits of a head turn.
const Head = memo(function Head() {
  return (
    <svg viewBox="0 0 850 350" className={styles.head}>
      <defs>
        <clipPath id="atelier-head">
          <path d="M220 0H560V224L526 222Q518 231 505 229L507 265Q504 278 485 292C459 318 441 332 404 332Q394 332 382 323L335 287L220 265Z" />
        </clipPath>
        <radialGradient id="atelier-white" cx=".48" cy=".78" r=".74">
          <stop stopColor="#fff6e7" />
          <stop offset=".7" stopColor="#e4cfb5" />
          <stop offset="1" stopColor="#86634c" />
        </radialGradient>
        <linearGradient id="atelier-iris" x2="0" y2="1">
          <stop stopColor="#130d09" />
          <stop offset=".58" stopColor="#3c1e0b" />
          <stop offset="1" stopColor="#925320" />
        </linearGradient>
      </defs>
      <image
        href={suit}
        width="850"
        height="1062"
        clipPath="url(#atelier-head)"
      />
      <Eye
        id="left"
        x={356}
        y={208}
        radius={12}
        shape="M336 205Q340 198 357 197Q372 194 375 208L375 212Q355 227 342 219Q336 216 336 205Z"
      />
      <Eye
        id="right"
        x={437}
        y={187}
        radius={13.5}
        shape="M413 195C414 180 436 169 460 175Q462 197 438 201Q422 204 413 199Z"
      />
    </svg>
  );
});

function Eye({
  id,
  x,
  y,
  radius,
  shape,
}: {
  id: string;
  x: number;
  y: number;
  radius: number;
  shape: string;
}) {
  const clip = 'atelier-eye-' + id;
  return (
    <>
      <clipPath id={clip}>
        <path d={shape} />
      </clipPath>
      <g clipPath={'url(#' + clip + ')'}>
        <path d={shape} fill="url(#atelier-white)" />
        <g className={styles.iris}>
          <circle
            cx={x}
            cy={y}
            r={radius}
            fill="url(#atelier-iris)"
            stroke="#23130c"
            strokeWidth="1.7"
          />
          <circle cx={x} cy={y - 1} r={radius * 0.62} fill="#120d0a" />
          <circle cx={x + 3.5} cy={y - 5} r="2.2" fill="#fffdf4" />
          <circle cx={x - 4} cy={y + 5} r=".9" fill="#edbd81" />
        </g>
        <g className={styles.lid} transform={'translate(' + x + ' ' + y + ')'}>
          <path
            d="M-45 -52H45V-7Q0 9 -45 -1Z"
            fill="#ac6032"
            stroke="#32180c"
            strokeWidth="3"
          />
        </g>
      </g>
      <path
        d={shape}
        stroke="#341a0e"
        strokeOpacity=".5"
        fill="none"
        strokeWidth="1.3"
      />
    </>
  );
}

// The portrait stays mounted. Only the garment layers participate in the dissolve.
export function Portrait({ look, motion }: { look: Look; motion: boolean }) {
  const [layers, setLayers] = useState([look]);
  // Keep the outgoing outfit until the dissolve completes, including when
  // a second selection interrupts it. Both layers change in the same paint.
  if (!layers.some((item) => item.slug === look.slug)) {
    setLayers([...layers, look]);
  }
  useEffect(() => {
    const cleanup = window.setTimeout(
      () => setLayers([look]),
      motion ? 800 : 0,
    );
    return () => clearTimeout(cleanup);
  }, [look, motion]);

  return (
    <div className={styles.portrait} data-portrait="">
      <svg className={styles.neck} viewBox="0 0 850 980">
        <defs>
          <linearGradient id="atelier-shadow" x2=".65" y2="1">
            <stop stopColor="#51200c" />
            <stop offset=".65" stopColor="#80360e" />
            <stop offset="1" stopColor="#ba713e" />
          </linearGradient>
          <clipPath id="atelier-collar">
            <path d="M0 329H393L386 294L491 244Q513 255 534 289H850V980H0Z" />
          </clipPath>
          <clipPath id="atelier-garment">
            <path d="M0 329H393L386 294L491 244Q504 246 521 298H850V980H0Z" />
          </clipPath>
        </defs>
        <path
          fill="url(#atelier-shadow)"
          d="M379 292L489 209L516 277L406 361Z"
        />
      </svg>
      <div className={styles.clothes}>
        {layers.map((item) => {
          const original = item.slug === 'suits-blazers';
          return (
            <svg
              key={item.slug}
              viewBox="0 0 850 980"
              className={styles.outfit}
              data-active={item.slug === look.slug}
            >
              <g
                clipPath={
                  original ? 'url(#atelier-collar)' : 'url(#atelier-garment)'
                }
              >
                <image
                  href={'/atelier/' + item.slug + '.webp'}
                  x={item.offset + (original ? 0 : 66)}
                  y={original ? -10 : 206}
                  width={original ? 850 : 705}
                  height={original ? 1062 : 798}
                />
              </g>
            </svg>
          );
        })}
      </div>
      <Head />
    </div>
  );
}
