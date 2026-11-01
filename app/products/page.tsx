import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Curated Collections | Selection Textiles Bengaluru',
  description: 'Explore curated garment collections, fabrics, and bespoke tailoring by Selection Textiles Bengaluru.',
};

/**
 * Unified Catalog Route:
 * Products are organized into cohesive curated categories within `/collections`.
 * Redirects to `/collections` to eliminate duplicate category browsing pages.
 */
export default function ProductsPage() {
  redirect('/collections');
}
