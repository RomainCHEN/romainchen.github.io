import { OrgLogo } from '@/components/brand/Brand';
import type { Locale } from '@/content/types';
import { orgLogos } from '@/lib/brand';

/**
 * The square at the head of a CV row: the institution's logo on a light
 * plate, or, for an entry with no institution behind it, the first letter of
 * its English title as a quiet monogram. Decoration only; the row names the
 * institution in text.
 */
export function LogoTile({ orgEn, title, locale }: { orgEn?: string; title: string; locale: Locale }) {
  const logos = orgLogos(orgEn);
  return (
    <span className="cv-tile" data-count={logos.length || undefined} data-print="hide" aria-hidden="true">
      {logos.length ? (
        logos.map((logo) => <OrgLogo key={logo.src} logo={logo} locale={locale} size={26} />)
      ) : (
        <span className="cv-tile-letter">{title.replace(/[^A-Za-z]/g, '').charAt(0)}</span>
      )}
    </span>
  );
}
