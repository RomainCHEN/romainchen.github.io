import { DM_Sans, Geist, Instrument_Serif, JetBrains_Mono, Noto_Serif_SC, Source_Serif_4 } from 'next/font/google';

/**
 * The Han display face, for Chinese headings and the interlinear gloss.
 *
 * Loaded on Chinese pages only: the [locale] layout puts its variable on
 * <html> when the locale is zh, and nowhere else. English pages set their few
 * Han characters in the reader's system serif (see --font-han in
 * globals.css), so they download no Han font at all. On Chinese pages Google
 * serves the family in unicode-range slices and a page fetches only the
 * slices its own characters fall in.
 *
 * Not preloaded: the only slice next/font can preload is the Latin one, and
 * this face never sets Latin, so a preload would fetch a file no glyph uses.
 */
export const notoSerifSC = Noto_Serif_SC({
  weight: '600',
  display: 'swap',
  preload: false,
  variable: '--font-noto-serif-sc',
});

/*
 * Each project's own faces. Every one is scoped to the element that carries
 * its variable class, a chapter or a case-study head, and none is preloaded:
 * a browser downloads a face only once some text on the page is set in it, so
 * a page that shows no PaperCraft never fetches Source Serif.
 */

/** PaperCraft's display serif (src/app/globals.css: --font-display). */
export const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  axes: ['opsz'],
  variable: '--font-pc-display',
});

/** PaperCraft's interface face (--font-body). */
export const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  axes: ['opsz'],
  variable: '--font-pc-ui',
});

/** Spokely's display serif (--font-serif). */
export const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
  preload: false,
  variable: '--font-sp-display',
});

/** Spokely's interface face (--font-sans). */
export const geist = Geist({
  subsets: ['latin'],
  display: 'swap',
  preload: false,
  variable: '--font-sp-ui',
});

/** The font variable classes a project's world needs, by project slug. */
export const WORLD_FONTS: Record<string, string> = {
  papercraft: `${sourceSerif.variable} ${dmSans.variable}`,
  spokely: `${instrumentSerif.variable} ${geist.variable}`,
  'grounded-transcreation': '',
  transcreation: '',
  'ielts-coach': '',
};

/*
 * The case-study replica's faces: the two the reference case pages set their
 * type in. DM Sans carries every size and both weights the layout uses, with
 * its italic for the emphasised phrase of a statement; JetBrains Mono sets the
 * few small labels. Neither is preloaded, so a visitor downloads them only
 * once some text on the page is set in them.
 */
export const ecSans = DM_Sans({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  preload: false,
  axes: ['opsz'],
  variable: '--font-ec-sans',
});

export const ecMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  preload: false,
  variable: '--font-ec-mono',
});
