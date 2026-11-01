/**
 * WhatsApp Integration Utilities for Selection Textiles
 * All customer enquiry and consultation forms submit directly to the showroom WhatsApp number.
 */

export const SELECTION_TEXTILES_WHATSAPP_NUMBER = '918660451300';
export const SELECTION_TEXTILES_DISPLAY_PHONE = '+91-86604 51300';

export function getWhatsAppUrl(message: string, phoneNumber = SELECTION_TEXTILES_WHATSAPP_NUMBER): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message.trim())}`;
}

export function openWhatsApp(message: string, phoneNumber = SELECTION_TEXTILES_WHATSAPP_NUMBER): void {
  const url = getWhatsAppUrl(message, phoneNumber);
  if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
