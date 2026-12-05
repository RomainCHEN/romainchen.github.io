import type { Glyph, Logo } from '@/lib/brand';
import type { Locale } from '@/content/types';

/**
 * A technology's mark beside its name: ink by default, its brand colour on
 * hover and focus of the item it sits in (brand.css). The name is always
 * written out next to it; the mark is decoration.
 */
export function BrandGlyph({ glyph }: { glyph: Glyph }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      className="brand-glyph"
      style={{ '--brand': glyph.hex, '--glyph-scale': glyph.scale ?? 1 } as React.CSSProperties}
    >
      <path d={glyph.path} />
    </svg>
  );
}

/**
 * An institution's logo in its own colours, at a fixed height. A raster logo
 * is never drawn taller than half its pixel height, so it stays sharp on a
 * high-density screen, as lib/figure.ts holds every other image.
 */
export function OrgLogo({ logo, locale, size = 48 }: { logo: Logo; locale: Locale; size?: number }) {
  const height = logo.src.endsWith('.svg') ? size : Math.min(size, Math.floor(logo.h / 2));
  return (
    // A plain img: the files are small SVGs and fixed-height marks, which
    // next/image's responsive sizing adds nothing to.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logo.src}
      alt={logo.alt[locale]}
      width={Math.round((logo.w / logo.h) * height)}
      height={height}
      className="brand-logo"
      data-print="hide"
    />
  );
}
