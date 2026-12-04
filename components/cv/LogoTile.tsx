import { OrgLogo } from '@/components/brand/Brand';
import type { L, Locale } from '@/content/types';
import { orgLogos } from '@/lib/brand';

const HAN = /[一-鿿]/;

/**
 * The monogram for an entry with no logo. English takes the first letter of
 * the English title; Chinese takes the first Han character of the Chinese
 * institution name, or of the Chinese title when no institution is named.
 */
function monogram(org: L<string> | undefined, title: L<string>, locale: Locale): string {
  if (locale === 'en') return title.en.replace(/[^A-Za-z]/g, '').charAt(0);
  const source = org?.zh ?? title.zh;
  const han = source.match(HAN);
  if (!han) throw new Error(`No Han character for a monogram in "${source}"`);
  return han[0];
}

/**
 * The square at the head of a CV row: the institution's logo on a light
 * plate, or, for an entry with no logo, a quiet monogram in the page's
 * language. Decoration only; the row names the institution in text.
 */
export function LogoTile({ org, title, locale }: { org?: L<string>; title: L<string>; locale: Locale }) {
  const logos = orgLogos(org?.en);
  return (
    <span className="cv-tile" data-count={logos.length || undefined} data-print="hide" aria-hidden="true">
      {logos.length ? (
        logos.map((logo) => <OrgLogo key={logo.src} logo={logo} locale={locale} size={26} />)
      ) : (
        <span className="cv-tile-letter" lang={locale === 'zh' ? 'zh-Hans' : undefined}>
          {monogram(org, title, locale)}
        </span>
      )}
    </span>
  );
}
