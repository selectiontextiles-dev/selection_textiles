/** Older and alternative addresses, sent permanently to the page that replaced them. */
const REDIRECTS = {
  '/products': '/collections',
  '/heritage': '/about',
  '/collections/fine-suits': '/collections/suits-blazers',
  '/collections/bespoke-suits': '/collections/suits-blazers',
  '/collections/tailored-blazers': '/collections/suits-blazers',
  '/collections/suits': '/collections/suits-blazers',
  '/collections/blazers': '/collections/suits-blazers',
  '/collections/mens-kurta-pyjama': '/collections/ethnics',
  '/collections/ethnic-wear': '/collections/ethnics',
  '/collections/kurta-pyjama': '/collections/ethnics',
  '/collections/weddings': '/collections/ethnics',
  '/collections/wedding-collections': '/collections/ethnics',
  '/collections/weddings-collections': '/collections/ethnics',
  '/collections/ceremonial-ethnic': '/collections/ethnics',
  '/collections/indo-western': '/collections/modi-coats-jackets',
  '/collections/indo-westerns': '/collections/modi-coats-jackets',
  '/collections/modi-coats': '/collections/modi-coats-jackets',
  '/collections/coats': '/collections/modi-coats-jackets',
  '/collections/jackets': '/collections/modi-coats-jackets',
  '/collections/coats-jackets': '/collections/modi-coats-jackets',
  '/collections/custom-tailorings': '/tailoring',
  '/collections/custom-tailoring': '/tailoring',
  '/collections/tailoring': '/tailoring',
  '/collections/regal-sherwanis': '/collections/sherwanis',
  '/collections/formal-shirts-trousers': '/collections/shirts-trousers',
  '/collections/tailored-waistcoats': '/collections/waistcoats',
  '/collections/polo-tshirts': '/collections/polo-t-shirts',
  '/collections/sportswear': '/collections/sports-wear',
  '/collections/corporate-uniforms': '/corporate',
  '/collections/corporate': '/corporate',
  '/collections/workplace-uniforms': '/corporate',
  '/collections/fabrics': '/fabrics',
  '/collections/textile-archives': '/fabrics',
  '/collections/mill-fabrics': '/fabrics',
  '/products/ramraj-traditional-silk-dhoti': '/products/traditional-silk-dhoti',
  '/products/uthayam-festive-handloom': '/products/uathayam-festive-handloom',
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  images: {
    // Every image is served from /public, so the optimizer accepts no remote hosts.
    formats: ['image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    return Object.entries(REDIRECTS).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  async headers() {
    // Repeat visits reuse photos and 3D models for a day, then refresh in the background.
    const media = {
      key: 'Cache-Control',
      value: 'public, max-age=86400, stale-while-revalidate=2592000',
    };

    return [
      { source: '/images/:path*', headers: [media] },
      { source: '/atelier/:path*', headers: [media] },
      { source: '/collections-images/:path*', headers: [media] },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
