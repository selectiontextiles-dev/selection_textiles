import React, { Suspense } from 'react';
import { ArrowUpRight, Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';
import { PageHero } from '@/components/layout/page-hero';
import { Section } from '@/components/layout/section';
import { pageMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Contact & Store Hours in Chickpet, Bengaluru',
  description:
    'Visit Selection Textiles at 16-17 D. Rangaiah Complex, B.V.K. Iyengar Road, Bengaluru 560053. Call +91 86604 51300 or send a WhatsApp enquiry. Open all week.',
  path: '/contact',
  image: '/images/pages/contact-hero.webp',
});

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <PageHero
        title="Contact & Enquiries"
        subtitle="Connect with us for textile retail, wholesale cloth, bespoke tailoring, or corporate uniform enquiries."
        image="/images/pages/contact-hero.webp"
        imageAlt="Contact Selection Textiles Bengaluru"
      />

      {/* Main Grid: Details + Contact Form */}
      <Section variant="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <h2 className="font-serif text-3xl text-foreground font-normal">
                Selection Textiles
              </h2>
              <p className="text-xs sm:text-sm text-muted font-sans mt-3 leading-relaxed">
                Textile retailer, wholesaler, and uniform supplier located in the heart of Bengaluru&apos;s historic commercial district.
              </p>
            </div>

            <div className="flex flex-col gap-5 pt-5 border-t border-border text-sm font-sans">
              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Showroom & Registered Address</p>
                  <p className="text-muted leading-relaxed mt-0.5">
                    #16-17, &ldquo;D.Rangaiah Complex&rdquo;,<br />
                    B.V.K. Iyengar Road,<br />
                    Bengaluru – 560053, Karnataka, India
                  </p>
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-9 text-accent hover:underline text-sm font-medium mt-1"
                  >
                    <Navigation className="w-3 h-3" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              {/* Phone & Landline */}
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Telephone Contact</p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4">
                    <a
                      href={SITE.mobile.href}
                      className="inline-flex min-h-9 items-center gap-1 text-accent text-sm font-medium hover:underline"
                    >
                      <span>{SITE.mobile.display}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                    <a
                      href={SITE.landline.href}
                      className="inline-flex min-h-9 items-center gap-1 text-accent text-sm font-medium hover:underline"
                    >
                      <span>{SITE.landline.display}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Emails */}
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Email Addresses</p>
                  <p className="text-muted mt-0.5">{SITE.email}</p>
                  <p className="text-muted">info@selectiontextiles.com</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex min-h-9 items-center gap-1 text-accent text-sm font-medium hover:underline mt-2"
                  >
                    <span>Send Email</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 text-sm">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <div>
                <p className="font-medium text-foreground">Showroom Hours</p>
                <dl className="mt-1 grid grid-cols-[auto_auto] gap-x-5 gap-y-0.5 text-muted">
                  {SITE.hours.map(({ days, time }) => (
                    <React.Fragment key={days}>
                      <dt>{days}</dt>
                      <dd>{time}</dd>
                    </React.Fragment>
                  ))}
                </dl>
              </div>
            </div>

            {/* Quick CTAs */}
            <div className="p-5 rounded-xl border border-border bg-surface-muted flex flex-col gap-3">
              <span className="text-[11px] font-sans uppercase tracking-wider text-accent font-medium">
                Direct Actions
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <a
                  href={SITE.mobile.href}
                  className="p-2.5 rounded-lg border border-border bg-surface text-center font-medium hover:border-accent transition-colors"
                >
                  Call Now
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="p-2.5 rounded-lg border border-border bg-surface text-center font-medium hover:border-accent transition-colors"
                >
                  Email Us
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column with Suspense */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="bg-surface border border-border rounded-2xl p-8 shadow-soft text-center py-16">
                  <div className="w-8 h-8 rounded-full border-2 border-border border-t-accent animate-spin mx-auto mb-3" />
                  <p className="text-xs text-muted font-sans">Loading enquiry form...</p>
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </Section>

      {/* Big Google Maps Location Embed */}
      <Section
        id="showroom-map"
        variant="surface"
        hasTopDivider
        containerSize="wide"
        title="Find Us on Google Maps"
        description="Visit our landmark showroom on B.V.K. Iyengar Road in Bengaluru. Experience the suiting, shirting, and bespoke cuts in person."
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5 rounded-xl border border-border bg-background">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-accent" />
              </div>
              <div className="text-xs font-sans">
                <p className="font-medium text-foreground">Selection Textiles Showroom</p>
                <p className="text-muted">#16-17, &ldquo;D.Rangaiah Complex&rdquo;, B.V.K. Iyengar Road, Bengaluru – 560053</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-accent-foreground text-xs font-sans font-medium hover:bg-accent/90 transition-colors shadow-soft"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3 h-3 ml-0.5" />
              </a>
              <a
                href={SITE.mobile.href}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border bg-surface text-xs font-sans font-medium text-foreground hover:bg-surface-muted transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-accent" />
                <span>Call Showroom</span>
              </a>
            </div>
          </div>

          {/* Big Map Container */}
          <div className="w-full h-[450px] sm:h-[520px] md:h-[580px] rounded-2xl overflow-hidden border border-border shadow-soft bg-surface-muted relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0209278979396!2d77.57363947934569!3d12.97051260000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16091ff8a12b%3A0xa583cf6f3e4bf80d!2sSelection%20Textiles!5e0!3m2!1sen!2sin!4v1790444284127!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Selection Textiles Bengaluru Showroom Map"
              className="w-full h-full"
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
