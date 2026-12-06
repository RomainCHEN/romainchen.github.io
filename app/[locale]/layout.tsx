import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Document, BASE_METADATA } from '@/components/Document';
import { Masthead } from '@/components/Masthead';
import { Footer } from '@/components/Footer';
import { UI } from '@/content/site';
import { notoSerifSC } from '@/lib/fonts';
import { asLocale, isLocale, localeParams, HTML_LANG } from '@/lib/locale';

export const metadata: Metadata = BASE_METADATA;

export function generateStaticParams() {
  return localeParams();
}

/**
 * The root layout for every page that has a language. It renders <html> itself
 * so the document's `lang` is the page's language in the server markup and
 * after every client-side move between /en/ and /zh/.
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = asLocale(raw);

  return (
    <Document lang={HTML_LANG[locale]} fonts={locale === 'zh' ? notoSerifSC.variable : ''}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-paper"
      >
        {UI.skipToContent[locale]}
      </a>
      <Masthead locale={locale} />
      {/* Focusable, so the skip link's move to the content is one a keyboard
          and a screen reader both follow. */}
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer locale={locale} />
    </Document>
  );
}
