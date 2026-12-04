import type { Metadata } from 'next';
import Link from 'next/link';
import { Document, BASE_METADATA } from '@/components/Document';
import { NotFoundMark } from '@/components/NotFoundMark';
import { UI, path } from '@/content/site';

export const metadata: Metadata = {
  ...BASE_METADATA,
  title: `${UI.notFoundTitle.en} · ${UI.notFoundTitle.zh}`,
  description: `${UI.notFoundBody.en} ${UI.notFoundBody.zh}`,
  robots: { index: false, follow: true },
};

/**
 * A static export produces a single 404 document, so this page cannot know the
 * visitor's locale. It shows both languages rather than guessing. The site has
 * no single root layout to compose it from, so it renders its own document.
 *
 * The one joke the site allows itself: the title is set as a learner's draft
 * and corrected on the page in red pen, struck through and rewritten above, the
 * way every other mark on this site is drawn. The English is the page's one
 * heading; the Chinese is its counterpart, in its own language, as a paragraph.
 */
export default function NotFound() {
  const d = UI.notFoundDraft;
  return (
    <Document lang="en">
      <main id="main" className="canvas flex min-h-dvh flex-col justify-center py-24">
        <NotFoundMark
          title={UI.notFoundTitle.en}
          lead={d.lead.en}
          draft={d.draft.en}
          fix={d.fix.en}
          lang="en"
          className="text-5xl sm:text-7xl"
        />
        <div className="mt-8">
          <NotFoundMark
            as="p"
            title={UI.notFoundTitle.zh}
            lead={d.lead.zh}
            draft={d.draft.zh}
            fix={d.fix.zh}
            lang="zh-Hans"
            className="text-3xl text-ink-soft sm:text-4xl"
          />
        </div>

        <div className="mt-10 max-w-xl space-y-2">
          <p className="prose-body text-base">{UI.notFoundBody.en}</p>
          <p className="text-base leading-relaxed text-ink-soft" lang="zh-Hans">
            {UI.notFoundBody.zh}
          </p>
        </div>

        <nav aria-label="Site" className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-aux">
          <Link href={path('en')} className="link-draw text-ink">
            Home
          </Link>
          <Link href={path('en', 'work')} className="link-draw text-ink">
            Work
          </Link>
          <Link href={path('en', 'about')} className="link-draw text-ink">
            About
          </Link>
          <Link href={path('en', 'cv')} className="link-draw text-ink">
            CV
          </Link>
          <Link href={path('zh')} className="link-draw text-ink-soft" lang="zh-Hans">
            中文
          </Link>
        </nav>
      </main>
    </Document>
  );
}
