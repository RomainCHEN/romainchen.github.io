import { LOCALES, type Locale, type Project } from '@/content/types';

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Params for generateStaticParams on every [locale] route. */
export function localeParams(): { locale: Locale }[] {
  return LOCALES.map((locale) => ({ locale }));
}

/** Narrow the awaited route param, falling back to English on nonsense input. */
export function asLocale(value: string | undefined): Locale {
  return value && isLocale(value) ? value : 'en';
}

export const HTML_LANG: Record<Locale, string> = {
  en: 'en',
  zh: 'zh-Hans',
};

/** A project's title as a page in this language shows it. */
export function projectTitle(project: Pick<Project, 'title' | 'titleZh'>, locale: Locale): string {
  return locale === 'zh' && project.titleZh ? project.titleZh : project.title;
}

/**
 * A project's display title for a chapter heading. The Chinese thesis titles
 * carry the full official subtitle after a colon; the heading uses only the
 * part before it, so a 35-character subtitle never fills the copy column. The
 * full title stays on the index and on the case study itself.
 */
export function chapterTitle(project: Pick<Project, 'title' | 'titleZh'>, locale: Locale): string {
  const title = projectTitle(project, locale);
  if (locale !== 'zh') return title;
  const colon = title.indexOf('：');
  return colon > 0 ? title.slice(0, colon) : title;
}
