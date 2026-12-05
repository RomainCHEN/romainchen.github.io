'use client';

import { IeltsSession } from './IeltsSession';
import { IE_SESSION_UI } from '@/lib/worlds/ielts-session';
import type { Locale } from '@/content/types';
import './ielts.css';

/**
 * IELTS Coach in use: a recorded session with the agent, replayed in a
 * terminal beside the artefact the agent is working on. The study site the
 * session compiles into is shown once, in the case body's own Site section,
 * which carries the four pages and their tabs.
 */
export function IeltsSiteTabs({ locale }: { locale: Locale }) {
  const t = IE_SESSION_UI;
  return (
    <div className="ie-site">
      <div className="ie-site-tabs" role="tablist" aria-label={t.tab[locale]}>
        <button
          type="button"
          role="tab"
          id="ie-tab-session"
          aria-selected="true"
          aria-controls="ie-site-panel"
          className="ie-site-tab"
        >
          {t.tab[locale]}
        </button>
      </div>
      <div id="ie-site-panel" role="tabpanel" aria-labelledby="ie-tab-session">
        <IeltsSession locale={locale} />
      </div>
    </div>
  );
}
