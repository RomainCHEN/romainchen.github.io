import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BrandGlyph, OrgLogo } from '@/components/brand/Brand';
import '@/components/brand/brand.css';
import { Disclosure } from '@/components/about/Disclosure';
import { PassageTabs } from '@/components/about/PassageTabs';
import { Entry } from '@/components/cv/Entry';
import { LogoTile } from '@/components/cv/LogoTile';
import '@/components/cv/cv.css';
import { Reveal } from '@/components/Reveal';
import { ABOUT_BODY, ABOUT_LEDE } from '@/content/about';
import { EDUCATION, EXPERIENCE, TEACHING, WRITING_MEDIA } from '@/content/cv';
import { RESEARCH_INTERESTS, ROLE_LINE, SITE, SOCIAL, UI, path } from '@/content/site';
import { LOGOS, platformMark } from '@/lib/brand';
import { inline } from '@/lib/inline';
import { asLocale, localeParams } from '@/lib/locale';
import { alternates, social } from '@/lib/meta';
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
  const description = ABOUT_LEDE[locale].join(locale === 'zh' ? '' : ' ');
  return {
    title: UI.nav.about[locale],
    description,
    alternates: alternates(locale, 'about'),
    openGraph: social(locale, `${UI.nav.about[locale]} · ${SITE.name}`, description),
  };
}

const T = {
  more: { en: 'Read more', zh: '读全文' },
  less: { en: 'Show less', zh: '收起' },
  courses: { en: 'Courses', zh: '课程' },
  coursesLess: { en: 'Hide courses', zh: '收起课程' },
  details: { en: 'Details', zh: '详情' },
  body: { en: 'What I work on', zh: '我在做什么' },
};

/** The first year in an entry's dates, for the timeline's margin. */
function year(entry: CvEntry): string {
  return entry.when?.en.match(/\d{4}/)?.[0] ?? entry.when?.en ?? '';
}

/**
 * The two degree names, read out of the education entry's title, in the
 * order of its two points ("…: Translation Studies and Computer Science",
 * "翻译学 + 计算机科学 双学士学位（本科）").
 */
function degreeNames(locale: Locale): [string, string] {
  const title = EDUCATION.entries[0].title[locale];
  const names =
    locale === 'en'
      ? title.split(': ')[1]?.split(' and ')
      : title.split(' 双学士学位')[0]?.split(' + ');
  if (names?.length !== 2) throw new Error(`Cannot read two degrees from "${title}"`);
  return [names[0], names[1]];
}

/**
 * The lede's second paragraph: a framing sentence, then one clause per degree
 * joined by a semicolon. Split so each card carries its own clause.
 */
function ledeParts(locale: Locale): { frame: string; lessons: [string, string] } {
  const text = ABOUT_LEDE[locale][1];
  const stop = locale === 'en' ? '. ' : '。';
  const cut = text.indexOf(stop);
  const frame = text.slice(0, cut + 1);
  const halves = text.slice(cut + stop.length).replace(/[.。]$/, '').split(locale === 'en' ? '; ' : '；');
  if (cut < 0 || halves.length !== 2) throw new Error(`Cannot split the lede: "${text}"`);
  const end = locale === 'en' ? '.' : '。';
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  return { frame, lessons: [`${halves[0]}${end}`, `${cap(halves[1])}${end}`] };
}

