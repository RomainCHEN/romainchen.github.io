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

export type LoopView = 'prompt' | 'checks' | 'edit' | 'distil' | 'decide' | 'next';
export const LOOP_VIEWS: readonly LoopView[] = ['prompt', 'checks', 'edit', 'distil', 'decide', 'next'];

/**
 * The exercise as the teacher loop leaves it at one step: the same A2 Key
 * item throughout, and under it what that step adds. Product copy only, as on
 * the live research page.
 *
 * `view` is the step shown. The walkthrough stacks one device per step in
 * one cell and shows the current one, so moving between steps is a
 * crossfade and the device never changes height.
 */
export function PaperCraftLoopDevice({ view }: { view: LoopView }) {
  const at = LOOP_VIEWS.indexOf(view);
  return (
    <div className="pc-device frame-browser" data-view={view}>
      <div className="pc-device-head">
        <span className="pc-badge pc-badge-blue">{PC_DRAFT.exam}</span>
        <span className="pc-device-part">{PC_DRAFT.part}</span>
        <span className="pc-draft-no">{at === 5 ? PC_DRAFT.nextDraft : PC_DRAFT.draft}</span>
      </div>
      <div className="pc-device-body">
        <PcPassage />
        <PcOptions edited={at === 2} settled={at > 2} />
        <div className="pc-panel">
          <Panel view={view} />
        </div>
      </div>
    </div>
  );
}

function Panel({ view }: { view: LoopView }) {
  switch (view) {
    case 'prompt':
      return (
        <div className="pc-note">
          <p className="pc-note-k">{PC_PROMPT.head}</p>
          <p>{PC_PROMPT.spec}</p>
          <p>
            {PC_PROMPT.rules}
            <b>{PC_PROMPT.rulesNote}</b>
          </p>
        </div>
      );
    case 'checks':
      return (
        <div className="pc-checks">
          <ul>
            {PC_CHECKS.map((check) => (
              <li key={check.name} data-ok="true">
                <PcTick />
                <b>{check.name}</b>
                <em>{check.detail}</em>
              </li>
            ))}
          </ul>
          <p className="pc-retry">{PC_RETRY}</p>
        </div>
      );
    case 'edit':
      return (
        <div className="pc-note pc-note-blue">
          <p className="pc-note-k">{PC_DRAFT.editLog.when}</p>
          <p>
            {PC_DRAFT.editLog.what} <s>{PC_DRAFT.editLog.from}</s> → <b>{PC_DRAFT.editLog.to}</b>
          </p>
        </div>
      );
    case 'distil':
      return (
        <div className="pc-distil">
          <ul>
            {PC_EVIDENCE.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="pc-distil-note">{PC_EVIDENCE_NOTE}</p>
          <p className="pc-audit">
            <b>{PC_AUDIT.head}</b> {PC_AUDIT.result}
          </p>
        </div>
      );
    case 'decide':
      return (
        <div className="pc-note">
          <p className="pc-decide-t">{PC_RULE.text}</p>
          <p className="pc-decide-s">{PC_RULE.source}</p>
          <p className="pc-decide-a">
            <span className="pc-btn pc-btn-green">{PC_RULE.accept}</span>
            <span className="pc-btn">{PC_RULE.reword}</span>
            <span className="pc-btn">{PC_RULE.refuse}</span>
          </p>
        </div>
      );
    case 'next':
      return (
        <div className="pc-note pc-note-green">
          <p className="pc-note-k">{PC_NEXT.head}</p>
          <p className="pc-next-rule">{PC_NEXT.rule}</p>
          <p>{PC_NEXT.result}</p>
        </div>
      );
  }
}
