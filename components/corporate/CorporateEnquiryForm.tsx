'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { openWhatsApp, SELECTION_TEXTILES_DISPLAY_PHONE } from '@/lib/whatsapp';

export function CorporateEnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    organisationName: '',
    contactPerson: '',
    email: '',
    phone: '',
    industry: 'Corporate Offices & Sales Teams',
    estimatedQuantity: '25 – 100 sets (Department Fleet)',
    requirements: '',
  });

  const composeWhatsAppMessage = () => {
    const lines = [
      `*Selection Textiles — Corporate Uniform Quotation Request*`,
      `• *Organisation / Company:* ${formData.organisationName.trim()}`,
      `• *Contact Person:* ${formData.contactPerson.trim()}`,
      `• *Phone:* ${formData.phone.trim()}`,
      formData.email.trim() ? `• *Email:* ${formData.email.trim()}` : null,
      `• *Industry Sector:* ${formData.industry}`,
      `• *Estimated Quantity:* ${formData.estimatedQuantity}`,
      formData.requirements.trim() ? `• *Requirements / Notes:*\n${formData.requirements.trim()}` : null,
      `\nHello Selection Textiles Team, please provide a corporate quotation, fabric swatches, and customization details for our team uniforms.`,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.organisationName.trim() || !formData.contactPerson.trim() || !formData.phone.trim()) return;

    const message = composeWhatsAppMessage();
    openWhatsApp(message);
    setSubmitted(true);
  };

  return (
    <div className="p-8 sm:p-10 rounded-3xl bg-surface dark:bg-[#16221D] border border-border/80 dark:border-white/10 shadow-soft-lg">
      <div className="mb-6 pb-4 border-b border-border/60">
        <h3 className="font-serif text-2xl sm:text-3xl text-foreground font-normal">
          Request Corporate Uniform Quotation
        </h3>
        <p className="text-xs sm:text-sm text-muted font-sans mt-1">
          Share your fleet requirements below. Your quotation request will be directly sent to our Bengaluru corporate desk on WhatsApp.
        </p>
      </div>

      {submitted ? (
        <div className="p-8 rounded-2xl bg-forest/5 dark:bg-sage/10 border border-forest/20 dark:border-sage/20 text-center flex flex-col items-center animate-in fade-in duration-300">
          <div className="w-14 h-14 rounded-full bg-forest text-white dark:bg-sage dark:text-forest-dark flex items-center justify-center mb-3">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h4 className="font-serif text-2xl text-foreground font-medium">
            Quotation Request Dispatched to WhatsApp
          </h4>
          <p className="text-xs sm:text-sm text-muted font-sans mt-2 max-w-md leading-relaxed">
            Thank you, {formData.contactPerson}. Your corporate uniform requirement for <strong className="text-foreground">{formData.organisationName}</strong> has been sent to our corporate desk on WhatsApp ({SELECTION_TEXTILES_DISPLAY_PHONE}).
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md mt-6">
            <Button
              variant="primary"
              size="sm"
              onClick={() => openWhatsApp(composeWhatsAppMessage())}
              className="w-full gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white"
            >
              <MessageCircle className="w-4 h-4 fill-white text-transparent" />
              <span>Open WhatsApp Chat Again</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSubmitted(false)}
              className="w-full"
            >
              Submit Another Request
            </Button>
          </div>
          <div className="mt-5 pt-4 border-t border-border/60 text-xs font-sans text-muted">
            <span>Direct helpline: +91-86604 51300 / 080-22258982 / 080-41264992</span>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="corp-org-name" className="text-xs font-sans font-medium text-foreground">
                Organisation / Company Name *
              </label>
              <input
                id="corp-org-name"
                type="text"
                required
                value={formData.organisationName}
                onChange={(e) => setFormData({ ...formData, organisationName: e.target.value })}
                placeholder="e.g. Prestige Enterprises Ltd."
                className="h-11 px-4 text-xs bg-surface-muted border border-border rounded-xl text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/40 font-sans"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="corp-contact-person" className="text-xs font-sans font-medium text-foreground">
                Contact Person Name *
              </label>
              <input
                id="corp-contact-person"
                type="text"
                required
                value={formData.contactPerson}
                onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                placeholder="e.g. Rajesh Sharma (HR / Procurement)"
                className="h-11 px-4 text-xs bg-surface-muted border border-border rounded-xl text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/40 font-sans"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="corp-phone" className="text-xs font-sans font-medium text-foreground">
                Phone / WhatsApp Number *
              </label>
              <input
                id="corp-phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91-98765 43210"
                className="h-11 px-4 text-xs bg-surface-muted border border-border rounded-xl text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/40 font-sans"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="corp-email" className="text-xs font-sans font-medium text-foreground">
                Official Email Address
              </label>
              <input
                id="corp-email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="procurement@company.com (Optional)"
                className="h-11 px-4 text-xs bg-surface-muted border border-border rounded-xl text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/40 font-sans"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="corp-industry" className="text-xs font-sans font-medium text-foreground">
                Industry Sector
              </label>
              <select
                id="corp-industry"
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                className="h-11 px-4 text-xs bg-surface-muted border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-forest/40 font-sans"
              >
                <option value="Corporate Offices & Sales Teams">Corporate Offices & Sales Teams</option>
                <option value="Security & Facility Protection">Security & Facility Protection</option>
                <option value="Hotels, Resorts & Kitchens">Hotels, Resorts & Kitchens</option>
                <option value="Hospitals, Clinics & Labs">Hospitals, Clinics & Labs</option>
                <option value="Automotive, Mechanical & Industrial">Automotive, Mechanical & Industrial</option>
                <option value="Facility Management & Housekeeping">Facility Management & Housekeeping</option>
                <option value="Corporate Events, Sports & Teams">Corporate Events, Sports & Teams</option>
                <option value="Educational Institutions">Educational Institutions</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="corp-qty" className="text-xs font-sans font-medium text-foreground">
                Approximate Uniform Quantity
              </label>
              <select
                id="corp-qty"
                value={formData.estimatedQuantity}
                onChange={(e) => setFormData({ ...formData, estimatedQuantity: e.target.value })}
                className="h-11 px-4 text-xs bg-surface-muted border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-forest/40 font-sans"
              >
                <option value="Under 25 sets (Small Team)">Under 25 sets (Small Team)</option>
                <option value="25 – 100 sets (Department Fleet)">25 – 100 sets (Department Fleet)</option>
                <option value="100 – 500 sets (Enterprise Scale)">100 – 500 sets (Enterprise Scale)</option>
                <option value="500+ sets (Institutional Deployment)">500+ sets (Institutional Deployment)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="corp-requirements" className="text-xs font-sans font-medium text-foreground">
              Garment Types & Customization Notes
            </label>
            <textarea
              id="corp-requirements"
              rows={3}
              value={formData.requirements}
              onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
              placeholder="e.g. Formal embroidered shirts with trousers for 50 sales staff, and 20 boiler suits for workshop technicians..."
              className="p-3.5 text-xs bg-surface-muted border border-border rounded-xl text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-forest/40 resize-none font-sans"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full text-xs uppercase tracking-wider py-4 mt-2 gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold shadow-soft"
          >
            <MessageCircle className="w-4 h-4 fill-white text-transparent" />
            <span>Submit Quotation Request via WhatsApp</span>
          </Button>

          <p className="text-[11px] text-muted text-center font-sans">
            Need urgent assistance? Call our corporate desk at <a href="tel:+918660451300" className="text-forest dark:text-sage font-medium hover:underline">+91-86604 51300</a>, <a href="tel:+9108022258982" className="text-forest dark:text-sage font-medium hover:underline">080-22258982</a>, or <a href="tel:+9108041264992" className="text-forest dark:text-sage font-medium hover:underline">080-41264992</a>.
          </p>
        </form>
      )}
    </div>
  );
}
