import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Section } from '@/components/layout/section';
import { PageHero } from '@/components/layout/page-hero';
import { buttonVariants, ButtonLink } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Briefcase,
  Shirt,
  Layers,
  Shield,
  Stethoscope,
  Wrench,
  UtensilsCrossed,
  Home,
  Flame,
  Activity,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { VISUAL_ASSETS } from '@/lib/data/assets';
import { CorporateEnquiryForm } from '@/components/corporate/CorporateEnquiryForm';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Corporate Uniform Supplier in Bengaluru',
  description:
    'Polo T-shirts, formal shirts, chef coats, blazers, hoodies and hospitality uniforms with your logo. Bulk corporate uniforms from Selection Textiles, Bengaluru.',
  path: '/corporate',
  image: '/images/pages/corporate-hero.webp',
});

const UNIFORM_CATEGORIES = [
  {
    code: 'A',
    title: 'Collared T-Shirts (Polo Neck)',
    icon: Layers,
    subtitle: 'Heavyweight Combed Cotton Piqué Polo T-Shirts',
    description:
      '240 GSM 2-ply combed cotton piqué collared polo t-shirts with anti-curl ribbed collars and custom chest logo embroidery for sales teams and corporate offices.',
    tags: ['Collared Polo', 'Combed Piqué', 'Custom Embroidery'],
    imageUrl: '/collections-images/26.png',
    imageAlt: 'Corporate Collared Polo T-Shirts',
  },
  {
    code: 'B',
    title: 'Round Neck T-Shirts (Without Collar)',
    icon: Layers,
    subtitle: '180 GSM Bio-Washed Combed Cotton Crewnecks',
    description:
      'Collarless round neck cotton t-shirts engineered for tech teams, events, startups, and everyday operations with soft bio-washed finish and screen-printed or embroidered branding.',
    tags: ['Without Collar', 'Round Neck Crew', 'Bio-Washed Cotton'],
    imageUrl: '/collections-images/28.png',
    imageAlt: 'Corporate Round Neck Collarless T-Shirts',
  },
  {
    code: 'C',
    title: 'Shirts & Trousers',
    icon: Shirt,
    subtitle: 'With High-Density Embroidered Company Logos',
    description:
      'Tailored corporate shirting and coordinated trousers featuring precision in-house computerized embroidery of your corporate insignia. Easy-care long-staple cotton blends designed for all-day crispness.',
    tags: ['Embroidered Logos', 'Easy-Care Cotton', 'Coordinated Fit'],
    imageUrl: '/collections-images/25.png',
    imageAlt: 'Corporate Formal Shirts and Trousers',
  },
  {
    code: 'D',
    title: 'Chef Coats',
    icon: UtensilsCrossed,
    subtitle: 'Commercial Culinary & Kitchen Uniforms',
    description:
      'Double-breasted executive chef jackets and kitchen uniforms crafted from heat-resistant, high-density cotton drill. Designed for culinary safety, breathability, and professional kitchen presence.',
    tags: ['Heat-Resistant', 'Cotton Drill', 'Double Breasted'],
    imageUrl: '/collections-images/30.png',
    imageAlt: 'Executive Chef Coats and Culinary Wear',
  },
  {
    code: 'E',
    title: 'Suits & Blazers',
    icon: Briefcase,
    subtitle: 'Executive Leadership & Front-Line Ambassadorship',
    description:
      'Standardized and made-to-measure executive suits and institutional blazers engineered for daily boardroom presence. Crafted in high-recovery, wrinkle-resistant performance wool blends.',
    tags: ['Executive Suiting', 'Embroidered Crest', 'Wrinkle Resistant'],
    imageUrl: '/collections-images/23.png',
    imageAlt: 'Corporate Suits and Blazers',
  },
  {
    code: 'F',
    title: 'Hoodies & Jackets',
    icon: Flame,
    subtitle: 'Winter & Tech Workplace Layering',
    description:
      'Brushed fleece hoodies, zip-up sweatshirts, and structured corporate jackets. Engineered for modern tech offices, startup teams, outdoor operations, and corporate merchandise.',
    tags: ['Brushed Fleece', 'Corporate Jackets', 'Thermal Comfort'],
    imageUrl: '/collections-images/27.png',
    imageAlt: 'Corporate Hoodies and Jackets',
  },
  {
    code: 'G',
    title: 'Hospitality Uniforms',
    icon: Home,
    subtitle: 'Hotels, Car & Bike Valet, Concierge & Service Fleets',
    description:
      'Tailored hospitality uniforms for hotels, front-desk concierge, car & bike valet teams, and service fleets. Stain-resistant, durable, and built for all-day mobility.',
    tags: ['Hotels & Concierge', 'Car & Bike Valet', 'Stain Resistant'],
    imageUrl: '/collections-images/hotel-uniforms.webp',
    imageAlt: 'Two hotel staff wearing a navy bandhgala jacket and an ivory waistcoat',
  },
];

