import type { Metadata } from 'next';
import Link from 'next/link';
import { Portrait } from '@/components/Portrait';
import { Reveal } from '@/components/Reveal';
import { ABOUT_BODY, ABOUT_LEDE } from '@/content/about';
import { EXPERIENCE, TEACHING, WRITING_MEDIA } from '@/content/cv';
import { RESEARCH_INTERESTS, SITE, SOCIAL, UI, path } from '@/content/site';
import { inline } from '@/lib/inline';
import { asLocale, localeParams } from '@/lib/locale';
import type { CvSection } from '@/content/cv';
import type { Locale } from '@/content/types';

export function generateStaticParams() {
  return localeParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  return {
    title: UI.nav.about[locale],
    description: ABOUT_LEDE[locale].join(locale === 'zh' ? '' : ' '),
    alternates: { canonical: path(locale, 'about') },
  };
}

/**
 * A run of experience, set as a chronology: the dates in the margin as data,
 * the role and what it involved in the body. On a narrow screen the date sits
 * above its entry.
 */
function Chronology({ section, locale }: { section: CvSection; locale: Locale }) {
  return (
    <Reveal as="section" className="canvas pt-16">
      <div className="field">
        <div className="col-body">
          <h2 className="font-display text-xl leading-tight text-ink sm:text-2xl">
            {section.heading[locale]}
          </h2>
        </div>
      </div>
      {/* Each entry is a row of the page grid, its dates in the margin
          column: the list spans the canvas, its text keeps the body edge. */}
      <ol data-edge="canvas" className="mt-6">
        {section.entries.map((entry) => (
          <li key={entry.title.en} className="field border-t border-rule py-6">
            <p className="col-margin font-mono text-data leading-relaxed text-muted tnum lg:pt-1">
              {entry.when[locale]}
            </p>
            <div className="col-body">
              <h3 className="font-display text-lg leading-snug text-ink text-pretty">
                {entry.title[locale]}
              </h3>
              {entry.org ? (
                <p className="mt-1 text-aux text-ink-soft text-pretty">{entry.org[locale]}</p>
              ) : null}
              {entry.points[locale].length > 0 ? (
                <ul className="prose-body measure mt-3 text-base">
                  {entry.points[locale].map((point, i) => (
                    <li key={i}>{inline(point)}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);
  const sspai = SOCIAL.find((s) => s.label === 'sspai');

  return (
    <>
      <header className="canvas pt-14 pb-6 sm:pt-20">
        <div className="field gap-y-10">
          <div className="col-margin">
            <Portrait
              alt={locale === 'en' ? 'Portrait of Zeming (Romain) Chen' : '陈泽铭的照片'}
            />
          </div>
          <div className="col-body">
            <h1 className="font-display text-3xl leading-tight text-ink sm:text-title">
              {UI.nav.about[locale]}
              <span className="sr-only">: {SITE.name}</span>
            </h1>
            <div className="prose-body measure mt-8">
              {ABOUT_LEDE[locale].map((paragraph, i) => (
                <p key={i} className={i === 0 ? 'text-lg text-ink sm:text-xl' : undefined}>
                  {inline(paragraph)}
                </p>
              ))}
            </div>

            <h2 className="mt-10 text-aux text-muted">{UI.interests[locale]}</h2>
            <ul className="mt-3 flex max-w-xl flex-wrap gap-x-5 gap-y-1.5">
              {RESEARCH_INTERESTS.map((interest) => (
                <li key={interest.en} className="text-base text-ink-soft">
                  {interest[locale]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      {ABOUT_BODY.map((block, i) => (
        <Reveal as="section" key={block.heading.en} className="canvas field py-10" delay={i * 40}>
          <div className="col-body">
            <h2 className="mb-5 font-display text-xl leading-tight text-ink sm:text-2xl">
              {block.heading[locale]}
            </h2>
            <div className="prose-body measure">
              {block.body[locale].map((paragraph, j) => (
                <p key={j}>{inline(paragraph)}</p>
              ))}
            </div>
          </div>
        </Reveal>
      ))}

      {/* Teaching and communication, kept apart from the case studies: this
          work shows range, but folding it into the research narrative would
          dilute both. */}
      <Chronology section={EXPERIENCE} locale={locale} />
      <Chronology section={TEACHING} locale={locale} />
      <Chronology section={WRITING_MEDIA} locale={locale} />

      <div className="canvas field pt-10">
        <p className="col-body flex flex-wrap gap-x-8 gap-y-3">
          {sspai ? (
            <a
              href={sspai.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw text-aux text-ink"
            >
              {locale === 'en' ? 'Read on sspai' : '在少数派阅读'} ↗
            </a>
          ) : null}
          <Link href={path(locale, 'cv')} className="link-draw text-aux text-ink">
            {locale === 'en' ? 'Full CV' : '完整简历'} →
          </Link>
        </p>
      </div>
    </>
  );
}
