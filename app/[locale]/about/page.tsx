import type { Metadata } from 'next';
import Link from 'next/link';
import { BrandGlyph, OrgLogo } from '@/components/brand/Brand';
import '@/components/brand/brand.css';
import { Portrait } from '@/components/Portrait';
import { Reveal } from '@/components/Reveal';
import { ABOUT_BODY, ABOUT_LEDE } from '@/content/about';
import { EDUCATION, EXPERIENCE, TEACHING, WRITING_MEDIA } from '@/content/cv';
import { RESEARCH_INTERESTS, SITE, SOCIAL, UI, path } from '@/content/site';
import { LOGOS, orgLogos, platformMark } from '@/lib/brand';
import { inline } from '@/lib/inline';
import { asLocale, localeParams } from '@/lib/locale';
import type { CvEntry } from '@/content/cv';
import type { Locale } from '@/content/types';
import './about.css';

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

/** The first year in an entry's dates, for the timeline's margin. */
function year(entry: CvEntry): string {
  return entry.when.en.match(/\d{4}/)?.[0] ?? entry.when.en;
}

/**
 * One block of the body, set with a rhythm instead of as a run of equal
 * paragraphs: the opening paragraph is lifted to display size as the block's
 * pull line, and the rest follow at reading size in two columns on a wide
 * screen.
 */
function Passage({ block, locale, index }: { block: (typeof ABOUT_BODY)[number]; locale: Locale; index: number }) {
  const [first, ...rest] = block.body[locale];
  return (
    <Reveal as="section" className="canvas field about-passage">
      <div className="col-margin">
        <p className="about-passage-n font-mono text-data text-muted tnum" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </p>
      </div>
      <div className="col-wide" data-edge="canvas">
        <h2 className="font-display text-2xl leading-tight text-ink">{block.heading[locale]}</h2>
        <p className="about-pull measure-display mt-6">{inline(first)}</p>
        {rest.length > 0 ? (
          <div className="about-cols prose-body mt-8">
            {rest.map((paragraph, j) => (
              <p key={j}>{inline(paragraph)}</p>
            ))}
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}

/**
 * Experience and teaching as one timeline: the year and the institution's
 * logo in the margin, the role and what it involved in the body.
 */
function Timeline({ heading, entries, locale }: { heading: string; entries: CvEntry[]; locale: Locale }) {
  return (
    <Reveal as="section" className="canvas about-band">
      <div className="field">
        <div className="col-body">
          <h2 className="font-display text-2xl leading-tight text-ink">{heading}</h2>
        </div>
      </div>
      <ol data-edge="canvas" className="about-timeline mt-8">
        {entries.map((entry) => {
          const logo = orgLogos(entry.org?.en)[0];
          return (
            <li key={entry.title.en} className="field">
              <div className="col-margin about-timeline-when">
                <span className="font-display text-2xl text-ink tnum">{year(entry)}</span>
                {logo ? <OrgLogo logo={logo} locale={locale} size={40} /> : null}
              </div>
              <div className="col-body about-timeline-body">
                <p className="font-mono text-data text-muted tnum">{entry.when[locale]}</p>
                <h3 className="mt-1 font-display text-lg leading-snug text-ink text-pretty">
                  {entry.title[locale]}
                </h3>
                {entry.org ? (
                  <p className="mt-1 text-aux text-ink-soft text-pretty">
                    {entry.org[locale]}
                    {entry.place ? ` · ${entry.place[locale]}` : ''}
                  </p>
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
          );
        })}
      </ol>
    </Reveal>
  );
}

/** Writing and media as a row of cards: platform mark, title, readership. */
function Cards({ locale }: { locale: Locale }) {
  return (
    <Reveal as="section" className="canvas about-band">
      <div className="field">
        <div className="col-body">
          <h2 className="font-display text-2xl leading-tight text-ink">{WRITING_MEDIA.heading[locale]}</h2>
        </div>
      </div>
      <div className="field mt-8">
        <ul className="col-wide about-cards" data-edge="canvas">
          {WRITING_MEDIA.entries.map((entry) => {
            const mark = platformMark(entry.title.en, entry.org?.en);
            return (
              <li key={entry.title.en} className="about-card brand-item">
                <div className="about-card-mark">
                  {mark.logo ? <OrgLogo logo={mark.logo} locale={locale} size={40} /> : null}
                  {mark.glyph ? <BrandGlyph glyph={mark.glyph} /> : null}
                  <span className="font-mono text-data text-muted tnum">{entry.when[locale]}</span>
                </div>
                <h3 className="mt-4 font-display text-lg leading-snug text-ink text-pretty">
                  {entry.title[locale]}
                </h3>
                {entry.org ? <p className="mt-1 text-aux text-ink-soft text-pretty">{entry.org[locale]}</p> : null}
                <ul className="mt-3 space-y-2 text-base leading-relaxed text-ink-soft">
                  {entry.points[locale].map((point, i) => (
                    <li key={i} className="text-pretty">
                      {inline(point)}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </Reveal>
  );
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);
  const sspai = SOCIAL.find((s) => s.label === 'sspai');
  const [opening, ...lede] = ABOUT_LEDE[locale];
  const degree = EDUCATION.entries[0];
  // The org line names both universities, in the order of the two points.
  const schools = degree.org![locale].split(' · ');
  const schoolLogos = [LOGOS.gdufs, LOGOS.mpu];

  return (
    <>
      <header className="canvas about-hero">
        <div className="about-hero-grid">
          <div className="about-portrait">
            <Portrait alt={locale === 'en' ? 'Portrait of Zeming (Romain) Chen' : '陈泽铭的照片'} />
          </div>
          <div>
            <h1 className="text-aux text-muted">
              {UI.nav.about[locale]}
              <span className="sr-only">: {SITE.name}</span>
            </h1>
            <p className="about-opening mt-4">{inline(opening)}</p>
            <h2 className="mt-10 text-aux text-muted">{UI.interests[locale]}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {RESEARCH_INTERESTS.map((interest) => (
                <li key={interest.en} className="about-chip text-base text-ink-soft">
                  {interest[locale]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      {/* The two degrees side by side, joined by a times sign. */}
      <Reveal as="section" className="canvas about-band">
        <div className="about-degrees" data-edge="canvas">
          {degree.points[locale].map((point, i) => (
            <div key={i} className="about-degree">
              <OrgLogo logo={schoolLogos[i]} locale={locale} size={56} />
              <h2 className="mt-4 font-display text-xl leading-tight text-ink">{schools[i]}</h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft text-pretty">{inline(point)}</p>
            </div>
          ))}
          <span className="about-times font-display" aria-hidden="true">
            ×
          </span>
        </div>
        <div className="about-lede prose-body measure mt-10">
          {lede.map((paragraph, i) => (
            <p key={i}>{inline(paragraph)}</p>
          ))}
        </div>
      </Reveal>

      {ABOUT_BODY.map((block, i) => (
        <Passage key={block.heading.en} block={block} locale={locale} index={i} />
      ))}

      <Timeline
        heading={`${EXPERIENCE.heading[locale]} · ${TEACHING.heading[locale]}`}
        entries={[...EXPERIENCE.entries, ...TEACHING.entries]}
        locale={locale}
      />
      <Cards locale={locale} />

      <div className="canvas field pt-10">
        <p className="col-body flex flex-wrap gap-x-8 gap-y-3">
          {sspai ? (
            <a href={sspai.href} target="_blank" rel="noopener noreferrer" className="link-draw text-aux text-ink">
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