export default function CorporatePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <PageHero
        title="Corporate Uniforms"
        subtitle="Comprehensive workplace uniform programs across 7 core categories, engineered for durability and comfort."
        image="/images/pages/corporate-hero.webp"
        imageAlt="Corporate Uniform Studio at Selection Textiles"
      >
        <ButtonLink href="#quote" variant="primary" size="md" className="gap-2 shadow-soft bg-white text-forest hover:bg-white/90">
            <span>Request a Corporate Quote</span>
            <ArrowUpRight className="w-4 h-4" />
          </ButtonLink>
        <a href="#uniform-catalog" className={buttonVariants({ variant: 'heroOutline', size: 'md' })}>
          View All 7 Categories
        </a>
      </PageHero>

      {/* Trust & Supply Metrics */}
      <div className="border-y border-border bg-surface py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-xs font-sans text-center">
            <div>
              <span className="font-serif text-2xl text-accent block">Est. 1979</span>
              <span className="text-muted mt-0.5 block">Bengaluru Heritage Supplier</span>
            </div>
            <div>
              <span className="font-serif text-2xl text-foreground block">7 Categories</span>
              <span className="text-muted mt-0.5 block">Complete Workplace Coverage</span>
            </div>
            <div>
              <span className="font-serif text-2xl text-foreground block">Wholesale & Custom</span>
              <span className="text-muted mt-0.5 block">Bulk Supply & Precision Sizing</span>
            </div>
            <div>
              <span className="font-serif text-2xl text-accent block">In-House</span>
              <span className="text-muted mt-0.5 block">Logo Embroidery & Finishing</span>
            </div>
          </div>
        </div>
      </div>

      {/* Uniform categories */}
      <Section id="uniform-catalog" variant="default">
        <div className="mb-8 pb-3 border-b border-border">
          <h2 className="font-serif text-2xl sm:text-3xl text-foreground font-normal">
            Workplace Uniform Curation
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {UNIFORM_CATEGORIES.map((cat) => {
            const Icon = cat.icon;

            return (
              <div
                key={cat.code}
                className="group rounded-2xl border border-border bg-surface overflow-hidden shadow-soft flex flex-col hover:border-accent/50 hover:shadow-soft-xl transition-all duration-300 md:last:odd:col-span-2 md:last:odd:flex-row lg:last:odd:col-span-3"
              >
                {/* 4:5 Portrait Contextual Image Frame */}
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-surface-muted border-b border-border/50 md:group-last:group-odd:aspect-auto md:group-last:group-odd:min-h-[380px] md:group-last:group-odd:w-1/2 md:group-last:group-odd:border-b-0">
                  <Image
                    src={cat.imageUrl}
                    alt={cat.imageAlt}
                    fill
                    sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-sans font-semibold tracking-wider uppercase text-forest dark:text-brass">
                        Category {cat.code}
                      </span>
                      <div className="w-7 h-7 rounded-lg bg-forest/10 dark:bg-brass/10 flex items-center justify-center text-forest dark:text-brass">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-serif text-2xl text-foreground font-normal mb-1 group-hover:text-accent transition-colors">
                      {cat.title}
                    </h3>
                    <span className="text-[11px] text-accent font-sans block mb-3 font-medium">
                      {cat.subtitle}
                    </span>

                    <p className="text-xs text-muted font-sans leading-relaxed mb-5">
                      {cat.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/60">
                      {cat.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2 py-0.5 rounded bg-surface-muted border border-border text-muted font-sans"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between">
                    <Link
                      href={`/contact?requirement=corporate_uniforms&item=${encodeURIComponent(cat.title)}`}
                      className="min-h-9 text-sm text-accent hover:text-accent/80 font-medium font-sans inline-flex items-center gap-1"
                    >
                      <span>Request Quotation</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Executive Decision-Maker Summary (5 Key Questions) */}
        <div className="mt-14 p-8 sm:p-12 rounded-[2.5rem] bg-surface dark:bg-[#141F1A] border border-border/80 dark:border-white/10 shadow-soft-lg">
          <h3 className="font-serif text-2xl sm:text-3xl text-foreground font-normal mb-8">
            Essential Questions Answered for Decision-Makers
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-xs font-sans">
            <div className="p-5 rounded-2xl bg-surface-muted/60 dark:bg-black/20 border border-border/60">
              <p className="font-semibold text-foreground text-sm flex items-center gap-2 mb-1.5">
                <CheckCircle2 className="w-4 h-4 text-forest dark:text-sage" />
                <span>What types of uniforms do we supply?</span>
              </p>
              <p className="text-muted leading-relaxed">
                We supply 7 core corporate categories: collared polo t-shirts, round-neck collarless cotton t-shirts, formal shirts & trousers with computerized embroidery, chef coats, executive suits & blazers, winter hoodies & jackets, and hospitality uniforms (hotels, car & bike valet).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-muted/60 dark:bg-black/20 border border-border/60">
              <p className="font-semibold text-foreground text-sm flex items-center gap-2 mb-1.5">
                <CheckCircle2 className="w-4 h-4 text-forest dark:text-sage" />
                <span>Which industries do we serve?</span>
              </p>
              <p className="text-muted leading-relaxed">
                Corporate headquarters, retail sales forces, security agencies, hospitality and commercial kitchens, private hospitals and diagnostic labs, automotive service networks, manufacturing plants, and educational institutions.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-muted/60 dark:bg-black/20 border border-border/60">
              <p className="font-semibold text-foreground text-sm flex items-center gap-2 mb-1.5">
                <CheckCircle2 className="w-4 h-4 text-forest dark:text-sage" />
                <span>Can uniforms be customized with brand identity?</span>
              </p>
              <p className="text-muted leading-relaxed">
                Yes. We apply high-density computerized embroidery and durable colorfast printing matching your exact corporate pantone colors, along with custom piping, epaulettes, and branded neck tags.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-muted/60 dark:bg-black/20 border border-border/60">
              <p className="font-semibold text-foreground text-sm flex items-center gap-2 mb-1.5">
                <CheckCircle2 className="w-4 h-4 text-forest dark:text-sage" />
                <span>How are fabrics and sizing selected?</span>
              </p>
              <p className="text-muted leading-relaxed">
                Fabrics are tested for abrasion resistance, crease recovery, and commercial wash endurance. Sizing is offered in standardized runs (S to 5XL) or via in-person master tailor measurement sessions for leadership staff.
              </p>
            </div>
          </div>
        </div>

        {/* Corporate Workflow / Uniform Program */}
        <div className="mt-12 p-8 sm:p-10 rounded-3xl border border-border bg-surface-muted dark:bg-[#121B16] shadow-soft">
          <h3 className="font-serif text-2xl sm:text-3xl text-foreground font-normal mb-6">
            Institutional Procurement Process
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-xs font-sans">
            <div className="p-4 rounded-xl border border-border bg-surface dark:bg-[#16221D]">
              <span className="font-serif text-lg text-forest dark:text-sage block mb-1">Step 1</span>
              <p className="font-medium text-foreground">Requirement Brief</p>
              <p className="text-muted mt-1 leading-relaxed">
                Consultation on staff roles, fabric durability needs, corporate brand colors, and volume requirements.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-surface dark:bg-[#16221D]">
              <span className="font-serif text-lg text-forest dark:text-sage block mb-1">Step 2</span>
              <p className="font-medium text-foreground">Fabric & Swatch Selection</p>
              <p className="text-muted mt-1 leading-relaxed">
                Presentation of mill cloths tested for wash fastness, tensile resilience, and comfortable breathability.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-surface dark:bg-[#16221D]">
              <span className="font-serif text-lg text-forest dark:text-sage block mb-1">Step 3</span>
              <p className="font-medium text-foreground">Prototype Sampling & Sizing</p>
              <p className="text-muted mt-1 leading-relaxed">
                Sample garments produced with logo embroidery for corporate management review and size approval.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-surface dark:bg-[#16221D]">
              <span className="font-serif text-lg text-forest dark:text-sage block mb-1">Step 4</span>
              <p className="font-medium text-foreground">Wholesale Delivery</p>
              <p className="text-muted mt-1 leading-relaxed">
                Quality-inspected batch fulfillment dispatched on schedule to your workplace or institutional facility.
              </p>
            </div>
          </div>
        </div>

        {/* Embedded Corporate Quotation Enquiry Form */}
        <div className="mt-14 max-w-4xl mx-auto">
          <CorporateEnquiryForm />
        </div>
      </Section>
    </div>
  );
}
