'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Scissors, ZoomIn, ZoomOut } from 'lucide-react';
import { GarmentSketch, type Cut } from './GarmentSketch';
import { cn } from '@/lib/utils';
import styles from './TailoringLookbook.module.css';

const garments = [
  {
    cut: 'double', label: 'Double-breasted', name: 'Navy suit',
    image: 'bespoke-suits-model-one', fabric: 'Super 130s merino wool', finish: 'Full floating canvas',
  },
  {
    cut: 'single', label: 'Two-piece', name: 'Charcoal suit',
    image: 'classic-two-piece-suit', fabric: 'Super 150s tropical wool', finish: 'Soft floating canvas',
  },
  {
    cut: 'bandhgala', label: 'Bandhgala', name: 'Navy bandhgala',
    image: 'tailored-bandhgala-coat', fabric: 'Cashmere and wool', finish: 'Hand-stitched canvas front',
  },
  {
    cut: 'shirt', label: 'Formal shirt', name: 'White shirt',
    image: 'made-to-measure-formal-shirt', fabric: 'Giza 87 Egyptian cotton', finish: 'Soft interlining',
  },
  {
    cut: 'modi', label: 'Modi jacket', name: 'Maroon Modi jacket',
    image: 'modi-coat-heritage', fabric: 'Handspun Matka silk', finish: 'Natural canvas',
  },
  {
    cut: 'sherwani', label: 'Sherwani', name: 'Green sherwani',
    image: 'regal-sherwanis-model-one', fabric: 'Mulberry raw silk', finish: 'Hand-stitched base',
  },
] as const satisfies readonly {cut: Cut; label: string; name: string; image: string; fabric: string; finish: string}[];

function Portrait({ selected }: { selected: number }) {
  const [zoomed, setZoomed] = useState(false);
  const [loaded, setLoaded] = useState(selected);
  const [failed, setFailed] = useState<number | null>(null);
  const pending = loaded !== selected;
  const error = failed === selected;

  return (
    <div className={styles.portrait}>
      <button type="button"
        aria-label={zoomed ? 'Show full outfit' : 'See tailoring up close'}
        onClick={() => setZoomed(!zoomed)}
        className={cn('relative block h-full w-full overflow-hidden bg-[#e4dcca]', zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in')}>
        {/* The new photo decodes behind the current one. A new selection unmounts any superseded request. */}
        {(pending ? [loaded, selected] : [selected]).map(index => (
          <Image key={index}
            src={`/images/products/${garments[index].image}.png`}
            alt={garments[index].name}
            fill
            sizes="(max-width: 480px) 95vw, (max-width: 767px) 420px, (max-width: 1199px) 44vw, 520px"
            quality={78}
            onLoad={() => { setLoaded(index); setFailed(null); }}
            onError={() => setFailed(index)}
            className={cn(styles.photo, index !== loaded && 'opacity-0', zoomed && 'scale-[2.1]')}
          />
        ))}
        <span className="absolute bottom-3 right-3 bg-ivory-warm p-3 text-forest md:bottom-5 md:right-5">
          {zoomed ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
        </span>
      </button>
      {(pending || error) && (
        <span role="status" className="absolute left-3 top-3 bg-ivory-warm px-3 py-2 text-xs">
          {error ? 'Photo unavailable' : 'Loading photo…'}
        </span>
      )}
    </div>
  );
}

export function TailoringLookbook() {
  const [selected, setSelected] = useState(0);
  const garment = garments[selected];
  const step = (delta: number) => setSelected(i => (i + delta + garments.length) % garments.length);

  return (
    <section id="apple-studio-showcase" aria-labelledby="tailoring-title" className="border-y border-[#ded9ca] bg-[#faf7ef] px-4 py-10 text-forest sm:px-8 md:py-16 xl:py-20">
      <div className={styles.spread} id="tailoring">
        <h2 id="tailoring-title" className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.2em] text-[#735929] md:text-xs">
          <Scissors size={19} strokeWidth={1.5} aria-hidden="true" />
          Custom tailoring
          <span aria-hidden="true" className="grow border-t border-dashed border-[#b89d6c]" />
        </h2>
        <Portrait selected={selected} />
        <div className="flex items-center justify-between gap-1">
          <h3 aria-live="polite" aria-atomic="true" className={styles.title}>{garment.name}</h3>
          <div className="flex shrink-0">
            <button type="button" aria-label="Previous style" onClick={() => step(-1)} className="p-2.5 transition-colors hover:bg-forest/10"><ArrowLeft strokeWidth={1.5} /></button>
            <button type="button" aria-label="Next style" onClick={() => step(1)} className="p-2.5 transition-colors hover:bg-forest/10"><ArrowRight strokeWidth={1.5} /></button>
          </div>
        </div>
        <div role="group" aria-label="Choose a style" className={styles.choices}>
          {garments.map(({ cut, label }, i) => (
            <button type="button" key={cut} onClick={() => setSelected(i)}
              aria-pressed={selected === i} className={cn(styles.choice, 'group')}>
              <GarmentSketch cut={cut} />
              {label}
              {selected === i && <Check aria-hidden="true" size={15} className="absolute right-1.5 top-1.5 md:right-3 md:top-3" />}
            </button>
          ))}
        </div>
        <dl className="grid grid-cols-[auto_1fr] gap-x-7 gap-y-2 text-[13px] lg:text-[15px]">
          <dt className="text-muted">Fabric</dt><dd>{garment.fabric}</dd>
          <dt className="text-muted">Finish</dt><dd>{garment.finish}</dd>
        </dl>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium lg:gap-x-8 lg:text-sm">
          <Link href={`/contact?item=${encodeURIComponent(garment.name)}&fabric=${encodeURIComponent(garment.fabric)}`} className="inline-flex min-h-12 items-center gap-3 bg-forest px-4 text-white transition-colors hover:bg-forest-dark lg:px-6 lg:py-4">
            Book a fitting <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/collections" className="inline-flex min-h-12 items-center underline decoration-brass underline-offset-[6px] hover:decoration-forest">
            View collections
          </Link>
        </div>
      </div>
    </section>
  );
}
