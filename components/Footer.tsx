import Link from 'next/link';
import { CopyEmail } from './CopyEmail';
import { SITE, SOCIAL, UI, path } from '@/content/site';
import type { Locale } from '@/content/types';

/**
 * The foot of every page, and the end of the reading.
 *
 * One line, set large, asks the reader to write; the address follows with a
 * button that copies it, because the address is the one thing on the site a
 * reader might actually want to take away. Then the links out, quietly.
 *
 * The home page ends with its own invitation (the close in
 * app/[locale]/page.tsx), so there the footer starts at the links.
 */
export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer mt-32 border-t border-rule pt-16 pb-14 sm:pt-20">
      <div className="canvas">
        <div className="footer-invite">
          <p className="font-display text-2xl font-light text-ink sm:text-3xl lg:text-title">
            {UI.contactInvite[locale]}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={`mailto:${SITE.email}`}
              className="link-draw font-display text-xl font-light text-ink-soft sm:text-2xl"
            >
              {SITE.email}
            </a>
            <CopyEmail email={SITE.email} locale={locale} />
          </div>
        </div>

        <div className="footer-links mt-14 flex flex-wrap items-baseline gap-x-8 gap-y-3 border-t border-rule pt-6">
          {SOCIAL.map((s) => (
            <a
              key={s.href}
              href={s.href}
              rel="me noopener noreferrer"
              target="_blank"
              className="tint text-aux text-ink-soft hover:text-ink"
            >
              <span className="link-draw">{s.label}</span>
            </a>
          ))}
          <span aria-hidden="true" className="hidden h-4 w-px bg-rule sm:block" />
          <Link href={path(locale, 'work')} className="tint text-aux text-ink-soft hover:text-ink">
            <span className="link-draw">{UI.nav.work[locale]}</span>
          </Link>
          <Link href={path(locale, 'about')} className="tint text-aux text-ink-soft hover:text-ink">
            <span className="link-draw">{UI.nav.about[locale]}</span>
          </Link>
          <Link href={path(locale, 'cv')} className="tint text-aux text-ink-soft hover:text-ink">
            <span className="link-draw">{UI.nav.cv[locale]}</span>
          </Link>
        </div>

        <p className="mt-8 text-aux text-muted">
          © {year} {SITE.name} · {SITE.nameZh}
        </p>
      </div>
    </footer>
  );
}
