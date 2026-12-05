import type { Metadata } from 'next';
import { Chapter } from '@/components/Chapter';
import { ChapterStage } from '@/components/ChapterStage';
import { EnterObserver } from '@/components/EnterObserver';
import { ProjectIndexTable } from '@/components/ProjectIndexTable';
import { Reveal } from '@/components/Reveal';
import { WorkIndex } from '@/components/WorkIndex';
import { PROJECTS } from '@/content/projects';
import { SITE, UI, path } from '@/content/site';
import { asLocale, localeParams } from '@/lib/locale';
import type { L } from '@/content/types';

export function generateStaticParams() {
  return localeParams();
}

const INTRO: L<string[]> = {
  en: [
    'Language models draft fluent text in seconds. The harder question is where the line sits: which decisions belong to the person, and how interfaces and deterministic checks hold it. These five projects test that line across classroom authoring, audiovisual translation, spoken prosody and exam preparation.',
    'PaperCraft logs every teacher edit and distils recurring fixes into consent-gated rules. Two audiovisual translation studies first code bidirectional film titles by cultural-schema operations, then wrap an unchanged model in an ablatable harness tested on unseen works. Spokely restricts the model to token indices so it lays out an English prosody score without altering a word. IELTS Coach reverses the order: it interviews the learner first so every model answer grows from their own memories.',
  ],
  zh: [
    '大模型几秒就能交出通顺初稿。真正难的是守住人机边界：哪些判断必须留给人，外层的界面与程序校验又该如何托住这条线。下面五个项目分别落在课堂出题、影视翻译、口语韵律和雅思备考中，用能跑的系统和可核查的语料来回答这个问题。',
    'PaperCraft 记录教师每次改题，只在本人确认后把反复出现的修改沉淀为规则。两项影视片名研究先用文化图式给双向电影片名编码，再保持底层模型不变，将规律写成可消融的约束框架放到零记忆新作上检验。Spokely 只让模型返回词下标，一字不改排出英文韵律乐谱。IELTS Coach 则倒转流程：动笔前先访谈学习者，让每份范文都从本人经历写起。',
  ],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  return {
    title: UI.nav.work[locale],
    description: INTRO[locale][0],
    alternates: { canonical: path(locale, 'work') },
  };
}

/**
 * All the work: an index of the five projects, then the same chapters as the
 * home page, each project in its own world, then the index by year. The
 * five-row table comes first so the five can be compared without reading
 * any one of them; the chapters are the wall, and the year index closes the
 * page (I13, I14).
 */
export default async function WorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);

  return (
    <>
      <header className="canvas pt-14 pb-14 sm:pt-20">
        <div className="field">
          <div className="col-body">
            <h1 className="font-display text-3xl leading-tight text-ink sm:text-title">
              {UI.nav.work[locale]}
              <span className="sr-only">: {SITE.name}</span>
            </h1>
            <div className="prose-body measure mt-8">
              {INTRO[locale].map((paragraph, i) => (
                <p key={i} className={i === 0 ? 'text-lg text-ink sm:text-xl' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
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

      <Reveal as="section" className="canvas field pt-24 sm:pt-28">
        <div className="col-body">
          <h2 id="index-heading" className="font-display text-xl text-ink sm:text-2xl">
            {UI.index[locale]}
          </h2>
          <div className="mt-8">
            <WorkIndex locale={locale} headingId="index-heading" />
          </div>
        </div>
      </Reveal>
    </>
  );
}
