/** Single source of truth for business details shown across the website. */
export const SITE = {
  name: 'Selection Textiles',
  url: 'https://www.selectiontextiles.com',
  founded: 1979,
  email: 'selection.textiles@gmail.com',
  mobile: { display: '+91 86604 51300', href: 'tel:+918660451300' },
  landline: { display: '080 4126 4992', href: 'tel:+918041264992' },
  mapsUrl:
    'https://maps.google.com/?q=Selection+Textiles+B.V.K.+Iyengar+Road+Bengaluru',
  hours: [
    { days: 'Mon – Sat', time: '10:30 AM – 9:00 PM' },
    { days: 'Sunday', time: '10:30 AM – 8:00 PM' },
  ],
} as const;
