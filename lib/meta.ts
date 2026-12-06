import type { Metadata } from 'next';
import { SITE, path } from '@/content/site';
import type { Locale } from '@/content/types';

const OG_LOCALE: Record<Locale, string> = { en: 'en_US', zh: 'zh_CN' };

/** The page's own card, for when its link is shared. */
const SITE_CARD = { url: '/og.png', width: 2400, height: 1260, alt: SITE.name };

/**
 * The canonical address of a page, and the same page in each language, so a
 * search engine knows the two are one page in two tongues.
 */
export function alternates(locale: Locale, ...segments: string[]): NonNullable<Metadata['alternates']> {
  return {
    canonical: path(locale, ...segments),
    languages: {
      en: path('en', ...segments),
      zh: path('zh', ...segments),
      'x-default': path('en', ...segments),
    },
  };
}

/**
 * A page's own words for the card a social platform draws from its link, in
 * the page's language. A page that does not say otherwise uses the site's
 * card.
 */
export function social(
  locale: Locale,
  title: string,
  description: string,
  image?: { url: string; alt: string },
): NonNullable<Metadata['openGraph']> {
  return {
    type: 'website',
    siteName: SITE.name,
    locale: OG_LOCALE[locale],
    title,
    description,
    images: [image ?? SITE_CARD],
  };
}
