import { PC_DRAFT } from '@/lib/worlds/papercraft';

/**
 * Pieces of PaperCraft's review workspace that the stage and the case study's
 * walkthrough both draw: the exercise header, the passage with its gap, and
 * the three options, with option C either as drafted or as the teacher left
 * it. Product copy only (lib/worlds/papercraft.ts).
 */

export function PcBadges({ draft }: { draft: string }) {
  return (
    <header className="pc-head">
      <span className="pc-badge pc-badge-blue">{PC_DRAFT.badges[0]}</span>
      <span className="pc-badge pc-badge-orange">{PC_DRAFT.badges[1]}</span>
      <span className="pc-draft-no">{draft}</span>
    </header>
  );
}

export function PcPassage() {
  const [before, gap, after] = PC_DRAFT.passage;
  return (
    <p className="pc-passage">
      {before}
      <span className="pc-gap">{gap}</span>
      {after}
    </p>
  );
}

/**
 * The options. `edited` strikes "visit" in orange and writes "drive" beside
 * it in green; `settled` shows only "drive", as a later view of the same item
 * does once the edit is history.
 */
export function PcOptions({ edited, settled = false }: { edited: boolean; settled?: boolean }) {
  return (
    <ol className="pc-options">
      {PC_DRAFT.options.map((option) => {
        const isEdit = 'edit' in option;
        return (
          <li
            key={option.letter}
            className={`pc-option ${'key' in option ? 'pc-option-key' : ''}`}
            data-edit={isEdit ? (settled ? 'settled' : edited ? 'true' : 'false') : undefined}
          >
            <span className="pc-letter">{option.letter}</span>
            {isEdit && settled ? (
              <span>{option.edit}</span>
            ) : isEdit ? (
              <>
                <span className="pc-old">{option.text}</span>
                <span className="pc-new">{option.edit}</span>
              </>
            ) : (
              <span>{option.text}</span>
            )}
            {'key' in option ? <span className="pc-key">{PC_DRAFT.keyLabel}</span> : null}
          </li>
        );
      })}
    </ol>
  );
}

/** A tick in a round seat, which pops in when its check passes. */
export function PcTick() {
  return <span className="pc-tick" aria-hidden="true" />;
}
