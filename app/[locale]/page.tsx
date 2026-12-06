import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Chapter } from '@/components/Chapter';
import { ChapterStage } from '@/components/ChapterStage';
import { CopyEmail } from '@/components/CopyEmail';
import { EnterObserver } from '@/components/EnterObserver';
import { HeroPaper } from '@/components/HeroPaper';
import { HeroScene } from '@/components/HeroScene';
import { PageStack } from '@/components/PageStack';
import { ProjectShelf } from '@/components/ProjectShelf';
import { Reveal } from '@/components/Reveal';
import { inline } from '@/lib/inline';
import { PROJECTS } from '@/content/projects';
import { ABOUT_LEDE, CURRENTLY } from '@/content/about';
import { IDENTITY_LINE, SITE, UI, path } from '@/content/site';
import type { Locale } from '@/content/types';
import { asLocale, localeParams } from '@/lib/locale';
import { alternates, social } from '@/lib/meta';
import { statementText } from '@/lib/statement';

export function generateStaticParams() {
  return localeParams();
}

/**
 * The first sentence of an item, for the home page's short list. A sentence
 * ends at a full stop (and ! or ?) outside brackets and outside an *emphasis*
 * span. In English the stop must follow a lowercase letter, a digit or a
 * closing mark and come before a space and a capital, so "B.A. thesis",
 * "spokely.z-chen.dev" and "Prof. Chen" do not cut it. Text with one
 * sentence comes back whole.
 */
function firstSentence(text: string, locale: Locale): string {
  let depth = 0;
  let emphasis = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '(' || c === '（' || c === '《') depth++;
    else if (c === ')' || c === '）' || c === '》') depth--;
    else if (c === '*') emphasis = !emphasis;
    else if (depth === 0 && !emphasis) {
      if (locale === 'zh' && '。！？'.includes(c)) return text.slice(0, i + 1);
      if (
        locale === 'en' &&
        '.!?'.includes(c) &&
        /[a-z0-9)*’”]/.test(text[i - 1] ?? '') &&
        /^ [A-Z]/.test(text.slice(i + 1, i + 3))
      )
        return text.slice(0, i + 1);
    }
  }
  return text;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  const title = `${SITE.name} · ${locale === 'en' ? 'learning tools as research objects' : '把学习工具做成研究对象'}`;
  return {
    // Absolute, or the root layout's template appends the name a second time.
    title: { absolute: title },
    description: statementText(locale),
    alternates: alternates(locale),
    openGraph: social(locale, title, statementText(locale)),
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);

  return (
    <>
      {/* ------------------------------------------------------------------
          The opening and the work, one page each, stacked so each chapter
          comes up from below and covers the page before it. The opening is
          the statement and the line that says who is saying it; each
          chapter is a project in its own world, and its title is a section
          heading of the page. The last page is the shelf, where the five
          projects stand side by side and the last chapter gathers into its
          card.
         ------------------------------------------------------------------ */}
      <EnterObserver />
      <PageStack>
        <div className="hero-page">
          <HeroPaper />
          <HeroScene
            locale={locale}
            note={<p className="prose-body measure text-body text-ink-soft text-pretty">{IDENTITY_LINE[locale]}</p>}
          />
        </div>
        {PROJECTS.map((project) => (
          <Chapter
            key={project.slug}
            project={project}
            locale={locale}
            stage={<ChapterStage project={project} locale={locale} />}
          />
        ))}
        <ProjectShelf locale={locale} />
      </PageStack>

      {/* ------------------------------------------------------------------
          The close. The shelf is the index, so there is none here. Who
          is writing, what is going on now, and
          the invitation, as one passage: the portrait with a sentence and
          two ways on; three current items at reading size, each its first
          sentence only (the rest is on the about page); then the line that
          asks the reader to write, with the address beside it. The footer
          drops its own invitation on this page (see [data-coda] in
          globals.css).
         ------------------------------------------------------------------ */}
      <section data-coda className="canvas coda" aria-labelledby="currently-heading">
        <div className="coda-grid">
          <Reveal as="div" className="coda-about">
            <div className="relative aspect-4/5 w-40 overflow-hidden border border-rule bg-raise sm:w-48">
              <Image
                src="/portrait.jpg"
                alt={locale === 'en' ? 'Portrait of Zeming (Romain) Chen' : '陈泽铭的照片'}
                fill
                sizes="12rem"
                className="object-cover object-[center_18%]"
              />
            </div>
            <p className="coda-lede">{inline(ABOUT_LEDE[locale][0])}</p>
            <p className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
              <Link href={path(locale, 'about')} className="link-draw text-base text-ink">
                {UI.nav.about[locale]} →
              </Link>
              <Link href={path(locale, 'cv')} className="link-draw text-base text-ink">
                {UI.nav.cv[locale]} →
              </Link>
            </p>
          </Reveal>

          <div className="coda-now">
            <h2 id="currently-heading" className="coda-label">
              {UI.currently[locale]}
            </h2>
            <Reveal as="div">
              <ul className="reveal-stagger coda-list">
                {CURRENTLY[locale].slice(0, 3).map((item, i) => (
                  <li key={i}>{inline(firstSentence(item, locale))}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="coda-write">
          <p className="coda-invite">{UI.contactInvite[locale]}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={`mailto:${SITE.email}`} className="link-draw coda-email">
              {SITE.email}
            </a>
            <CopyEmail email={SITE.email} locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}
