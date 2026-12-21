import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import '@/styles/globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll-provider';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://selectiontextiles.com'),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'Selection Textiles | Best Clothing, Wedding Wear & Corporate Uniforms in Chickpet, Bengaluru',
    template: '%s | Selection Textiles Chickpet, Bengaluru',
  },
  description:
    'Established 1979 on B.V.K. Iyengar Road, Chickpet, Bengaluru. Rated 5.0★ for bespoke suits, wedding sherwanis, ethnic wear, mill fabrics, and corporate uniforms in Bangalore.',
  keywords: [
    'Selection Textiles',
    'Selection Textiles Chickpet',
    'Selection Textiles Bengaluru',
    'best clothing in Chickpet',
    'best menswear in Chickpet',
    'best wedding wear in Chickpet',
    'best wedding wear in Bangalore',
    'best corporate uniforms in Bangalore',
    'corporate uniform supplier Chickpet',
    'best tailor in Chickpet Bengaluru',
    'B.V.K. Iyengar Road Textiles',
    'Bespoke Tailoring Bengaluru',
    'Wholesale Textiles Bengaluru',
    'Suiting and Shirting Bangalore',
    'Wedding Sherwanis Chickpet',
    'Ethnics and Kurta Pyjama Bangalore',
    'Made-to-Measure Suits Bengaluru',
    'Corporate Uniforms India',
  ],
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
  icons: {
    icon: [
      { url: '/images/Logo/favicon.png', sizes: 'any' },
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    shortcut: '/images/Logo/favicon.png',
    apple: '/images/Logo/favicon.png',
  },
  authors: [{ name: 'Selection Textiles' }],
  openGraph: {
    title: 'Selection Textiles | Best Clothing, Wedding & Corporate Uniforms in Chickpet, Bengaluru',
    description:
      'Est. 1979 in Chickpet, Bengaluru. Rated 5.0★ for bespoke tailoring, wedding collections, fine fabrics, and corporate uniforms.',
    url: 'https://selectiontextiles.com',
    siteName: 'Selection Textiles',
    images: [
      {
        url: '/images/Logo/Logo.png',
        width: 2067,
        height: 761,
        alt: 'Selection Textiles — Chickpet, Bengaluru',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Selection Textiles | Chickpet, Bengaluru Est. 1979',
    description:
      'Best clothing, wedding occasionwear, mill fabrics, bespoke tailoring, and corporate uniforms in Chickpet, Bangalore.',
    images: ['/images/Logo/Logo.png'],
  },
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'ClothingStore',
  name: 'Selection Textiles',
  url: 'https://selectiontextiles.com',
  logo: 'https://selectiontextiles.com/images/Logo/Logo.png',
  image: 'https://selectiontextiles.com/images/Logo/Logo.png',
  description:
    'Heritage textile showroom, bespoke menswear tailoring, wedding occasionwear, and corporate uniform supplier in Chickpet, Bengaluru since 1979.',
  foundingDate: '1979',
  telephone: '+91-8660451300',
  email: 'selection.textiles@gmail.com',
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
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    bestRating: '5',
    reviewCount: '20',
  },
  sameAs: [
    'https://www.instagram.com/selectiontextiles?utm_source=qr&knvt=NXMwNGdtd211aHIw',
    'https://www.facebook.com/share/1E52DqL5Rw/',
    'https://youtube.com/@selectiontextiles3278?si=WKREurPqYqaeESVC',
    'https://www.linkedin.com/in/subramani-nakode-4a19aa143?utm_source=share_via&utm_content=profile&utm_medium=member_android',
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
          <SmoothScrollProvider>
            <a className="skip-link" href="#main-content">Skip to content</a>
            <Header />
            <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
            <Footer />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
