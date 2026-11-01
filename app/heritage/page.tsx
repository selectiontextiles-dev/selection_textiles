import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Our Heritage Since 1979 | Selection Textiles Bengaluru',
  description: 'The documented history and founder story of Selection Textiles Bengaluru since 1979.',
};

/**
 * Unified Brand Story:
 * Heritage and company history are unified at `/about`.
 * Redirects to `/about` to eliminate duplicate story pages.
 */
export default function HeritagePage() {
  redirect('/about');
}
