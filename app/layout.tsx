import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import '@/styles/globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WhatsAppButton } from '@/components/layout/whatsapp-button';
import { SITE } from '@/lib/site';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.name,
    template: `%s | ${SITE.name}`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  authors: [{ name: SITE.name }],
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'ClothingStore',
  '@id': `${SITE.url}/#store`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/images/Logo/Logo.png`,
  image: `${SITE.url}/images/pages/showroom-hero.webp`,
  description:
    'Heritage textile showroom, bespoke menswear tailoring, wedding occasionwear, and corporate uniform supplier in Chickpet, Bengaluru since 1979.',
  foundingDate: '1979',
  telephone: ['+918660451300', '+918041264992'],
  hasMap: SITE.mapsUrl,
  email: SITE.email,
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '#16-17, D. Rangaiah Complex, B.V.K. Iyengar Road, Chickpet',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560053',
    addressCountry: 'IN',
  },
  areaServed: ['Chickpet', 'Bengaluru', 'Bangalore', 'Karnataka', 'India'],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:30',
      closes: '21:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday'],
      opens: '10:30',
      closes: '20:00',
    },
  ],
  sameAs: [
    'https://www.instagram.com/selectiontextiles/',
    'https://www.youtube.com/@selectiontextiles3278',
  ],
};

export const viewport: Viewport = {
  themeColor: '#FAF9F5',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={manrope.variable}
    >
      <body className="font-sans antialiased bg-background text-foreground min-h-screen flex flex-col selection:bg-accent selection:text-accent-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
