'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Layers,
  MessageCircle,
  RotateCcw,
  Ruler,
  Shirt,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { isValidPhone, PHONE_ERROR } from '@/lib/phone';
import { SITE } from '@/lib/site';
import { openWhatsApp } from '@/lib/whatsapp';

const REQUIREMENTS = {
  tailoring_menswear: 'Tailoring & Menswear',
  sherwanis_occasionwear: 'Wedding & Ethnic Wear',
  fabrics_wholesale_retail: 'Fabrics (Retail / Wholesale)',
  corporate_uniforms: 'Corporate Uniforms',
  showroom_visit: 'Showroom Visit',
} as const;

type Requirement = keyof typeof REQUIREMENTS;

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  requirementType: Requirement;
  notes: string;
}

const EMPTY_FORM: FormData = {
  fullName: '',
  email: '',
  phone: '',
  requirementType: 'tailoring_menswear',
  notes: '',
};

/**
 * An explicit requirement always wins. Otherwise use what the visitor was
 * looking at; the cloth only decides when nothing else was selected, so a wool
 * suit is not filed as a fabric enquiry.
 */
function inferRequirement({
  requirement,
  subject,
  fabric,
}: {
  requirement: string;
  subject: string;
  fabric: string;
}): Requirement {
  if (Object.prototype.hasOwnProperty.call(REQUIREMENTS, requirement)) {
    return requirement as Requirement;
  }
  if (/uniform|corporate|workplace/i.test(subject)) return 'corporate_uniforms';
  if (/sherwani|achkan|wedding|occasion|kurta|dhoti|bandhgala|ethnic|modi|indo-western|ceremonial/i.test(subject)) {
    return 'sherwanis_occasionwear';
  }
  if (/showroom|visit|consultation/i.test(subject)) return 'showroom_visit';
  if (/fabric|cloth\b|textile|wholesale/i.test(subject) || (!subject.trim() && fabric)) {
    return 'fabrics_wholesale_retail';
  }
  return 'tailoring_menswear';
}

