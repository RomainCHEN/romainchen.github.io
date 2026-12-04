import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CaseContents, CaseContentsBar } from '@/components/CaseContents';
import { CaseStage } from '@/components/CaseStage';
import { PosterArt } from '@/components/Poster';
import { PrintFolds } from '@/components/PrintFolds';
import { PromoFilm } from '@/components/PromoFilm';
import { SectionRenderer, sectionId } from '@/components/SectionRenderer';
import { getProject, projectNeighbours, projectSlugs } from '@/content/projects';
import { UI, path } from '@/content/site';
import { LOCALES, type Locale, type Project } from '@/content/types';
import { figureBox } from '@/lib/figure';
import { inline } from '@/lib/inline';
import { asLocale } from '@/lib/locale';
import { HAS_POSTER, posterStyle } from '@/lib/poster';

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
  return {
    title: `${project.title}: ${project.subtitle[locale]}`,
    description: project.blurb[locale],
    alternates: { canonical: path(locale, 'work', slug) },
    openGraph: {
      title: project.title,
      description: project.blurb[locale],
      images: project.hero ? [{ url: project.hero.src }] : undefined,
    },
  };
}

/**
 * The fact bar: the one place on the site a project's period, role and
 * discipline appear, with its own headline facts after them. Set as a
 * definition list, so each fact is a term and a value, and the terms are
 * ordinary text rather than small capitals.
 */
function FactBar({ project, locale }: { project: Project; locale: Locale }) {
  const facts = [
    { label: UI.period[locale], value: project.period[locale] },
    { label: UI.role[locale], value: project.role[locale] },
    ...project.facts.map((f) => ({ label: f.label[locale], value: f.value[locale] })),
  ];
  return (
    <dl className="grid gap-x-10 gap-y-5 border-y border-rule py-6 sm:grid-cols-2 xl:grid-cols-3">
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt className="text-aux text-muted">{fact.label}</dt>
          <dd className="mt-1 text-base leading-snug text-ink text-pretty">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A neighbour, shown as a small still poster with its name. */
function Neighbour({
  project,
  locale,
  label,
  align = 'left',
}: {
  project: Project;
  locale: Locale;
  label: string;
  align?: 'left' | 'right';
}) {
  return (
    <Link
      href={path(locale, 'work', project.slug)}
      className={`poster-link group block ${align === 'right' ? 'sm:text-right' : ''}`}
    >
      <span className="block text-aux text-muted">{label}</span>
      {HAS_POSTER.has(project.slug) ? (
        <span className="poster-lift mt-3 block">
          <span className="poster block aspect-16/9" style={posterStyle(project.slug)}>
            <PosterArt project={project} playing />
          </span>
        </span>
      ) : null}
      <span className="poster-name mt-3 block text-xl">
        <span className="link-draw">{project.title}</span>
      </span>
    </Link>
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
  const lede = project.sections.find((s) => s.kind === 'lede');
  const contents = project.sections
    .map((section, i) => ({ section, id: sectionId(section, i) }))
    .filter((entry) => 'heading' in entry.section && entry.section.heading)
    .map((entry) => ({
      id: entry.id,
      label: (entry.section as { heading: Record<string, string> }).heading[locale],
    }));

  return (
    <article>
      <PrintFolds />

      {/* ------------------------------------------------------------------
          Head: the title, the poster made operable, the one line that says
          what the project is, and the facts, once.
         ------------------------------------------------------------------ */}
      <header className="canvas pt-12 sm:pt-16">
        <div className="field">
          <div className="col-wide">
            <h1 className="font-display text-3xl leading-tight text-ink text-balance sm:text-title">
              {project.title}
            </h1>
            <p className="measure-display mt-4 font-display text-xl font-light leading-snug text-ink-soft text-pretty sm:text-2xl">
              {project.subtitle[locale]}
            </p>
          </div>
        </div>

        <div className="mt-10 sm:mt-12">
          <CaseStage project={project} locale={locale} />
        </div>

        <div className="field mt-10">
          <div className="col-body">
            {lede && lede.kind === 'lede' ? (
              <p className="measure font-display text-lg font-light leading-relaxed text-ink text-pretty sm:text-xl sm:leading-[1.42]">
                {inline(lede.body[locale][0])}
              </p>
            ) : null}

            <div className="mt-10">
              <FactBar project={project} locale={locale} />
            </div>

            {project.links.length > 0 ? (
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3" data-print="hide">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link.primary ? 'btn-ink press' : 'tint text-aux text-ink-soft hover:text-ink'}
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

      {/* ------------------------------------------------------------------
          The body, with its contents in the margin on a wide screen and in a
          bar at the foot of the window on a narrow one.
         ------------------------------------------------------------------ */}
      <div className="relative mt-10">
        {contents.length > 2 ? (
          <div className="canvas pointer-events-none absolute inset-x-0 top-0 bottom-0 hidden py-10 lg:block">
            <div className="field h-full">
              <div className="col-margin pointer-events-auto h-full">
                <CaseContents entries={contents} label={UI.contents[locale]} />
              </div>
            </div>
          </div>
        ) : null}

        {/* The project's own artefact, the image that used to head the page:
            an architecture figure, a screenshot, a corpus sheet. The poster
            above is a drawing of the idea; this is the evidence, so it opens
            the body, sized by the same figure rule as every other image. */}
        {project.hero ? (
          <section className="canvas field pb-6">
            <figure className="col-body">
              <div
                className="relative overflow-hidden border border-rule bg-raise"
                style={{ maxWidth: `${figureBox(project.hero.w, project.hero.h).width}px` }}
              >
                <Image
                  src={project.hero.src}
                  alt={project.hero.alt[locale]}
                  width={project.hero.w ?? 2400}
                  height={project.hero.h ?? 1500}
                  sizes={figureBox(project.hero.w, project.hero.h).sizes}
                  className="h-auto w-full"
                />
              </div>
              {project.hero.full ? (
                <figcaption className="mt-3 text-aux">
                  <a
                    href={project.hero.full}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw text-ink"
                  >
                    {UI.fullSize[locale]} ↗
                  </a>
                </figcaption>
              ) : null}
            </figure>
          </section>
        ) : null}

        {project.sections.map((section, i) => (
          <SectionRenderer key={i} section={section} index={i} locale={locale} project={project.slug} />
        ))}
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

      {contents.length > 2 ? (
        <CaseContentsBar entries={contents} label={UI.contents[locale]} locale={locale} />
      ) : null}

      {/* ------------------------------------------------------------------
          Neighbours
         ------------------------------------------------------------------ */}
      {neighbours ? (
        <nav
          aria-label={locale === 'zh' ? '相邻作品导航' : 'Adjacent case studies'}
          className="canvas mt-20 border-t border-rule pt-12"
          data-print="hide"
        >
          <div className="grid gap-10 sm:grid-cols-2 lg:gap-16">
            <Neighbour project={neighbours.prev} locale={locale} label={`← ${UI.prevProject[locale]}`} />
            <Neighbour
              project={neighbours.next}
              locale={locale}
              label={`${UI.nextProject[locale]} →`}
              align="right"
            />
          </div>
        </nav>
      ) : null}
    </article>
  );
}
