import { PcOptions, PcPassage, PcTick } from './PaperCraftParts';
import {
  PC_AUDIT,
  PC_CHECKS,
  PC_DRAFT,
  PC_EVIDENCE,
  PC_EVIDENCE_NOTE,
  PC_NEXT,
  PC_PROMPT,
  PC_RETRY,
  PC_RULE,
} from '@/lib/worlds/papercraft';
import type { Locale } from '@/content/types';

export type LoopView = 'prompt' | 'checks' | 'edit' | 'distil' | 'decide' | 'next';
export const LOOP_VIEWS: readonly LoopView[] = ['prompt', 'checks', 'edit', 'distil', 'decide', 'next'];

/**
 * The exercise as the teacher loop leaves it at one step: the same A2 Key
 * item throughout, and under it what that step adds. Exam text stays English;
 * interface chrome and workflow annotations follow the active locale.
 *
 * `view` is the step shown. The walkthrough stacks one device per step in
 * one cell and shows the current one, so moving between steps is a
 * crossfade and the device never changes height.
 */
export function PaperCraftLoopDevice({ view, locale = 'en' }: { view: LoopView; locale?: Locale }) {
  const at = LOOP_VIEWS.indexOf(view);
  return (
    <div className="pc-device frame-browser" data-view={view}>
      <div className="pc-device-head">
        <span className="pc-badge pc-badge-blue">{PC_DRAFT.exam}</span>
        <span className="pc-device-part">{PC_DRAFT.part[locale]}</span>
        <span className="pc-draft-no">{at === 5 ? PC_DRAFT.nextDraft[locale] : PC_DRAFT.draft[locale]}</span>
      </div>
      <div className="pc-device-body">
        <PcPassage />
        <PcOptions edited={at === 2} settled={at > 2} locale={locale} />
        <div className="pc-panel">
          <Panel view={view} locale={locale} />
        </div>
      </div>
    </div>
  );
}

function Panel({ view, locale }: { view: LoopView; locale: Locale }) {
  switch (view) {
    case 'prompt':
      return (
        <div className="pc-note">
          <p className="pc-note-k">{PC_PROMPT.head[locale]}</p>
          <p>{PC_PROMPT.spec[locale]}</p>
          <p>
            {PC_PROMPT.rules[locale]}
            <b>{PC_PROMPT.rulesNote[locale]}</b>
          </p>
        </div>
      );
    case 'checks':
      return (
        <div className="pc-checks">
          <ul>
            {PC_CHECKS.map((check) => (
              <li key={check.name.en} data-ok="true">
                <PcTick />
                <b>{check.name[locale]}</b>
                <em>{check.detail[locale]}</em>
              </li>
            ))}
          </ul>
          <p className="pc-retry">{PC_RETRY[locale]}</p>
        </div>
      );
    case 'edit':
      return (
        <div className="pc-note pc-note-blue">
          <p className="pc-note-k">{PC_DRAFT.editLog.when[locale]}</p>
          <p>
            {PC_DRAFT.editLog.what[locale]} <s>{PC_DRAFT.editLog.from}</s> → <b>{PC_DRAFT.editLog.to}</b>
          </p>
        </div>
      );
    case 'distil':
      return (
        <div className="pc-distil">
          <ul>
            {PC_EVIDENCE.map((line) => (
              <li key={line.en}>{line[locale]}</li>
            ))}
          </ul>
          <p className="pc-distil-note">{PC_EVIDENCE_NOTE[locale]}</p>
          <p className="pc-audit">
            <b>{PC_AUDIT.head[locale]}</b> {PC_AUDIT.result[locale]}
          </p>
        </div>
      );
    case 'decide':
      return (
        <div className="pc-note">
          <p className="pc-decide-t">{PC_RULE.text[locale]}</p>
          <p className="pc-decide-s">{PC_RULE.source[locale]}</p>
          <p className="pc-decide-a">
            <span className="pc-btn pc-btn-green">{PC_RULE.accept[locale]}</span>
            <span className="pc-btn">{PC_RULE.reword[locale]}</span>
            <span className="pc-btn">{PC_RULE.refuse[locale]}</span>
          </p>
        </div>
      );
    case 'next':
      return (
        <div className="pc-note pc-note-green">
          <p className="pc-note-k">{PC_NEXT.head[locale]}</p>
          <p className="pc-next-rule">{PC_NEXT.rule[locale]}</p>
        </div>
      );
  }
}
