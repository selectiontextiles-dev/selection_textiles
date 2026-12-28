import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Building2, CheckCircle2, Clock, MapPin, Phone, Scissors } from 'lucide-react';
import { buttonVariants, ButtonLink } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { PageHero } from '@/components/layout/page-hero';
import { pageMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'About Us: A Family Textile House Since 1979',
  description:
    'Founded by Nakode S. Krishnan in 1979, Selection Textiles is a family-run Bengaluru house for fabrics, made-to-measure menswear and corporate uniforms.',
  path: '/about',
  image: '/images/pages/about-hero.webp',
});

const milestones = [
  ['1979', 'A trusted textile house', 'Nakode S. Krishnan founded Selection Textiles on B.V.K. Iyengar Road, with a clear promise of genuine fabrics, fair dealing, and personal service.', 'Direct Mill Provenance'],
  ['2002', 'The next chapter', 'Nakode K. Subramani joined the business and broadened its offering from cloth retail into made-to-measure menswear and corporate uniforms.', 'Bespoke Tailoring & Uniforms'],
  ['Today', 'A Bengaluru institution', 'The same family values now serve individual patrons, wedding parties, and organisations across Karnataka.', 'Retail, Weddings & Enterprise'],
];

function FounderCard({ src, alt, name, role, copy }: { src: string; alt: string; name: string; role: string; copy: string }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-surface shadow-soft-lg">
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top" />
      </div>
      <div className="border-t border-border p-6 sm:p-7">
        <span className="text-[11px] font-semibold uppercase tracking-[0.17em] text-accent">{role}</span>
        <h2 className="mt-2 font-serif text-3xl text-foreground">{name}</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">{copy}</p>
      </div>
    </article>
  );
}

