import { OrgLogo } from '@/components/brand/Brand';
import type { L, Locale } from '@/content/types';
import { orgLogos } from '@/lib/brand';

/**
 * The institution's real emblem at the head of a row, on a light plate. A row
 * whose organisation has no emblem begins on its title: a letter standing in
 * for a logo reads as a logo that failed to load. Decoration only; the row
 * names the institution in text.
 */
export function LogoTile({ org, locale }: { org?: L<string>; title?: L<string>; locale: Locale }) {
  const logos = orgLogos(org?.en);
  if (!logos.length) return null;
  return (
    <span className="cv-tile" data-count={logos.length || undefined} data-print="hide" aria-hidden="true">
      {logos.map((logo) => (
        <OrgLogo key={logo.src} logo={logo} locale={locale} size={26} />
      ))}
    </span>
  );
}
