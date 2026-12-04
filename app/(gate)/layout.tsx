import type { Metadata } from 'next';
import { Document, BASE_METADATA } from '@/components/Document';

export const metadata: Metadata = BASE_METADATA;

/**
 * The root layout for the language gate, which belongs to neither language.
 * Its document is English, and the one Chinese link carries its own `lang`
 * and sets in the system serif.
 */
export default function GateLayout({ children }: { children: React.ReactNode }) {
  return <Document lang="en">{children}</Document>;
}