export function ContactForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read search parameters passed from pages, collections, or 3D Garment Studio
  const occasionParam = searchParams.get('occasion') || '';
  const garmentParam = searchParams.get('garment') || '';
  const itemParam = searchParams.get('item') || '';
  const collectionParam = searchParams.get('collection') || '';
  const fabricParam = searchParams.get('fabric') || '';
  const tailoringParam = searchParams.get('tailoring') || '';
  const requirementParam = searchParams.get('requirement') || '';
  const serviceParam = searchParams.get('service') || '';

  const activeItem = itemParam || garmentParam || collectionParam;
  const hasItemSelection = Boolean(
    activeItem || occasionParam || fabricParam || tailoringParam || requirementParam || serviceParam
  );

  const [submitted, setSubmitted] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const phoneInput = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);

  // Pre-fill the form from the garment, collection or fabric the visitor came from.
  useEffect(() => {
    if (!hasItemSelection) return;

    const notes = [
      activeItem && `Enquiry for: ${activeItem}`,
      garmentParam && garmentParam !== activeItem && `• Garment: ${garmentParam}`,
      collectionParam && collectionParam !== activeItem && `• Collection: ${collectionParam}`,
      fabricParam && fabricParam !== activeItem && `• Fabric / Cloth: ${fabricParam}`,
      tailoringParam && `• Tailoring: ${tailoringParam}`,
      occasionParam && `• Occasion / Event: ${occasionParam}`,
      serviceParam && `• Service Requested: ${serviceParam}`,
      '\nPlease share availability, pricing, and a good time to visit.',
    ].filter(Boolean);

    setFormData((prev) => ({
      ...prev,
      requirementType: inferRequirement({
        requirement: requirementParam,
        subject: [itemParam, garmentParam, collectionParam, occasionParam, serviceParam].join(' '),
        fabric: fabricParam,
      }),
      notes: notes.join('\n'),
    }));
  }, [
    hasItemSelection,
    activeItem,
    itemParam,
    garmentParam,
    collectionParam,
    occasionParam,
    fabricParam,
    tailoringParam,
    requirementParam,
    serviceParam,
  ]);

  const composeWhatsAppMessage = () => {
    const lines = [
      `*Selection Textiles — Showroom Enquiry*`,
      `• *Name:* ${formData.fullName.trim()}`,
      `• *Phone:* ${formData.phone.trim()}`,
      formData.email.trim() ? `• *Email:* ${formData.email.trim()}` : null,
      `• *Requirement:* ${REQUIREMENTS[formData.requirementType]}`,
      formData.notes.trim() ? `• *Details / Notes:*\n${formData.notes.trim()}` : null,
      `\nHello Selection Textiles Team, I am submitting my requirement from the website. Please assist me with fabric availability, custom tailoring consultation, and pricing.`,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim()) return;
    if (!isValidPhone(formData.phone)) {
      setPhoneError(PHONE_ERROR);
      phoneInput.current?.focus();
      return;
    }

    const message = composeWhatsAppMessage();
    openWhatsApp(message);
    setSubmitted(true);
  };

  const handleClearPreFill = () => {
    setFormData((prev) => ({
      ...prev,
      requirementType: EMPTY_FORM.requirementType,
      notes: '',
    }));
    // The selection lives in the address, so remove it from there too.
    router.replace('/contact', { scroll: false });
  };

  const handleNewEnquiry = () => {
    setFormData(EMPTY_FORM);
    setSubmitted(false);
    router.replace('/contact', { scroll: false });
  };

  return (
    <div className="bg-surface border border-border rounded-2xl p-7 sm:p-9 shadow-soft">
      {submitted ? (
        <div role="status" className="py-12 text-center flex flex-col items-center animate-in fade-in duration-300">
          <div className="w-14 h-14 rounded-full bg-forest/15 border border-forest/30 flex items-center justify-center text-forest mb-5">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl text-foreground font-normal mb-2">
            One last step: press Send in WhatsApp
          </h2>
          <p className="text-xs sm:text-sm text-muted font-sans max-w-md mb-4 leading-relaxed">
            Thank you, {formData.fullName}. We&apos;ve written your message to Selection Textiles ({SITE.mobile.display}). It reaches us once you press Send. If WhatsApp didn&apos;t open, use the button below or call us.
          </p>

          {hasItemSelection && (
            <div className="p-4 rounded-xl border border-accent/30 bg-surface-muted max-w-md text-left text-xs font-sans mb-6">
              <span className="text-[11px] uppercase tracking-wider text-accent font-medium block mb-2">
                Captured Requirement Details
              </span>
              {activeItem && <p className="text-foreground"><strong>Item / Collection:</strong> {activeItem}</p>}
              {occasionParam && <p className="text-foreground"><strong>Occasion:</strong> {occasionParam}</p>}
              {fabricParam && <p className="text-foreground"><strong>Fabric:</strong> {fabricParam}</p>}
              {tailoringParam && <p className="text-foreground"><strong>Tailoring:</strong> {tailoringParam}</p>}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md mt-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => openWhatsApp(composeWhatsAppMessage())}
              className="w-full gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white"
            >
              <MessageCircle className="w-4 h-4 fill-white text-transparent" />
              <span>Open WhatsApp</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleNewEnquiry}
              className="w-full"
            >
              Submit Another Enquiry
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-xs uppercase tracking-wider text-accent font-sans font-medium block mb-1">
                Direct Showroom Enquiry
              </span>
              <h2 className="font-serif text-2xl text-foreground font-normal">
                Send an Enquiry
              </h2>
            </div>
            {hasItemSelection && (
              <Badge variant="accent" size="sm" className="shadow-sm">
                <span>Enquiry Pre-Filled</span>
              </Badge>
            )}
          </div>

          {/* Dedicated Pre-Fill Highlight Card from selection */}
          {hasItemSelection && (
            <div className="p-4 rounded-xl border border-accent/40 bg-surface-muted/90 flex flex-col gap-2.5 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-sans uppercase tracking-wider text-accent font-medium flex items-center">
                  Selected Item & Requirement Details
                </span>
                <button
                  type="button"
                  onClick={handleClearPreFill}
                  className="text-[11px] text-muted hover:text-foreground font-sans inline-flex items-center gap-1 transition-colors"
                >
                  <RotateCcw className="w-2.5 h-2.5" />
                  <span>Clear Selection</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-sans">
                {activeItem && (
                  <div className="p-2 rounded-lg bg-surface border border-border">
                    <span className="text-[11px] uppercase tracking-wider text-muted flex items-center gap-1">
                      <Shirt className="w-3 h-3 text-accent" />
                      Item / Collection
                    </span>
                    <span className="font-medium text-foreground text-[11px] mt-0.5 block truncate" title={activeItem}>
                      {activeItem}
                    </span>
                  </div>
                )}
                {occasionParam && (
                  <div className="p-2 rounded-lg bg-surface border border-border">
                    <span className="text-[11px] uppercase tracking-wider text-muted flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-accent" />
                      Occasion
                    </span>
                    <span className="font-medium text-foreground text-[11px] mt-0.5 block truncate" title={occasionParam}>
                      {occasionParam}
                    </span>
                  </div>
                )}
                {fabricParam && (
                  <div className="p-2 rounded-lg bg-surface border border-border">
                    <span className="text-[11px] uppercase tracking-wider text-muted flex items-center gap-1">
                      <Layers className="w-3 h-3 text-accent" />
                      Fabric
                    </span>
                    <span className="font-medium text-foreground text-[11px] mt-0.5 block truncate" title={fabricParam}>
                      {fabricParam}
                    </span>
                  </div>
                )}
                {tailoringParam && (
                  <div className="p-2 rounded-lg bg-surface border border-border">
                    <span className="text-[11px] uppercase tracking-wider text-muted flex items-center gap-1">
                      <Ruler className="w-3 h-3 text-accent" />
                      Tailoring
                    </span>
                    <span className="font-medium text-foreground text-[11px] mt-0.5 block truncate" title={tailoringParam}>
                      {tailoringParam}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-[11px] text-muted pt-1">
                <span>The details below have been pre-filled for your enquiry.</span>
                <Link href="/collections" className="text-accent hover:underline inline-flex items-center gap-0.5">
                  <span>Explore Collections</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-full-name" className="text-xs text-foreground font-sans font-medium">
                Full Name *
              </label>
              <input
                id="contact-full-name"
                type="text"
                autoComplete="name"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="e.g. Ramesh Kumar"
                className="h-11 px-4 text-xs bg-surface-muted border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-phone" className="text-xs text-foreground font-sans font-medium">
                Phone Number *
              </label>
              <input
                id="contact-phone"
                ref={phoneInput}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                aria-invalid={Boolean(phoneError)}
                aria-describedby={phoneError ? 'contact-phone-error' : undefined}
                value={formData.phone}
                onChange={(e) => {
                  setPhoneError('');
                  setFormData({ ...formData, phone: e.target.value });
                }}
                placeholder="e.g. 98765 43210"
                className="h-11 px-4 text-xs bg-surface-muted border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
              />
              {phoneError && (
                <p id="contact-phone-error" role="alert" className="text-xs font-medium text-red-700">
                  {phoneError}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-email" className="text-xs text-foreground font-sans font-medium">
                Email Address (optional)
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="yourname@domain.com"
                className="h-11 px-4 text-xs bg-surface-muted border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-req-type" className="text-xs text-foreground font-sans font-medium">
                Primary Area of Requirement
              </label>
              <select
                id="contact-req-type"
                value={formData.requirementType}
                onChange={(e) =>
                  setFormData({ ...formData, requirementType: e.target.value as Requirement })
                }
                className="h-11 px-3 text-xs bg-surface-muted border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
              >
                {Object.entries(REQUIREMENTS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-notes" className="text-xs text-foreground font-sans font-medium flex items-center justify-between">
              <span>Requirement Details</span>
              {hasItemSelection && (
                <span className="text-[11px] text-accent font-normal">Pre-filled with your selections</span>
              )}
            </label>
            <textarea
              id="contact-notes"
              rows={4}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Provide details about your tailoring requirement, fabric preference, or corporate uniform inquiry..."
              className="p-4 text-xs bg-surface-muted border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none font-sans"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full text-xs uppercase tracking-widest-editorial py-4 mt-2 gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white shadow-soft"
          >
            <MessageCircle className="w-4 h-4 fill-white text-transparent" />
            <span>{hasItemSelection ? 'Send Enquiry via WhatsApp' : 'Send Enquiry via WhatsApp'}</span>
          </Button>
        </form>
      )}
    </div>
  );
}
