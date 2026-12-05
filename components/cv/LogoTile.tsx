import { OrgLogo } from '@/components/brand/Brand';
import type { L, Locale } from '@/content/types';
import { orgLogos } from '@/lib/brand';

/**
 * The emblems of the two universities at the head of the CV's education row,
 * on a light plate. The only marks a CV row carries: a letter standing in for
 * a logo reads as a logo that failed to load, so every other row begins on
 * its title.
 */
export function LogoTile({ org, locale }: { org: L<string>; locale: Locale }) {
  const logos = orgLogos(org.en);
  if (logos.length !== 2) throw new Error(`Expected two emblems for "${org.en}"`);
  return (
    <span className="cv-tile" data-print="hide" aria-hidden="true">
      {logos.map((logo) => (
        <OrgLogo key={logo.src} logo={logo} locale={locale} size={26} />
      ))}
    </span>
  );
}
