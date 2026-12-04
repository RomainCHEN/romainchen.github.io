import type { Metadata } from 'next';
import { Reveal } from '@/components/Reveal';
import { BrandGlyph, OrgLogo } from '@/components/brand/Brand';
import '@/components/brand/brand.css';
import { CV_SECTIONS, CV_UPDATED, CV_UPDATED_ON, RESUME_UPDATED, SKILLS } from '@/content/cv';
import { ROLE_LINE, SITE, SOCIAL, UI, path } from '@/content/site';
import { orgLogos, skillGlyphs } from '@/lib/brand';
import { inline } from '@/lib/inline';
import { asLocale, localeParams } from '@/lib/locale';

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
    title: UI.nav.cv[locale],
    description:
      locale === 'en'
        ? `Curriculum vitae of ${SITE.name}: dual degree in translation and computer science, research on human–AI complementarity in education, teaching, and writing.`
        : `${SITE.nameZh}的学术简历，含翻译与计算机科学双学位、人机互补方向的研究、教学与写作经历，以及技能和获奖。`,
    alternates: { canonical: path(locale, 'cv') },
  };
}

/**
 * The CV.
 *
 * This page is also the source of the PDF: scripts/build-cv.mjs prints it, and
 * the print rules in globals.css collapse it to two A4 pages. So two sets of
 * hooks live side by side here. Screen classes follow the site; `data-print`
 * and `data-print-label` are read only by the print rules, which restore the
 * printed CV's small capitals and hide what paper does not need. Change the
 * structure here and the PDF changes with it.
 */
export default async function CvPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);

  return (
    <>
      {/* pt-16 is also a print hook: the compaction rules key off it. */}
      <header className="canvas pt-16 pb-10 sm:pt-24">
        <div className="field">
          <div className="col-body">
            <h1 className="font-display text-3xl leading-tight text-ink sm:text-title">
              {SITE.name}
            </h1>
            <p className="mt-2 font-display text-xl text-muted">{SITE.nameZh}</p>
            <p className="measure mt-5 text-base leading-relaxed text-ink-soft text-pretty">
              {ROLE_LINE[locale]}
            </p>

            <div
              data-print-muted
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-data text-ink-soft"
            >
              <a href={`mailto:${SITE.email}`} className="link-draw tint hover:text-ink">
                {SITE.email}
              </a>
              {/* Printed as the visible URL: a PDF that says only "LinkedIn" is
                  useless on paper. */}
              {SOCIAL.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  /* On paper, keep the two links an admissions reader may
                     actually open. sspai and Instagram are on /about. */
                  data-print={s.label === 'sspai' || s.label === 'Instagram' ? 'hide' : undefined}
                  className="link-draw tint hover:text-ink"
                >
                  {s.href.replace('https://', '').replace('www.', '')}
                </a>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" data-print="hide">
              <a href={`/cv-zeming-chen.pdf?v=${CV_UPDATED}`} className="btn-ink press">
                {UI.downloadCv[locale]}
                <span aria-hidden="true">↓</span>
              </a>
              <a
                href={`/resume-zh.pdf?v=${RESUME_UPDATED}`}
                className="link-draw tint text-aux text-ink-soft hover:text-ink"
              >
                {UI.downloadCvZh[locale]}
              </a>
              <span className="text-aux text-muted">
                {UI.lastUpdated[locale]} <span className="font-mono text-data tnum">{CV_UPDATED_ON}</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="relative">
      {/* The section index, sticky in the margin from lg up and screen only.
          It is an overlay on the page grid, so the sections below keep the
          markup the print rules expect; on a wide screen their headings move
          into the body column (brand.css) to leave it the margin. */}
      <div className="cv-rail canvas field" data-print="hide">
        <nav aria-label={UI.contents[locale]} className="col-margin">
          <ol className="cv-index">
            {[...CV_SECTIONS, { id: 'skills', heading: SKILLS.heading }].map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="tint text-base text-ink-soft hover:text-ink">
                  {s.heading[locale]}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      {CV_SECTIONS.map((section, i) => (
        <Reveal as="section" key={section.id} className="canvas field py-8" delay={i * 30}>
          <div className="cv-head col-margin mb-3 lg:mb-0">
            <h2
              id={section.id}
              data-print-label
              className="font-display text-xl leading-tight text-ink lg:pt-5"
            >
              {section.heading[locale]}
            </h2>
          </div>
          <div className="col-body border-t border-rule">
            {section.entries.map((entry) => (
              <div key={entry.title.en} className="cv-entry border-b border-rule py-6">
                {orgLogos(entry.org?.en).length > 0 ? (
                  <div className="cv-logos" data-print="hide">
                    {orgLogos(entry.org?.en).map((logo) => (
                      <OrgLogo key={logo.src} logo={logo} locale={locale} size={section.id === 'education' ? 56 : 40} />
                    ))}
                  </div>
                ) : null}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <h3 className="measure-display font-display text-lg leading-snug text-ink text-pretty">
                    {entry.title[locale]}
                  </h3>
                  <p
                    data-print-label
                    className="whitespace-nowrap font-mono text-data text-muted tnum"
                  >
                    {entry.when[locale]}
                  </p>
                </div>

                {entry.org ? (
                  <p data-print-muted className="measure mt-1.5 text-aux text-ink-soft text-pretty">
                    {entry.org[locale]}
                    {entry.place ? ` · ${entry.place[locale]}` : ''}
                  </p>
                ) : null}

                {/* Set in the interface face, as the printed CV always has
                    been: a CV is scanned in lists, not read as prose. */}
                {entry.points[locale].length > 0 ? (
                  <ul className="measure mt-3 space-y-1.5">
                    {entry.points[locale].map((point, j) => (
                      <li key={j} className="flex gap-3 text-base leading-relaxed text-ink-soft">
                        <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-rule-strong" />
                        <span className="text-pretty">{inline(point)}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </Reveal>
      ))}

      <Reveal as="section" className="canvas field py-8">
        <div className="cv-head col-margin mb-3 lg:mb-0">
          <h2
            id="skills"
            data-print-label
            className="font-display text-xl leading-tight text-ink lg:pt-5"
          >
            {SKILLS.heading[locale]}
          </h2>
        </div>
        <div className="col-body border-t border-rule pt-6">
          {/* On screen each group is a grid of named marks; on paper the
              cells run inline and brand.css restores the " · " joins. */}
          <dl data-skills className="grid gap-y-8">
            {SKILLS.groups.map((group) => (
              <div key={group.label.en}>
                <dt data-print-label className="text-aux text-muted">
                  {group.label[locale]}
                </dt>
                <dd className="mt-3 text-base leading-relaxed text-ink-soft">
                  <ul className="skill-grid">
                    {group.items[locale].map((item) => {
                      const glyphs = skillGlyphs(item);
                      return (
                        <li key={item} className="skill-cell brand-item">
                          {glyphs.length ? (
                            <span className="skill-marks">
                              {glyphs.map((g) => (
                                <BrandGlyph key={g.title} glyph={g} />
                              ))}
                            </span>
                          ) : null}
                          <span>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
      </div>
    </>
  );
}
