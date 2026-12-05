import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { CaseNav } from '@/components/CaseNav';
import { CaseStage } from '@/components/CaseStage';
import { EvidenceSummary } from '@/components/EvidenceLedger';
import { PrintFolds } from '@/components/PrintFolds';
import { PromoFilm } from '@/components/PromoFilm';
import { BODIES, BODY_ORDER } from '@/components/bodies';
import { SectionRenderer, sectionId } from '@/components/SectionRenderer';
import { getProject, projectNeighbours, projectSlugs } from '@/content/projects';
import { UI, path } from '@/content/site';
import { LOCALES, type L, type Locale, type Project } from '@/content/types';
import { figureBox } from '@/lib/figure';
import { WORLD_FONTS } from '@/lib/fonts';
import { inline } from '@/lib/inline';
import { asLocale, projectTitle } from '@/lib/locale';
import { headFacts } from '@/lib/project-meta';
import { worldOf } from '@/lib/worlds';

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => projectSlugs().map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = asLocale(rawLocale);
  const project = getProject(slug);
  if (!project) return {};
  const title = projectTitle(project, locale);
  return {
    title: `${title}: ${project.subtitle[locale]}`,
    description: project.blurb[locale],
    alternates: { canonical: path(locale, 'work', slug) },
    openGraph: {
      title,
      description: project.blurb[locale],
      images: project.hero ? [{ url: project.hero.src }] : undefined,
    },
  };
}

/**
 * The spec strip: a project's headline facts in one row, each cell as wide
 * as its text and a hairline between cells. `lib/project-meta.ts` says which
 * facts a page keeps. Set as a definition list, so each fact is a term and a
 * value, and the terms are ordinary text rather than small capitals.
 */
