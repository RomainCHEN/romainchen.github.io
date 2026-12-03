import type { Metadata } from 'next';
import Link from 'next/link';
import { Poster } from '@/components/Poster';
import { Reveal } from '@/components/Reveal';
import { PROJECTS } from '@/content/projects';
import { SITE, UI, path } from '@/content/site';
import { asLocale, localeParams } from '@/lib/locale';
import type { Evidence, L, Locale, Project } from '@/content/types';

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

/** Evidence states, from most established to least. */
const ORDER: Evidence[] = ['shipped', 'piloted', 'collecting', 'instrumented', 'designed', 'planned'];

/**
 * The furthest a project's evidence goes, read off its own evidence ledger.
 * A project without a ledger has made no claim to label, and the index says
 * nothing rather than inventing one.
 */
function furthest(project: Project): Evidence | null {
  const ledger = project.sections.find((s) => s.kind === 'evidence');
  if (!ledger || ledger.kind !== 'evidence') return null;
  const states = new Set(ledger.items.map((item) => item.state));
  return ORDER.find((state) => states.has(state)) ?? null;
}

/** The first year in the project's period, as written. */
function year(project: Project): string {
  return project.period.en.match(/\d{4}/)?.[0] ?? '';
}

/**
 * The index: year, project and how far its evidence goes, set as a table so
 * a reader can scan the whole body of work in one glance and see what has been
 * shipped, what has been piloted and what is still a design.
 */
function Index({ locale }: { locale: Locale }) {
  return (
    <div tabIndex={0} role="region" aria-label={UI.index[locale]} className="overflow-x-auto">
      <table className="w-full min-w-[34rem] border-collapse text-left">
        <caption className="sr-only">{UI.index[locale]}</caption>
        <thead>
          <tr className="text-aux text-muted">
            <th scope="col" className="w-20 border-b border-rule-strong py-2.5 pr-6 font-normal">
              {UI.period[locale]}
            </th>
            <th scope="col" className="border-b border-rule-strong py-2.5 pr-6 font-normal">
              {UI.nav.work[locale]}
            </th>
            <th scope="col" className="border-b border-rule-strong py-2.5 font-normal">
              {UI.evidence[locale]}
            </th>
          </tr>
        </thead>
        <tbody>
          {PROJECTS.map((project) => {
            const state = furthest(project);
            return (
              <tr key={project.slug} className="align-baseline">
                <td className="border-b border-rule py-4 pr-6 font-mono text-data text-muted tnum">
                  {year(project)}
                </td>
                <td className="border-b border-rule py-4 pr-6">
                  <Link
                    href={path(locale, 'work', project.slug)}
                    className="link-draw font-display text-lg text-ink"
                  >
                    {project.title}
                  </Link>
                </td>
                <td className="border-b border-rule py-4 text-aux text-ink-soft">
                  {state ? UI.evidenceStates[state][locale] : ''}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default async function WorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale);
  const [lead, ...rest] = PROJECTS;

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

      <section className="canvas" aria-label={UI.allWork[locale]}>
        <div data-edge="canvas">
          <Poster project={lead} locale={locale} as="h2" />
          <div className="mt-20 grid gap-x-8 gap-y-20 lg:grid-cols-2 lg:gap-y-24">
            {rest.map((project, i) => (
              <Reveal key={project.slug} delay={i % 2 === 0 ? 0 : 80}>
                <Poster project={project} locale={locale} as="h2" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Reveal as="section" className="canvas field pt-28">
        <div className="col-body">
          <Index locale={locale} />
        </div>
      </Reveal>
    </>
  );
}