/** A readership figure as the entry's points state it, or null. */
function readership(entry: CvEntry, locale: Locale): { n: string; what: string } | null {
  const text = entry.points[locale].join(' ');
  if (locale === 'en') {
    const m = text.match(/(?:more than|passed) ([\d,]+) (cumulative reads|views)/);
    return m ? { n: `${m[1]}+`, what: m[2] } : null;
  }
  const m = text.match(/(累计阅读量|播放量)(?:超|破)\s?([\d.]+\s?万|十万)/);
  return m ? { n: `${m[2]}+`, what: m[1] } : null;
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);
  const sspai = SOCIAL.find((s) => s.label === 'sspai');
  const opening = ABOUT_LEDE[locale][0];
  const degree = EDUCATION.entries[0];
  // The org line names both universities, in the order of the two points.
  const schools = degree.org![locale].split(' · ');
  const schoolLogos = [LOGOS.gdufs, LOGOS.mpu];
  const names = degreeNames(locale);
  const { frame, lessons } = ledeParts(locale);
  const timeline = [...EXPERIENCE.entries, ...TEACHING.entries];

  return (
    <>
      {/* 1. Opening: the portrait, one line, who. */}
      <header className="canvas about-hero">
        <div className="about-hero-grid">
          <div className="about-portrait">
            <Image
              src="/portrait.jpg"
              alt={locale === 'en' ? 'Portrait of Zeming (Romain) Chen' : '陈泽铭的照片'}
              fill
              priority
              sizes="(min-width: 900px) 24rem, 17rem"
              className="object-cover object-[center_18%]"
            />
          </div>
          <div className="about-hero-text">
            <h1 className="text-aux text-muted">
              {UI.nav.about[locale]}
              <span className="sr-only">: {SITE.name}</span>
            </h1>
            <p className="about-opening mt-4">{inline(opening)}</p>
            <p className="about-role mt-5 text-base text-ink-soft text-pretty">{ROLE_LINE[locale]}</p>
            <h2 className="sr-only">{UI.interests[locale]}</h2>
            <ul className="about-chips mt-8" aria-label={UI.interests[locale]}>
              {RESEARCH_INTERESTS.map((interest) => (
                <li key={interest.en} className="about-chip">
                  <span>{interest[locale]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      {/* 2. The two degrees, joined by a times sign. */}
      <Reveal as="section" className="canvas about-band">
        <h2 className="sr-only">{EDUCATION.heading[locale]}</h2>
        <div className="about-degrees">
          {degree.points[locale].map((point, i) => (
            <article key={i} className="about-degree">
              <div className="about-degree-mark">
                <OrgLogo logo={schoolLogos[i]} locale={locale} size={44} />
              </div>
              <h3 className="mt-5 font-display text-2xl leading-tight text-ink">{names[i]}</h3>
              <p className="mt-1 text-aux text-muted">{schools[i]}</p>
              <p className="about-lesson mt-4">{inline(lessons[i])}</p>
              <Disclosure more={T.courses[locale]} less={T.coursesLess[locale]} className="mt-5">
                <p className="pb-4 text-base leading-relaxed text-ink-soft text-pretty">{inline(point)}</p>
              </Disclosure>
            </article>
          ))}
          <span className="about-times font-display" aria-hidden="true">
            ×
          </span>
        </div>
        <p className="about-frame mt-8 text-aux text-muted">{inline(frame)}</p>
      </Reveal>

      {/* 3. What I work on: one quote per passage, the rest behind a button. */}
      <Reveal as="section" className="canvas about-band">
        <h2 className="about-label">{T.body[locale]}</h2>
        <PassageTabs
          label={T.body[locale]}
          more={T.more[locale]}
          less={T.less[locale]}
          passages={ABOUT_BODY.map((block) => {
            const [first, ...rest] = block.body[locale];
            return {
              heading: block.heading[locale],
              quote: inline(first),
              rest: rest.map((paragraph) => inline(paragraph)),
            };
          })}
        />
      </Reveal>

      {/* 4. Experience as a timeline of CV rows; writing as a row of cards. */}
      <Reveal as="section" className="canvas about-band about-split">
        <div className="about-col">
          <h2 className="about-label">
            {EXPERIENCE.heading[locale]} · {TEACHING.heading[locale]}
          </h2>
          <ol className="about-timeline">
            {timeline.map((entry) => (
              <li key={entry.title.en} className="about-tl-row">
                <span className="about-tl-year font-display tnum">{year(entry)}</span>
                <Entry
                  className="cv-entry about-tl-entry"
                  label={`${T.details[locale]}: ${entry.title[locale]}`}
                  lead={<LogoTile org={entry.org} title={entry.title} locale={locale} />}
                  head={
                    <>
                      <h3 className="font-display text-lg leading-snug text-ink text-pretty">
                        {entry.title[locale]}
                      </h3>
                      <p className="mt-1 text-aux text-ink-soft text-pretty">
                        {entry.org?.[locale]}
                        {entry.place ? ` · ${entry.place[locale]}` : ''}
                      </p>
                      {entry.when ? (
                        <p className="mt-0.5 font-mono text-data text-muted tnum">{entry.when[locale]}</p>
                      ) : null}
                    </>
                  }
                  panel={
                    <ul className="mt-3 space-y-1.5">
                      {entry.points[locale].map((point, j) => (
                        <li key={j} className="flex gap-3 text-base leading-relaxed text-ink-soft">
                          <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-rule-strong" />
                          <span className="text-pretty">{inline(point)}</span>
                        </li>
                      ))}
                    </ul>
                  }
                />
              </li>
            ))}
          </ol>
        </div>

        <div className="about-col">
          <h2 className="about-label">{WRITING_MEDIA.heading[locale]}</h2>
          <ul className="about-cards" tabIndex={0} aria-label={WRITING_MEDIA.heading[locale]}>
            {WRITING_MEDIA.entries.map((entry) => {
              const mark = platformMark(entry.title.en, entry.org?.en);
              const reads = readership(entry, locale);
              return (
                <li key={entry.title.en} className="about-card brand-item">
                  <div className="about-card-mark">
                    {mark.logo ? <OrgLogo logo={mark.logo} locale={locale} size={32} /> : null}
                    {mark.glyph ? <BrandGlyph glyph={mark.glyph} /> : null}
                    {!mark.logo && !mark.glyph ? (
                      <LogoTile org={entry.org} title={entry.title} locale={locale} />
                    ) : null}
                  </div>
                  <h3 className="mt-4 font-display text-lg leading-snug text-ink text-pretty">
                    {entry.title[locale]}
                  </h3>
                  {entry.when ? (
                    <p className="mt-1 font-mono text-data text-muted tnum">{entry.when[locale]}</p>
                  ) : null}
                  {reads ? (
                    <p className="about-reads mt-4">
                      <span className="font-display tnum">{reads.n}</span>
                      <span className="text-aux text-muted">{reads.what}</span>
                    </p>
                  ) : null}
                  <Disclosure more={T.details[locale]} less={T.less[locale]} className="about-card-more">
                    <div className="space-y-2 pb-3 text-aux leading-relaxed text-ink-soft">
                      {entry.org ? <p className="text-muted">{entry.org[locale]}</p> : null}
                      {entry.points[locale].map((point, i) => (
                        <p key={i} className="text-pretty">
                          {inline(point)}
                        </p>
                      ))}
                    </div>
                  </Disclosure>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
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
      </Reveal>
    </>
  );
}
