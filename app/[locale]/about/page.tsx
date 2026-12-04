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
 * One block of the body across the full canvas: the number, heading and pull
 * line on the left half, the rest of the passage at reading size on the right.
 */
function Passage({ block, locale, index }: { block: (typeof ABOUT_BODY)[number]; locale: Locale; index: number }) {
  const [first, ...rest] = block.body[locale];
  return (
    <Reveal as="section" className="canvas about-passage">
      <div className="about-split" data-edge="canvas">
        <div>
          <p className="font-mono text-data text-muted tnum" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </p>
          <h2 className="mt-3 font-display text-2xl leading-tight text-ink">{block.heading[locale]}</h2>
          <p className="about-pull mt-6">{inline(first)}</p>
        </div>
        {rest.length > 0 ? (
          <div className="about-rest prose-body">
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
 * Experience and teaching as one timeline across the canvas: the year and
 * the institution's logo, then the role, then what it involved.
 */
function Timeline({ heading, entries, locale }: { heading: string; entries: CvEntry[]; locale: Locale }) {
  return (
    <Reveal as="section" className="canvas about-band">
      <h2 className="font-display text-2xl leading-tight text-ink">{heading}</h2>
      <ol data-edge="canvas" className="about-timeline mt-8">
        {entries.map((entry) => {
          const logo = orgLogos(entry.org?.en)[0];
          return (
            <li key={entry.title.en}>
              <div className="about-timeline-when">
                <span className="font-display text-2xl text-ink tnum">{year(entry)}</span>
                {logo ? <OrgLogo logo={logo} locale={locale} size={40} /> : null}
              </div>
              <div>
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
              </div>
              {entry.points[locale].length > 0 ? (
                <ul className="prose-body text-base">
                  {entry.points[locale].map((point, i) => (
                    <li key={i}>{inline(point)}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ol>
    </Reveal>
  );
}

/** Writing and media as a row of cards across the canvas: platform mark, title, readership. */
function Cards({ locale }: { locale: Locale }) {
  return (
    <Reveal as="section" className="canvas about-band">
      <h2 className="font-display text-2xl leading-tight text-ink">{WRITING_MEDIA.heading[locale]}</h2>
      <ul className="about-cards mt-8" data-edge="canvas">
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
            <div className="about-lede prose-body mt-6">
              {lede.map((paragraph, i) => (
                <p key={i}>{inline(paragraph)}</p>
              ))}
            </div>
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

      <div className="canvas pt-10">
        <p className="flex flex-wrap gap-x-8 gap-y-3">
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
