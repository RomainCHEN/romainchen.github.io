import type { Metadata } from 'next';
import Image from 'next/image';
import { Fragment, cloneElement, isValidElement, type ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';
import { BrandGlyph, OrgLogo } from '@/components/brand/Brand';
import '@/components/brand/brand.css';
import { Entry } from '@/components/cv/Entry';
import { LogoTile } from '@/components/cv/LogoTile';
import '@/components/cv/cv.css';
import { CV_SECTIONS, CV_UPDATED, CV_UPDATED_ON, RESUME_UPDATED, RESUME_UPDATED_ON, SKILLS } from '@/content/cv';
import { ROLE_LINE, SITE, SOCIAL, UI } from '@/content/site';
import { skillMarks } from '@/lib/brand';
import { inline } from '@/lib/inline';
import { asLocale, localeParams } from '@/lib/locale';
import { alternates, social } from '@/lib/meta';

/* A compound word that breaks at its hyphen loses the hyphen when the text is
   extracted: "Holm-" and "corrected" read back as "Holmcorrected". Compounds
   stay whole wherever the CV wraps its own text. */
const COMPOUND = /([A-Za-z0-9]+(?:-[A-Za-z0-9]+)+)/g;

function keepCompounds(node: ReactNode): ReactNode {
  if (typeof node === 'string') {
    return node.split(COMPOUND).map((part, i) =>
      i % 2 ? (
        <span key={i} className="whitespace-nowrap">
          {part}
        </span>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    );
  }
  if (Array.isArray(node)) {
    return node.map((child, i) => <Fragment key={i}>{keepCompounds(child)}</Fragment>);
  }
  if (isValidElement(node)) {
    const children = (node.props as { children?: ReactNode }).children;
    return children === undefined ? node : cloneElement(node, undefined, keepCompounds(children));
  }
  return node;
}

export function generateStaticParams() {
  return localeParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const description =
    locale === 'en'
      ? `Curriculum vitae of ${SITE.name}: dual degree in translation and computer science, research on human–AI complementarity in education, teaching, and writing.`
      : `${SITE.nameZh}的学术简历，含翻译与计算机科学双学位、人机互补方向的研究、教学与写作经历，以及技能和获奖。`;
  return {
    title: UI.nav.cv[locale],
    description,
    alternates: alternates(locale, 'cv'),
    openGraph: social(locale, `${UI.nav.cv[locale]} · ${SITE.name}`, description),
  };
}

/**
 * The CV.
 *
 * On screen it reads as a table of contents: section names stick in the
 * margin, each entry is one row (logo, role, dates and what it was) and opens
 * in place to its points. Education and research start open; the rest are
 * closed.
 *
 * This page is also the source of the PDF: scripts/build-cv.mjs prints it, and
 * the print rules in globals.css collapse it to A4. On paper every entry is
 * open, the toggles, logos and portrait are hidden, and the date returns to
 * the right of the title (cv.css). `data-print` and `data-print-label` are
 * read only by the print rules. Change the structure here and the PDF changes
 * with it.
 */
export default async function CvPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);
  const details = locale === 'en' ? 'Details' : '详情';
  /* The Chinese page is revised with the Chinese résumé, so it carries that
     document's date; the English page carries the CV's. */
  const updatedOn = locale === 'en' ? CV_UPDATED_ON : RESUME_UPDATED_ON;

  return (
    <div className="cv-page">
      {/* pt-16 is also a print hook: the compaction rules key off it. */}
      <header className="canvas field pt-16 pb-10 sm:pt-24">
        <div className="col-margin cv-avatar-col" data-print="hide">
          <div className="cv-avatar">
            <Image
              src="/portrait.jpg"
              alt=""
              fill
              priority
              sizes="6rem"
              className="object-cover object-[center_18%]"
            />
          </div>
        </div>
        <div className="col-body cv-body">
          <h1 className="font-display text-3xl leading-tight text-ink sm:text-title">{SITE.name}</h1>
          <p className="mt-2 font-display text-xl text-muted">{SITE.nameZh}</p>
          <p className="measure mt-5 text-base leading-relaxed text-ink-soft text-pretty">
            {ROLE_LINE[locale]}
          </p>

          <div
            data-print-muted
            className="cv-contact mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-data text-ink-soft"
          >
            <a href={`mailto:${SITE.email}`} className="tint hover:text-ink">
              <span className="link-draw">{SITE.email}</span>
            </a>
            <a
              href={SITE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tint hover:text-ink"
            >
              <span className="link-draw">{SITE.url.replace('https://', '')}</span>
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
                className="tint hover:text-ink"
              >
                <span className="link-draw">{s.href.replace('https://', '').replace('www.', '')}</span>
              </a>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3" data-print="hide">
            <a
              href={`/cv-zeming-chen.pdf?v=${CV_UPDATED}`}
              className={locale === 'zh' ? 'cv-btn-line press' : 'btn-ink press'}
            >
              {UI.downloadCv[locale]}
              <span aria-hidden="true">↓</span>
            </a>
            <a
              href={`/resume-zh.pdf?v=${RESUME_UPDATED}`}
              className={locale === 'zh' ? 'btn-ink press' : 'cv-btn-line press'}
            >
              {UI.downloadCvZh[locale]}
              <span aria-hidden="true">↓</span>
            </a>
            <span className="ml-2 text-aux text-muted">
              {UI.lastUpdated[locale]} <span className="font-mono text-data tnum">{updatedOn}</span>
            </span>
          </div>
        </div>
      </header>

      {CV_SECTIONS.map((section, i) => (
        <Reveal
          as="section"
          key={section.id}
          className={`canvas field py-8 cv-section-${section.id}`}
          delay={i * 30}
        >
          <div className="col-margin">
            <h2 id={section.id} data-print-label className="sticky cv-label">
              {section.heading[locale]}
            </h2>
          </div>
          <div className="col-body cv-body border-t border-rule">
            {section.entries.map((entry) => {
              const points = entry.points[locale];
              return (
                <Entry
                  key={entry.title.en}
                  className="cv-entry border-b border-rule py-6"
                  defaultOpen={false}
                  label={`${details}: ${entry.title[locale]}`}
                  lead={
                    <LogoTile org={entry.org} title={entry.title} locale={locale} />
                  }
                  head={
                    <>
                      <div className="cv-titlerow flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                        <h3 className="measure-display font-display text-lg leading-snug text-ink text-pretty">
                          {keepCompounds(entry.title[locale])}
                        </h3>
                        {entry.when ? (
                          <p data-print-label className="cv-when font-mono text-data text-muted tnum sm:whitespace-nowrap">
                            {entry.when[locale]}
                          </p>
                        ) : null}
                      </div>
                      {entry.org || entry.links?.length ? (
                        <p data-print-muted className="cv-org measure mt-1.5 text-aux text-ink-soft text-pretty">
                          {keepCompounds(
                            `${entry.org ? entry.org[locale] : ''}${entry.place ? `${entry.org ? ' · ' : ''}${entry.place[locale]}` : ''}`,
                          )}
                          {entry.links?.map((link) => (
                            <Fragment key={link.href}>
                              {' · '}
                              <a
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cv-link"
                              >
                                {link.value}
                              </a>
                            </Fragment>
                          ))}
                        </p>
                      ) : null}
                    </>
                  }
                  panel={
                    points.length > 0 ? (
                      /* Set in the interface face, as the printed CV always
                         has been: a CV is scanned in lists, not read as prose. */
                      <ul className="cv-points measure mt-3 space-y-1.5">
                        {points.map((point, j) => (
                          <li key={j} className="flex gap-3 text-base leading-relaxed text-ink-soft">
                            <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-rule-strong" />
                            <span className="text-pretty">{keepCompounds(inline(point))}</span>
                          </li>
                        ))}
                      </ul>
                    ) : undefined
                  }
                />
              );
            })}
          </div>
        </Reveal>
      ))}

      <Reveal as="section" className="canvas field py-8 cv-section-skills">
        <div className="col-margin">
          <h2 id="skills" data-print-label className="sticky cv-label">
            {SKILLS.heading[locale]}
          </h2>
        </div>
        <div className="col-body cv-body border-t border-rule pt-6">
          {/* On screen each group is a row of pills: the mark where a real one
              exists, the name always. On paper the marks drop out and the
              names run inline with " · " between them (brand.css). */}
          <dl data-skills className="cv-skills">
            {SKILLS.groups.map((group) => (
              <div key={group.label.en} className="cv-skill-group">
                <dt data-print-label className="cv-label">
                  {group.label[locale]}
                </dt>
                <dd className="text-base leading-relaxed text-ink-soft">
                  <ul className="skill-grid">
                    {group.items[locale].map((item) => {
                      const marks = skillMarks(item);
                      const count = marks.glyphs.length + marks.logos.length;
                      return (
                        <li key={item} className="skill-cell brand-item" data-bare={count ? undefined : 'true'}>
                          {count ? (
                            <span className="skill-marks" data-count={count}>
                              {marks.logos.map((logo) => (
                                <OrgLogo key={logo.src} logo={logo} locale={locale} size={26} />
                              ))}
                              {marks.glyphs.map((g) => (
                                <BrandGlyph key={g.title} glyph={g} />
                              ))}
                            </span>
                          ) : (
                            // An empty box of the same size, so a cell without a mark still lines up.
                            <span className="skill-marks" data-empty="true" aria-hidden="true" />
                          )}
                          <span className="skill-name">{item}</span>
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
  );
}
