import type { Metadata } from 'next';
import { Newsreader, Instrument_Sans, IBM_Plex_Mono, Noto_Serif_SC } from 'next/font/google';
import { SITE, TAGLINE } from '@/content/site';
import './globals.css';

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-newsreader',
  axes: ['opsz'],
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-instrument-sans',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-plex-mono',
});

/**
 * The Han display face, for Chinese headings and the interlinear gloss.
 *
 * One weight. Google serves the family in about a hundred unicode-range
 * slices, so a page downloads only the slices its own characters fall in, but
 * every weight doubles that, and a second weight cost the English home page
 * half a megabyte for three dozen characters.
 *
 * Not preloaded: the only slice next/font can preload is the Latin one, and
 * this face never sets Latin, so a preload would fetch a file no glyph uses.
 */
const notoSerifSC = Noto_Serif_SC({
  weight: '600',
  display: 'swap',
  preload: false,
  variable: '--font-noto-serif-sc',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} · learning tools as research objects`,
    template: `%s · ${SITE.name}`,
  },
  description: TAGLINE.en,
  authors: [{ name: SITE.name, url: SITE.url }],
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: SITE.name,
    description: TAGLINE.en,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: '/',
    languages: {
      en: '/en/',
      zh: '/zh/',
    },
  },
};

/**
 * Applied before first paint so a dark-mode visitor never sees a white flash.
 * Explicit user choice wins over the OS preference; absent a choice we follow
 * the OS and keep following it if it changes mid-session.
 *
 * It also marks the document as scripted. Everything that starts hidden and is
 * then animated in keys off `.js`, so with scripting off the page renders in
 * its final state rather than blank: a poster is uncovered, a mark is drawn,
 * the statement is up. The class is set here rather than in an effect because
 * an effect runs after first paint, which is exactly the frame that matters.
 *
 * It also sets the document language. The root layout sits above the [locale]
 * segment and never learns which locale it is rendering, so the server markup
 * carries `lang` only on the locale wrapper; the path settles it for <html>.
 */
const bootScript = `(function(){try{
var e=document.documentElement;
e.classList.add('js');
var s=localStorage.getItem('theme');
var d=window.matchMedia('(prefers-color-scheme: dark)');
var on=s==='dark'||(!s&&d.matches);
e.classList.toggle('dark',on);
e.style.colorScheme=on?'dark':'light';
e.lang=location.pathname.indexOf('/zh/')===0?'zh-Hans':'en';
if(!s&&d.addEventListener)d.addEventListener('change',function(ev){
e.classList.toggle('dark',ev.matches);
e.style.colorScheme=ev.matches?'dark':'light';});
}catch(err){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The font variables live on <html> because globals.css resolves
    // --font-display, --font-han, --font-sans and --font-mono at :root.
    // Declared on <body> they arrive one level too late, every stack built
    // from them is invalid, and the page falls back to the system font.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${instrumentSans.variable} ${plexMono.variable} ${notoSerifSC.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <meta name="text-scale" content="scale" />
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        {/* Belt and braces for the no-JavaScript case: the boot script never
            ran, so `.js` is absent and the CSS already shows the final state.
            This also covers anything driven by an observer rather than a
            class, which would otherwise stay at its start value. */}
        <noscript>
          <style>
            {'.reveal,.reveal-stagger>*{opacity:1!important;transform:none!important}' +
              '.mark-draw{stroke-dashoffset:0!important}' +
              '[data-poster-anim]{opacity:1!important;transform:none!important}'}
          </style>
        </noscript>
        {SITE.analytics.plausibleDomain ? (
          <script
            defer
            data-domain={SITE.analytics.plausibleDomain}
            src={`${SITE.analytics.plausibleHost}/js/script.js`}
          />
        ) : null}
      </head>
      <body>{children}</body>
    </html>
  );
}