export default function AboutPage() {
  return (
    <div className="flex flex-col text-foreground">
      <PageHero
        title="About Us"
        subtitle="A heritage of honest cloth and considered tailoring on B.V.K. Iyengar Road since 1979."
        image="/images/pages/about-hero.webp"
        imageAlt="Selection Textiles Heritage Bengaluru"
      >
        <ButtonLink href="/collections" variant="primary" size="md" className="bg-white text-forest hover:bg-white/90">
            Explore collections <ArrowUpRight className="ml-2 h-4 w-4" />
          </ButtonLink>
        <Link href="/contact" className={buttonVariants({ variant: 'heroOutline', size: 'md' })}>
          Visit the showroom
        </Link>
      </PageHero>

      <Section variant="default" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl">Two generations. One standard of care.</h2>
          <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">Selection Textiles is led by the same family that founded it—preserving the trust customers expect while evolving the service around modern wardrobes and business needs.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-2xl gap-5 sm:grid-cols-2">
          <FounderCard src="/images/founders/founder_krishnan_hq.jpg" alt="Mr. Nakode S. Krishnan, founder of Selection Textiles" name="Nakode S. Krishnan" role="Founder · 1979" copy="The founder whose knowledge of cloth and commitment to straightforward service gave Selection Textiles its enduring reputation." />
          <FounderCard src="/images/founders/successor_subramani_hq.jpg" alt="Mr. Nakode K. Subramani, managing partner of Selection Textiles" name="Nakode K. Subramani" role="Managing Partner" copy="Leading the next chapter with a focus on bespoke menswear, modern client service, and dependable corporate uniform programs." />
        </div>
      </Section>

      <Section variant="muted" className="py-16 sm:py-24">
        {/* Top Story Split */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-forest">
              Our Heritage • Since 1979
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.15] text-foreground">
              From fabric counter to complete wardrobe partner.
            </h2>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl border border-border bg-surface p-3.5 shadow-2xs">
                <span className="font-serif text-xl sm:text-2xl text-forest block">1979</span>
                <span className="text-[11px] text-muted font-sans">Established</span>
              </div>
              <div className="rounded-xl border border-border bg-surface p-3.5 shadow-2xs">
                <span className="font-serif text-xl sm:text-2xl text-forest block">{new Date().getFullYear() - 1979}+ Yrs</span>
                <span className="text-[11px] text-muted font-sans">Goodwill</span>
              </div>
              <div className="rounded-xl border border-border bg-surface p-3.5 shadow-2xs">
                <span className="font-serif text-xl sm:text-2xl text-forest block">1 Lakh+</span>
                <span className="text-[11px] text-muted font-sans">Clients</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-border bg-surface p-7 sm:p-9 shadow-soft">
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-muted">
              <p>
                Selection Textiles began with a simple conviction: customers deserve genuine cloth, clear information, and a trusted person to guide their choices. That principle built loyal relationships with families across Bengaluru for suiting, shirting, wedding cloth, and traditional textiles.
              </p>
              <p>
                As the business evolved, it expanded from the fabric counter into tailored garments and uniform supply. Every service still begins with the same foundation—understanding how a fabric will wear, fit, and perform for the person or team who depends on it.
              </p>
            </div>
            <div className="mt-6 pt-5 border-t border-border/70 flex flex-wrap gap-2">
              {['Mill-Direct Fabrics', 'Made-to-Measure Tailoring', 'Corporate Uniforms'].map((pillar) => (
                <span
                  key={pillar}
                  className="text-[11px] font-sans font-medium px-3 py-1 rounded-full bg-surface-muted border border-border text-foreground/85"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3-Chapter Timeline Cards */}
        <div className="mt-12 sm:mt-14 relative">
          <div className="hidden lg:block absolute top-11 left-[16%] right-[16%] h-px bg-border" aria-hidden="true" />
          <div className="grid gap-6 lg:grid-cols-3 relative">
            {milestones.map(([year, title, description, tag], index) => (
              <article
                key={year}
                className="rounded-2xl border border-border bg-surface p-6 sm:p-7 shadow-soft flex flex-col justify-between hover:border-forest/40 hover:shadow-soft-lg transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-forest text-ivory font-serif text-xl sm:text-2xl shadow-2xs">
                      {year}
                    </span>
                    <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-muted">
                      Chapter 0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-foreground">{title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/60">
                  <span className="text-[11px] font-sans font-medium text-forest">
                    {tag}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section variant="default" className="py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4"><h2 className="font-serif text-4xl leading-tight">A practical promise, kept every day.</h2></div>
          <div className="grid gap-4 lg:col-span-8 sm:grid-cols-3">
            {[['Authentic fabric', 'We curate recognised mill collections and help customers make informed selections.'], ['Measured with care', 'From first consultation to final fitting, every commission is guided by detail.'], ['Reliable delivery', 'We work to clear timelines for individual garments and institutional orders.']].map(([title, copy]) => <div key={title} className="rounded-2xl border border-border bg-surface p-6 shadow-soft"><CheckCircle2 className="h-5 w-5 text-accent" /><h3 className="mt-5 font-serif text-xl">{title}</h3><p className="mt-2 text-xs leading-relaxed text-muted">{copy}</p></div>)}
          </div>
        </div>
      </Section>

      <Section variant="forest" className="py-16 sm:py-24">
        <div className="mb-8 max-w-2xl"><h2 className="font-serif text-4xl leading-tight">Tailoring for people. Uniforms for teams.</h2></div>
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-white/15 bg-white/5 p-8 sm:p-10"><Scissors className="h-7 w-7 text-sage" /><h3 className="mt-6 font-serif text-3xl">Bespoke menswear</h3><p className="mt-3 text-sm leading-relaxed text-ivory/75">Personal tailoring for suits, blazers, sherwanis, kurtas, and occasionwear—chosen with you and cut for you.</p><Link href="/collections" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sage">Explore menswear <ArrowUpRight className="h-4 w-4" /></Link></article>
          <article className="rounded-3xl border border-white/15 bg-white/5 p-8 sm:p-10"><Building2 className="h-7 w-7 text-sage" /><h3 className="mt-6 font-serif text-3xl">Corporate uniforms</h3><p className="mt-3 text-sm leading-relaxed text-ivory/75">Uniform programs for offices, hospitality, healthcare, security, and industrial teams, with practical fabric and branding support.</p><Link href="/corporate" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sage">Explore corporate <ArrowUpRight className="h-4 w-4" /></Link></article>
        </div>
      </Section>

      <Section variant="sand" className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl rounded-3xl border border-border bg-surface p-8 shadow-soft-lg sm:p-12"><h2 className="font-serif text-4xl">Meet us on B.V.K. Iyengar Road.</h2><div className="mt-7 grid gap-4 text-sm text-muted sm:grid-cols-3"><p className="flex gap-3"><MapPin className="h-4 w-4 shrink-0 text-accent" />#16–17, D. Rangaiah Complex, Bengaluru – 560053</p><p className="flex gap-3"><Phone className="h-4 w-4 shrink-0 text-accent" /><span><a href={SITE.mobile.href} className="hover:underline">{SITE.mobile.display}</a><br /><a href={SITE.landline.href} className="hover:underline">{SITE.landline.display}</a></span></p><p className="flex gap-3"><Clock className="h-4 w-4 shrink-0 text-accent" /><span>Mon–Sat: 10:30 AM–9:00 PM<br />Sun: 10:30 AM–8:00 PM</span></p></div><ButtonLink href="/contact" variant="primary" size="md" className="mt-8">Book a consultation <ArrowUpRight className="ml-2 h-4 w-4" /></ButtonLink></div>
      </Section>
    </div>
  );
}
