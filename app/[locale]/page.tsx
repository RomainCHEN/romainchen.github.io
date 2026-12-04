import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Chapter } from '@/components/Chapter';
import { ChapterStage } from '@/components/ChapterStage';
import { EnterObserver } from '@/components/EnterObserver';
import { HeroScene } from '@/components/HeroScene';
import { Reveal } from '@/components/Reveal';
import { WorkIndex } from '@/components/WorkIndex';
import { inline } from '@/lib/inline';
import { PROJECTS } from '@/content/projects';
import { ABOUT_LEDE, CURRENTLY } from '@/content/about';
import { IDENTITY_LINE, SITE, UI, path } from '@/content/site';
import { asLocale, localeParams } from '@/lib/locale';
import { statementText } from '@/lib/statement';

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
    // Absolute, or the root layout's template appends the name a second time.
    title: {
      absolute: `${SITE.name} · ${
        locale === 'en' ? 'learning tools as research objects' : '把学习工具做成研究对象'
      }`,
    },
    description: statementText(locale),
    alternates: { canonical: path(locale) },
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);

  return (
    <>
      {/* ------------------------------------------------------------------
          The opening. The statement and the line that says who is saying
          it. No buttons, no portrait, no scroll hint: the sentence is the
          page, and the first chapter's ground rises under it.
         ------------------------------------------------------------------ */}
      <HeroScene
        locale={locale}
        note={<p className="prose-body measure text-body text-ink-soft text-pretty">{IDENTITY_LINE[locale]}</p>}
      />

      {/* ------------------------------------------------------------------
          The work, one chapter a project, each in its own world.
         ------------------------------------------------------------------ */}
      <h2 id="work-heading" className="sr-only">
        {UI.selectedWork[locale]}
      </h2>
      <EnterObserver />
      {PROJECTS.map((project, i) => (
        <Chapter
          key={project.slug}
          project={project}
          locale={locale}
          as="h3"
          previous={PROJECTS[i - 1]}
          last={i === PROJECTS.length - 1}
          stage={<ChapterStage project={project} locale={locale} />}
        />
      ))}

      {/* ------------------------------------------------------------------
          The index: every project, by year, once more and plainly.
         ------------------------------------------------------------------ */}
      <section className="canvas field pt-24 sm:pt-28" aria-labelledby="index-heading">
        <div className="col-body">
          <h2 id="index-heading" className="font-display text-xl text-ink sm:text-2xl">
            {UI.index[locale]}
          </h2>
          <div className="mt-8">
            <WorkIndex locale={locale} headingId="index-heading" />
          </div>
          <p className="mt-10">
            <Link href={path(locale, 'work')} className="link-draw text-base text-ink">
              {UI.allWork[locale]} →
            </Link>
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          Currently. A list at reading size, with its dates inside the
          sentences where the copy already puts them.
         ------------------------------------------------------------------ */}
      <section className="canvas pt-28" aria-labelledby="currently-heading">
        <div className="field">
          <div className="col-body">
            <h2 id="currently-heading" className="font-display text-xl text-ink sm:text-2xl">
              {UI.currently[locale]}
            </h2>
            <Reveal as="div" className="mt-8 border-t border-rule pt-8">
              <ul className="reveal-stagger space-y-6">
                {CURRENTLY[locale].map((item, i) => (
                  // The text keeps the column's edge; its rule hangs in the
                  // gutter to the left, the way a list in a book is set.
                  <li key={i} className="prose-body measure relative text-base text-pretty">
                    <span
                      className="absolute top-[0.85em] -left-7 hidden h-px w-4 bg-rule-strong lg:block"
                      aria-hidden="true"
                    />
                    {inline(item)}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          About, in one breath, with the way on.
         ------------------------------------------------------------------ */}
      <Reveal as="section" className="canvas pt-28">
        <div className="field items-start gap-y-8">
          <div className="col-margin">
            <div className="relative aspect-4/5 w-36 overflow-hidden border border-rule bg-raise sm:w-44 lg:w-full lg:max-w-[13rem]">
              <Image
                src="/portrait.jpg"
                alt={locale === 'en' ? 'Portrait of Zeming (Romain) Chen' : '陈泽铭的照片'}
                fill
                sizes="(min-width: 1024px) 13rem, 11rem"
                className="object-cover object-[center_18%]"
              />
            </div>
          </div>
          <div className="col-body">
            <div className="prose-body measure">
              {ABOUT_LEDE[locale].map((paragraph, i) => (
                <p key={i} className={i === 0 ? 'text-ink' : undefined}>
                  {inline(paragraph)}
                </p>
              ))}
            </div>
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <Link href={path(locale, 'about')} className="link-draw text-base text-ink">
                {UI.nav.about[locale]} →
              </Link>
              <Link href={path(locale, 'cv')} className="link-draw text-base text-ink">
                {UI.nav.cv[locale]} →
              </Link>
            </p>
          </div>
        </div>
      </Reveal>
    </>
  );
}
