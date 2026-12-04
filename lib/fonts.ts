import { Noto_Serif_SC } from 'next/font/google';

/**
 * The Han display face, for Chinese headings and the interlinear gloss.
 *
 * One weight. Google serves the family in about a hundred unicode-range
 * slices, so a page downloads only the slices its own characters fall in, but
 * every weight doubles that.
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
