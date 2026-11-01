'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  X,
  MessageCircle,
  Phone,
  MapPin,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { Modal } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { openWhatsApp, SELECTION_TEXTILES_DISPLAY_PHONE } from '@/lib/whatsapp';

export interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCategory?: string;
}

const CATEGORY_OPTIONS = [
  'Fabrics (Raymond, Linen Club, Mill Cottons, Silks)',
  'Fine Suits & Bespoke Western Tailoring',
  'Ethnics (Kurta Pyjama, Sherwanis, Dhotis)',
  'Indo Westerns & Modi Coats',
  'Custom Made-to-Measure Tailoring',
  'Corporate Uniforms (Bulk Quotation across 11 Sectors)',
  'Showroom Consultation & Cloth Bench Visit',
];

export function EnquiryModal({
  isOpen,
  onClose,
  defaultCategory,
}: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(
    defaultCategory || CATEGORY_OPTIONS[0]
  );
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const composeWhatsAppMessage = () => {
    const textLines = [
      `*Selection Textiles — Direct Showroom Enquiry*`,
      `• *Name:* ${name.trim() || 'Valued Client'}`,
      phone.trim() ? `• *Contact:* ${phone.trim()}` : '',
      email.trim() ? `• *Email:* ${email.trim()}` : '',
      `• *Category of Interest:* ${category}`,
      notes.trim() ? `• *Details:* ${notes.trim()}` : '',
      `\nHello Selection Textiles Team, please assist me with swatches, bespoke pricing, and consultation scheduling.`,
    ].filter(Boolean);

    return textLines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    setIsSubmitting(true);
    const message = composeWhatsAppMessage();
    openWhatsApp(message);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 300);
  };

  const handleWhatsAppChat = () => {
    const message = composeWhatsAppMessage();
    openWhatsApp(message);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setSubmitted(false);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="lg"
      title={undefined}
      description={undefined}
    >
      <div className="relative">
        {submitted ? (
          /* Success Screen */
          <div className="py-8 px-2 sm:px-6 text-center flex flex-col items-center animate-in fade-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-forest/10 border-2 border-forest/30 flex items-center justify-center text-forest mb-4">
              <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
            </div>

            <span className="text-[11px] uppercase tracking-widest text-forest font-semibold">
              Enquiry Dispatched to WhatsApp
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-foreground font-normal mt-1">
              Thank You, {name || 'Valued Client'}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-muted-foreground font-sans max-w-md leading-relaxed">
              Your enquiry has been routed directly to Selection Textiles on WhatsApp ({SELECTION_TEXTILES_DISPLAY_PHONE}).
              Our master cutter and showroom consultation team will connect with you promptly.
            </p>

            <div className="my-6 p-4 rounded-xl bg-surface-muted border border-border w-full max-w-md text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-muted">Category:</span>
                <span className="font-medium text-foreground text-right">{category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Turnaround:</span>
                <span className="font-medium text-forest">Within 2 to 4 Business Hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Direct Desk:</span>
                <span className="font-medium text-foreground">{SELECTION_TEXTILES_DISPLAY_PHONE}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md">
              <Button
                variant="primary"
                onClick={handleWhatsAppChat}
                className="w-full gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Open WhatsApp Chat Again</span>
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  handleReset();
                  onClose();
                }}
                className="w-full"
              >
                Close Window
              </Button>
            </div>
          </div>
        ) : (
          /* Active Form */
          <div>
            {/* Header info */}
            <div className="mb-5 pb-4 border-b border-border/70 pr-8">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-forest/10 border border-forest/20 text-forest text-[10px] uppercase tracking-wider font-semibold mb-2">
                <Sparkles className="w-3 h-3" />
                <span>Showroom &amp; Bespoke Consultation</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-foreground font-normal tracking-tight">
                Direct Selection Enquiry
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground font-sans">
                Tell us about your fabric meterage, bespoke tailoring, or institutional corporate uniform needs. Submits directly to our showroom WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Category Selector */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5 font-sans">
                  Requirement Type <span className="text-rose-500">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-border bg-surface text-foreground text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-forest/50 transition-all font-sans cursor-pointer"
                >
                  {CATEGORY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Name & Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5 font-sans">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-border bg-surface text-foreground placeholder:text-muted text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-forest/50 transition-all font-sans"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5 font-sans">
                    Phone / WhatsApp <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      placeholder="98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-11 pl-12 pr-3.5 rounded-xl border border-border bg-surface text-foreground placeholder:text-muted text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-forest/50 transition-all font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Email (Optional) */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5 font-sans">
                  Email Address <span className="text-muted text-[10px] normal-case">(Optional)</span>
                </label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-border bg-surface text-foreground placeholder:text-muted text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-forest/50 transition-all font-sans"
                />
              </div>

              {/* Message / Details */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-foreground mb-1.5 font-sans">
                  Specific Requirements / Occasion Details
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Inquiring for Raymond wool swatches / Need 3 bespoke wedding suits / Looking for quotation on 100 corporate polo shirts..."
                  className="w-full p-3 rounded-xl border border-border bg-surface text-foreground placeholder:text-muted text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-forest/50 transition-all font-sans resize-none"
                />
              </div>

              {/* Showroom Contact Strip */}
              <div className="py-2.5 px-3 rounded-xl bg-surface-muted border border-border/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground font-sans">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-forest shrink-0" />
                  <span>B.V.K. Iyengar Road, Bengaluru – 560053</span>
                </span>
                <span className="flex items-center gap-1.5 font-medium text-foreground">
                  <Phone className="w-3.5 h-3.5 text-forest shrink-0" />
                  <a href={`tel:${SELECTION_TEXTILES_DISPLAY_PHONE}`} className="hover:text-forest transition-colors">
                    {SELECTION_TEXTILES_DISPLAY_PHONE}
                  </a>
                </span>
              </div>

              {/* Actions */}
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting}
                  className="w-full h-12 gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs uppercase tracking-wider font-semibold shadow-soft"
                >
                  <MessageCircle className="w-4 h-4 fill-white text-transparent" />
                  <span>{isSubmitting ? 'Opening WhatsApp...' : 'Submit Enquiry via WhatsApp'}</span>
                </Button>
              </div>

              {/* Link to Full Contact Page */}
              <div className="text-center pt-1">
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-1 text-[11px] text-muted hover:text-forest transition-colors font-sans"
                >
                  <span>Need full showroom directions or location map? Visit full Contact Page</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </form>
          </div>
        )}
      </div>
    </Modal>
  );
}
