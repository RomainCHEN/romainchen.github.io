import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { WorkIndex } from "@/components/WorkIndex";
import { inline } from "@/lib/inline";
import { PROJECTS } from "@/content/projects";
import { CURRENTLY } from "@/content/about";
import {
  RESEARCH_INTERESTS,
  ROLE_LINE,
  SITE,
  TAGLINE,
  UI,
  path,
} from "@/content/site";
import { asLocale, localeParams } from "@/lib/locale";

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
        locale === "en"
          ? "learning tools as research objects"
          : "把学习工具做成研究对象"
      }`,
    },
    description: TAGLINE[locale],
    alternates: { canonical: path(locale) },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = asLocale((await params).locale);

  return (
    <>
      {/* ------------------------------------------------------------------
          Opening. One sentence, set as large as it can be read comfortably,
          then the facts that qualify it. No portrait, no buttons, the first
          thing a reader should get is the claim.
         ------------------------------------------------------------------ */}
      <section className="canvas pt-20 pb-24 sm:pt-28 lg:pt-36">
        <div className="field">
          {/* The heading takes the wide column so it can be set at display
              size; the facts that qualify it return to the body column. The
              margin beside it stays empty: the masthead already carries the
              name, and a second copy of it here said nothing new. */}
          <div className="col-wide">
            {/* The heading scales with its column while keeping a rem base so
                browser text zoom (200%) scales cleanly without overflowing. */}
            <div className="@container">
              <h1
                className={`font-display text-ink tracking-[-0.022em] ${
                  locale === "zh"
                    ? "text-[clamp(1.9rem,1rem+8.5cqi,4.75rem)]"
                    : "text-[clamp(1.5rem,0.75rem+5.6cqi,3.5rem)]"
                }`}
              >
                {(() => {
                  const text = TAGLINE[locale];
                  const cut =
                    locale === "zh"
                      ? text.indexOf("。") + 1
                      : text.indexOf(". ") + 1;
                  return (
                    <>
                      <span
                        data-tagline-head
                        className="block leading-[1.02] text-balance"
                      >
                        {text.slice(0, cut)}
                      </span>
                      <span
                        className={`mt-[0.45em] block text-[max(0.46em,1rem)] leading-[1.3] tracking-[-0.01em] text-ink-soft sm:text-[0.46em] sm:leading-[1.22] ${
                          locale === "zh"
                            ? "max-w-[34ch] break-keep text-balance"
                            : "text-balance"
                        }`}
                      >
                        {text.slice(cut).trim()}
                      </span>
                    </>
                  );
                })()}
              </h1>
            </div>
          </div>

          <div className="col-body">
            <p className="mt-10 max-w-xl font-display text-lg text-ink-soft text-pretty">
              {ROLE_LINE[locale]}
            </p>

            <div className="mt-10 rule-tick pt-5">
              <p className="label">{UI.interests[locale]}</p>
              <ul
                className={`mt-3 flex flex-wrap gap-x-5 gap-y-2 ${
                  locale === "zh" ? "max-w-xl" : ""
                }`}
              >
                {RESEARCH_INTERESTS.map((interest) => (
                  <li key={interest.en} className="text-sm text-ink-soft">
                    {interest[locale]}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          Work
         ------------------------------------------------------------------ */}
      <section className="canvas pb-24" aria-labelledby="work-heading">
        <div className="field">
          <div className="col-body mb-4 flex items-baseline justify-between border-b border-rule pb-3">
            <h2 id="work-heading" className="label">
              {UI.selectedWork[locale]}
            </h2>
            <Link
              href={path(locale, "work")}
              className="link-draw font-mono text-2xs uppercase tracking-[0.14em] text-muted hover:text-ink"
            >
              {UI.allWork[locale]}
            </Link>
          </div>
        </div>
        <WorkIndex locale={locale} projects={PROJECTS} />
      </section>

      {/* ------------------------------------------------------------------
          Currently
         ------------------------------------------------------------------ */}
      <section className="canvas pb-8" aria-labelledby="currently-heading">
        <div className="field">
          <Reveal className="col-margin mb-3 lg:mb-0" as="div">
            <h2 id="currently-heading" className="label">
              {UI.currently[locale]}
            </h2>
          </Reveal>
          <Reveal className="col-body" as="div">
            <ul className="reveal-stagger space-y-4 border-t border-rule pt-6">
              {CURRENTLY[locale].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <span
                    className="mt-2.5 h-px w-6 shrink-0 bg-accent"
                    aria-hidden="true"
                  />
                  <span className="max-w-xl font-display text-lg text-ink-soft text-pretty">
                    {inline(item)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-10">
              <Link
                href={path(locale, "about")}
                className="link-draw font-mono text-2xs uppercase tracking-[0.14em] text-ink"
              >
                {locale === "en" ? "More about me" : "了解更多"}
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
