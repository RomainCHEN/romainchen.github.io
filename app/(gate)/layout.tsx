import type { Metadata } from 'next';
import { Document, BASE_METADATA } from '@/components/Document';
import { notoSerifSC } from '@/lib/fonts';

export const metadata: Metadata = BASE_METADATA;

/**
 * The root layout for the language gate, which belongs to neither language.
 * Its document is English, and the one Chinese link carries its own `lang`.
 */
export default function GateLayout({ children }: { children: React.ReactNode }) {
  return (
    <Document lang="en" fonts={notoSerifSC.variable}>
      {children}
    </Document>
  );
}
