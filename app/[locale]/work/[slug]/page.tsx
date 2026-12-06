import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  CaseReplica,
  genericCase,
  groundedTranscreationCase,
  ieltsCoachCase,
  papercraftCase,
  spokelyCase,
  transcreationCase,
  type ReplicaCase,
} from '@/components/case-replica';
import { getProject, projectSlugs } from '@/content/projects';
import { LOCALES, type Locale, type Project } from '@/content/types';
import { ecMono, ecSans } from '@/lib/fonts';
import { asLocale, projectTitle } from '@/lib/locale';
import { alternates, social } from '@/lib/meta';
import '@/app/case-replica.css';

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
  const sep = locale === 'zh' ? (title.includes('：') ? ' · ' : '：') : ': ';
  return {
    title: `${title}${sep}${project.subtitle[locale]}`,
    description: project.blurb[locale],
    alternates: alternates(locale, 'work', slug),
    openGraph: social(
      locale,
      title,
      project.blurb[locale],
      project.hero ? { url: project.hero.src, alt: project.hero.alt[locale] } : undefined,
    ),
  };
}

/**
 * How each project fills the replica layout. A project without an adapter of
 * its own renders from its content alone.
 */
const ADAPTERS: Record<string, (project: Project, locale: Locale) => ReplicaCase> = {
  papercraft: papercraftCase,
  spokely: spokelyCase,
  'grounded-transcreation': groundedTranscreationCase,
  transcreation: transcreationCase,
  'ielts-coach': ieltsCoachCase,
};

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = asLocale(rawLocale);
  const project = getProject(slug);
  if (!project) notFound();

  const data = (ADAPTERS[slug] ?? genericCase)(project, locale);

  return (
    <div className={`${ecSans.variable} ${ecMono.variable}`}>
      <CaseReplica data={data} locale={locale} />
    </div>
  );
}