function FactBar({ project, locale }: { project: Project; locale: Locale }) {
  const facts = headFacts(project);
  if (facts.length === 0) return null;
  return (
    <dl className="fact-bar">
      {facts.map((fact) => (
        <div key={fact.label.en} className="fact">
          <dt>{fact.label[locale]}</dt>
          <dd>{inline(fact.value[locale])}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * The role line: what I was on the project, named in the head's own voice,
 * with the period after it in the soft ink.
 */
function RoleLine({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <dl className="case-role">
      <dt>{UI.roleLabel[locale]}</dt>
      <dd>
        <span aria-hidden="true" className="case-role-dash">
          —
        </span>
        {inline(project.role[locale])}
        <span className="case-role-period"> · {inline(project.period[locale])}</span>
      </dd>
    </dl>
  );
}

/**
 * The one number the head carries: the project's strongest piece of
 * evidence, with the words that say what it counts. `stat` is the short
 * caption; until it is written the chapter's own sentence stands in.
 */
function HeadFigure({ project, locale }: { project: Project; locale: Locale }) {
  const stat = (project as { stat?: L }).stat?.[locale] ?? project.chapter.fact[locale];
  return (
    <p className="case-figure">
      <span className="case-figure-num tnum">{project.chapter.figure}</span>
      <span className="case-figure-fact">{inline(stat)}</span>
    </p>
  );
}

/** What I did on the project, one sentence a line. A project without the field shows no block. */
function WhatIDid({ project, locale }: { project: Project; locale: Locale }) {
  const did = (project as { did?: L<string[]> }).did?.[locale];
  if (!did || did.length === 0) return null;
  return (
    <section aria-labelledby="what-i-did" className="case-did">
      <h2 id="what-i-did" className="case-did-h">
        {UI.whatIDid[locale]}
      </h2>
      <ul className="case-did-list">
        {did.map((line) => (
          <li key={line}>{inline(line)}</li>
        ))}
      </ul>
    </section>
  );
}

/**
 * The previous or next case study, on its own ground and in its own face:
 * its name and one line, at reading size (I6). Crossing to it is crossing
 * into its world, so the link already shows which one.
 */
function Neighbour({ project, locale, label }: { project: Project; locale: Locale; label: string }) {
  return (
    <Link
      href={path(locale, 'work', project.slug)}
      data-world={worldOf(project.slug)}
      className={`neighbour ${WORLD_FONTS[project.slug] ?? ''}`.trim()}
    >
      <span className="neighbour-label">{label}</span>
      <span className="neighbour-name">
        <span className="link-draw">{projectTitle(project, locale)}</span>
      </span>
      <span className="neighbour-line">{inline(project.subtitle[locale])}</span>
    </Link>
  );
}

/** The project's own artefact figure: an architecture diagram, a screenshot, a corpus sheet. */
function HeroFigure({ hero, locale }: { hero: NonNullable<Project['hero']>; locale: Locale }) {
  const box = figureBox(hero.w, hero.h);
  return (
    <section className="canvas field py-10">
      <figure className="col-body">
        <div className="relative overflow-hidden border border-rule bg-raise" style={{ maxWidth: `${box.width}px` }}>
          <Image
            src={hero.src}
            alt={hero.alt[locale]}
            width={hero.w ?? 2400}
            height={hero.h ?? 1500}
            sizes={box.sizes}
            className="h-auto w-full"
          />
        </div>
        {hero.full ? (
          <figcaption className="mt-3 text-aux">
            <a href={hero.full} target="_blank" rel="noopener noreferrer" className="link-draw text-ink">
              {UI.fullSize[locale]} ↗
            </a>
          </figcaption>
        ) : null}
      </figure>
    </section>
  );
}

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = asLocale(rawLocale);
  const project = getProject(slug);
  if (!project) notFound();

  const neighbours = projectNeighbours(slug);
  const title = projectTitle(project, locale);
  const lede = project.sections.find((s) => s.kind === 'lede');
  const sections = project.sections.map((section, i) => ({ section, id: sectionId(section, i) }));
  // A body may run its sections in an order of its own; the capsule lists
  // them in the order the page actually reads, so the current one is right.
  const order = BODY_ORDER[slug];
  const contents = sections
    .flatMap(({ section, id }) =>
      'heading' in section && section.heading && id
        ? [{ id, label: section.heading[locale], en: section.heading.en }]
        : [],
    )
    .sort((a, b) =>
      order ? order.indexOf(a.en) - order.indexOf(b.en) : 0,
    )
    .map(({ id, label }) => ({ id, label }));
  const ledger = sections.find(({ section }) => section.kind === 'evidence');
  /** A project with a body of its own renders it instead of the shared sections. */
  const body = BODIES[slug];

  // The hero figure follows the section it illustrates: the head of the page
  // is the project's stage, so the figure belongs with its section.
  const hero = project.hero ?? null;
  const heroAt = hero
    ? sections.findIndex(({ section }) => 'heading' in section && section.heading?.en === hero.after)
    : -1;
  if (hero && heroAt === -1) {
    throw new Error(`${slug}: hero.after "${hero.after}" names no section heading`);
  }

  return (
    <article data-world={worldOf(slug)} className="case-page pb-24">
      <PrintFolds />

      {/* The contents capsule is fixed to the foot of the window, so its DOM
          place is free: before the head, where its links come straight after
          the site nav and before the stage and the body. */}
      {contents.length > 2 ? <CaseNav entries={contents} locale={locale} /> : null}

      {/* ------------------------------------------------------------------
          Head, in the project's world: its name in its own face, the one
          line, what I was on it, its one number, and its stage, larger and
          operable. Then the lede, what I did, the facts once, and the
          evidence in brief.
         ------------------------------------------------------------------ */}
      <header>
        <div data-case-head data-world={worldOf(slug)} className={`case-head ${WORLD_FONTS[slug] ?? ''}`.trim()}>
          <div className="canvas pt-6 sm:pt-8">
            <div className="field">
              <div className="case-head-main">
                <div className="case-head-text">
                  <h1
                    className="case-title"
                    data-long={title.length > 24 ? 'true' : 'false'}
                    style={{ '--title-chars': title.length } as CSSProperties}
                  >
                    {title}
                  </h1>
                  <p className="case-subtitle measure-display">{inline(project.subtitle[locale])}</p>
                  <RoleLine project={project} locale={locale} />
                </div>
                <HeadFigure project={project} locale={locale} />
              </div>
            </div>
          </div>
          <CaseStage project={project} locale={locale} />
        </div>

        <div className="canvas field mt-12">
          <div className="case-head-body">
            {lede && lede.kind === 'lede' ? (
              <p className="case-head-lede font-display text-lg font-light leading-relaxed text-ink text-pretty sm:text-xl sm:leading-[1.42]">
                {inline(lede.body[locale][0])}
              </p>
            ) : null}

            <WhatIDid project={project} locale={locale} />

            <FactBar project={project} locale={locale} />

            {ledger && ledger.section.kind === 'evidence' && ledger.id && !body?.showsLedger ? (
              <EvidenceSummary
                items={ledger.section.items}
                heading={UI.evidence[locale]}
                href={`#${ledger.id}`}
                locale={locale}
              />
            ) : null}

            {project.links.length > 0 ? (
              <div className="case-links flex flex-wrap items-center gap-x-6 gap-y-3" data-print="hide">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link.primary ? 'btn-ink press' : 'tint text-base text-ink-soft hover:text-ink'}
                  >
                    <span className={link.primary ? '' : 'link-draw'}>{link.label[locale]}</span>
                    <span aria-hidden="true"> ↗</span>
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </header>

      {/* The head's ground runs into the body's over a blank band, so the two
          never meet at a hard edge. */}
      <div className="case-ground-band" />

      <div>
        {body ? (
          <body.Body project={project} locale={locale} />
        ) : (
          sections.map(({ section }, i) => (
            <div key={i} className="contents">
              <SectionRenderer section={section} index={i} locale={locale} project={slug} />
              {hero && i === heroAt ? <HeroFigure hero={hero} locale={locale} /> : null}
            </div>
          ))
        )}
        {project.film ? (
          <section className="canvas field py-10" data-print="hide">
            <div className="col-body">
              <PromoFilm
                src={project.film.src}
                poster={project.film.poster}
                title={project.film.title[locale]}
                tracks={project.film.tracks}
                locale={locale}
              />
            </div>
          </section>
        ) : null}
      </div>

      {neighbours ? (
        <nav aria-label={UI.adjacent[locale]} className="canvas mt-20" data-print="hide">
          <div className="grid gap-4 sm:grid-cols-2">
            <Neighbour project={neighbours.prev} locale={locale} label={`← ${UI.prevProject[locale]}`} />
            <Neighbour project={neighbours.next} locale={locale} label={`${UI.nextProject[locale]} →`} />
          </div>
        </nav>
      ) : null}
    </article>
  );
}
