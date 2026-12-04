import type { Metadata } from 'next';
import { Chapter } from '@/components/Chapter';
import { ChapterStage } from '@/components/ChapterStage';
import { EnterObserver } from '@/components/EnterObserver';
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
    'Language models produce fluent drafts in seconds. The harder question is which decisions belong to the person, and how the interface and checks around the model should hold that line. These five projects test that question across classrooms, audiovisual translation, spoken prosody, and exam preparation.',
    'PaperCraft tracks teacher edits and turns recurring fixes into auditable rules. Two translation projects code film and series titles by cultural-schema operations and wrap an unchanged model in an ablatable harness. Spokely constrains an LLM to token indices only so it can lay out prosody cues on a speaker’s script without altering a word. IELTS Coach interviews the learner first so every generated answer starts from their own memories.',
  ],
  zh: [
    '大语言模型几秒就能写出通顺的初稿。真正难的是划清人机分工，看清哪些判断必须留给人，外层的界面和检查又该怎么托住这道边界。下面五个项目分别落在课堂出题、影视翻译、口语韵律和雅思备考里，用具体系统和语料研究回答这件事。',
    'PaperCraft 记录教师改题的每一笔，把反复出现的修改提炼成可审查的规则。两项影视翻译研究先按文化图式给片名分类，再把这套规律写成可消融的约束框架（harness）。Spokely 只让模型返回词下标，一字不改，把英文讲稿排成韵律乐谱。IELTS Coach 则把顺序倒过来，动笔前先访谈学习者，让范文直接取材于本人经历。',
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
 * All the work: the same chapters as the home page, each project in its own
 * world, then the index by year. The chapters are the wall; the index is a
 * plain list of year and name (I13, I14), and how far each project's evidence
 * goes is stated in its case study, under its facts, rather than summed up in
 * a column here.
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

      <EnterObserver />
      {PROJECTS.map((project, i) => (
        <Chapter
          key={project.slug}
          project={project}
          locale={locale}
          previous={PROJECTS[i - 1]}
          last={i === PROJECTS.length - 1}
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
