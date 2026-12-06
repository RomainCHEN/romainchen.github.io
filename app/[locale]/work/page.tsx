import type { Metadata } from 'next';
import { Chapter } from '@/components/Chapter';
import { ChapterStage } from '@/components/ChapterStage';
import { EnterObserver } from '@/components/EnterObserver';
import { ProjectIndexTable } from '@/components/ProjectIndexTable';
import { ProjectShelf } from '@/components/ProjectShelf';
import { PROJECTS } from '@/content/projects';
import { SITE, UI } from '@/content/site';
import { asLocale, localeParams } from '@/lib/locale';
import { alternates, social } from '@/lib/meta';
import type { L } from '@/content/types';

export function generateStaticParams() {
  return localeParams();
}

const INTRO: L<string> = {
  en: 'Language models draft fluent text in seconds. The harder question is where the line sits: which decisions belong to the person, and how interfaces and deterministic checks hold it. These five projects test that line across classroom authoring, audiovisual translation, spoken prosody and exam preparation.',
  zh: '大模型几秒就能交出通顺初稿。真正难的是守住人机边界：哪些判断必须留给人，外层的界面与程序校验又该如何托住这条线。下面五个项目分别落在课堂出题、影视翻译、口语韵律和雅思备考中，用能跑的系统和可核查的语料来回答这个问题。',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  return {
    title: UI.nav.work[locale],
    description: INTRO[locale],
    alternates: alternates(locale, 'work'),
    openGraph: social(locale, `${UI.nav.work[locale]} · ${SITE.name}`, INTRO[locale]),
  };
}

/**
 * All the work: a five-row table that compares the five projects without
 * reading any one of them, then the same chapters as the home page, each
 * project in its own world, and the shelf that stands the five side by side.
 */
export default async function WorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);

  return (
    <>
      <header className="canvas pt-14 pb-14 sm:pt-20">
        <h1 className="font-display text-3xl leading-tight text-ink sm:text-title">
          {UI.nav.work[locale]}
          <span className="sr-only">: {SITE.name}</span>
        </h1>
        <div className="prose-body measure mt-8">
          <p className="text-lg text-ink sm:text-xl">{INTRO[locale]}</p>
        </div>
      </header>

      <ProjectIndexTable locale={locale} />

      <EnterObserver />
      {PROJECTS.map((project) => (
        <Chapter
          key={project.slug}
          project={project}
          locale={locale}
          stage={<ChapterStage project={project} locale={locale} />}
        />
      ))}
      <ProjectShelf locale={locale} />
    </>
  );
}
