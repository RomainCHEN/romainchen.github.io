import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';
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

export default async function WorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);

  return (
    <>
      <header className="canvas pt-16 pb-14 sm:pt-24">
        <div className="field">
          <div className="col-body">
            <h1 className="label mb-4">
              {UI.nav.work[locale]}
              <span className="sr-only">: {SITE.name}</span>
            </h1>
            {INTRO[locale].map((paragraph, i) => (
              <p
                key={i}
                className={`max-w-2xl measure-display font-display text-pretty ${
                  i === 0
                    ? 'text-2xl leading-snug text-ink sm:text-3xl'
                    : 'mt-6 text-lg leading-relaxed text-ink-soft'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </header>

      <div className="canvas">
        {PROJECTS.map((project, i) => (
          <Reveal
            as="article"
            key={project.slug}
            delay={i * 60}
            className="field border-t border-rule py-14 first:border-t-0 lg:py-20"
          >
            <div className="col-margin flex items-baseline gap-4 lg:block">
              <p className="font-display text-3xl leading-none text-muted tnum">
                {project.index}
              </p>
              <p className="font-mono text-2xs leading-relaxed text-muted lg:mt-4">
                {project.period[locale]}
              </p>
              <p className="mt-2 hidden max-w-[16rem] text-sm leading-relaxed text-muted text-pretty lg:block">
                {project.role[locale]}
              </p>
            </div>

            <div className="col-body">
              <p className="label">{project.discipline[locale]}</p>

              <h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
                <Link href={path(locale, 'work', project.slug)} className="link-draw">
                  {project.title}
                </Link>
              </h2>

              <p className="mt-4 max-w-2xl measure-display font-display text-xl leading-snug text-ink-soft text-pretty">
                {project.subtitle[locale]}
              </p>

              <p className="mt-5 measure text-base leading-relaxed text-ink-soft text-pretty">
                {project.blurb[locale]}
              </p>

              {project.hero ? (
                <Link
                  href={path(locale, 'work', project.slug)}
                  className="group mt-8 block overflow-hidden border border-rule bg-paper-sunk"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Image
                    src={project.hero.src}
                    alt=""
                    width={project.hero.w ?? 2400}
                    height={project.hero.h ?? 1500}
                    sizes="(min-width: 1024px) 44rem, 100vw"
                    className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  />
                </Link>
              ) : null}

              <dl className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2">
                {project.facts.map((fact) => (
                  <div key={fact.label.en} className="bg-paper px-4 py-3.5">
                    <dt className="label">{fact.label[locale]}</dt>
                    <dd className="mt-1.5 text-sm leading-snug text-ink text-pretty">
                      {fact.value[locale]}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-8">
                <Link
                  href={path(locale, 'work', project.slug)}
                  className="link-draw font-mono text-2xs uppercase tracking-[0.14em] text-ink"
                >
                  {UI.readCase[locale]} →
                </Link>
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
