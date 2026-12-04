import type { Metadata } from 'next';
import { Newsreader, Instrument_Sans, IBM_Plex_Mono } from 'next/font/google';
import { SITE } from '@/content/site';
import { statementText } from '@/lib/statement';
import '@/app/globals.css';
import '@/app/worlds.css';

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

/** Metadata every root layout starts from. */
export const BASE_METADATA: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} · learning tools as research objects`,
    template: `%s · ${SITE.name}`,
  },
  description: statementText('en'),
  authors: [{ name: SITE.name, url: SITE.url }],
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: SITE.name,
    description: statementText('en'),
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
 */
const bootScript = `(function(){try{
var e=document.documentElement;
e.classList.add('js');
var s=localStorage.getItem('theme');
var d=window.matchMedia('(prefers-color-scheme: dark)');
var on=s==='dark'||(!s&&d.matches);
e.classList.toggle('dark',on);
e.style.colorScheme=on?'dark':'light';
if(!s&&d.addEventListener)d.addEventListener('change',function(ev){
e.classList.toggle('dark',ev.matches);
e.style.colorScheme=ev.matches?'dark':'light';});
}catch(err){}})();`;

/**
 * The <html> and <body> every root layout renders.
 *
 * The site has three root layouts: the language gate, the [locale] tree and
 * the 404 document. Only the [locale] layout knows which language it renders,
 * and `lang` belongs on <html>, so each root layout owns its document and they
 * share this one. Moving between the gate and a locale is a full page load,
 * which the gate does anyway; moving between /en/ and /zh/ stays inside the
 * [locale] layout, whose <html lang> React updates with the route.
 *
 * `fonts` carries the class names of faces only some documents load: the Han
 * face on Chinese pages, a project's own faces on the pages that show it.
 */
export function Document({
  lang,
  fonts = '',
  children,
}: {
  lang: string;
  fonts?: string;
  children: React.ReactNode;
}) {
  return (
    // The font variables live on <html> because globals.css resolves
    // --font-display, --font-han, --font-sans and --font-mono at :root.
    // Declared on <body> they arrive one level too late, every stack built
    // from them is invalid, and the page falls back to the system font.
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${newsreader.variable} ${instrumentSans.variable} ${plexMono.variable} ${fonts}`.trim()}
    >
      {/* The rule expects <head> only in app/layout files; this component is
          the document every root layout renders, so it is one in all but
          location. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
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
