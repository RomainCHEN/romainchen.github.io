import { Noto_Serif_SC } from 'next/font/google';

/**
 * The title face: Noto Serif SC at 900, for the Han film titles, next to the
 * site's Newsreader italic for the Latin ones. Scoped to the body by its
 * variable class and not preloaded; Google serves it in unicode-range
 * slices, so a page fetches only the slices its titles fall in.
 */
export const titleHan = Noto_Serif_SC({
  weight: '900',
  display: 'swap',
  preload: false,
  variable: '--font-tcb-han',
});
