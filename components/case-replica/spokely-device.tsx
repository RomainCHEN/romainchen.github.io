'use client';

import { Fragment, useRef, useState, type KeyboardEvent } from 'react';
import { UI } from '@/content/site';
import type { L, Locale } from '@/content/types';
import './spokely-device.css';

/**
 * Spokely's pipeline as five stations over one real passage.
 *
 * The passage is the "Conference talk" sample's second chunk (37 tokens), and
 * every station shows that chunk's own product, captured from the Spokely
 * repository: the tokens `tokenizeScript` freezes, the model's verbatim reply
 * (`.tmp/raw-corpus.json`), the groups `normalizePlan` returns
 * (`tests/fixtures/score-samples.json`, which the current normaliser
 * reproduces), what `auditGroups` says about them, and the client's own
 * comparison of the flattened tokens with a fresh tokenisation. Nothing here
 * is drawn that the repository does not produce.
 */
type Stress = 0 | 1 | 2;

interface PlanToken {
  text: string;
  stress: Stress;
}

interface PlanGroup {
  /** The chunk's token indices the group spans, inclusive. */
  range: [number, number];
  /** Index of the nucleus inside the group. */
  nucleus: number;
  anchor?: number;
  tone: string;
  pause: string;
  confidence?: number;
  tokens: PlanToken[];
}

/** Which chunk of the sample the stations follow (0-based). */
const CHUNK = 1;
/** Token counts of the sample's four chunks. */
const CHUNK_SIZES = [25, 37, 30, 21];

const TOKENS = [
  'A', 'team', 'I', 'worked', 'with', 'spent', 'three', 'years', 'listening.', 'They',
  'recorded', 'four', 'hundred', 'presentations,', 'and', 'we', 'asked', 'listeners', 'one',
  'question:', 'how', 'much', 'effort', 'did', 'that', 'take?', 'Prosody', 'was', 'part', 'of',
  'the', 'answer', '—', 'not', 'the', 'whole', 'answer.',
];

/** The model's reply, verbatim: one group a line, in the order it wrote them. */
const RAW_PLAN = [
  '{"start":0,"end":4,"nucleus":1,"anchor":3,"tone":"fall","pause":"none","confidence":0.8,"stress":{"0":0,"1":2,"3":1,"4":0},"weak":[0,4],"join":[0],"peaks":{"1":"tea"}}',
  '{"start":5,"end":8,"nucleus":7,"anchor":5,"tone":"fall","pause":"breath","confidence":0.85,"stress":{"5":1,"6":1,"7":2},"weak":[],"peaks":{"7":"lis"}}',
  '{"start":9,"end":13,"nucleus":12,"anchor":10,"tone":"fall","pause":"micro","confidence":0.85,"stress":{"9":0,"10":1,"11":1,"12":2},"weak":[9],"peaks":{"10":"cord","12":"hun"}}',
  '{"start":14,"end":19,"nucleus":18,"anchor":16,"tone":"fall","pause":"micro","confidence":0.8,"stress":{"14":0,"15":0,"16":1,"17":1,"18":2},"weak":[14,15],"peaks":{"18":"ques"}}',
  '{"start":20,"end":25,"nucleus":22,"anchor":25,"tone":"fall","pause":"breath","confidence":0.8,"stress":{"20":1,"21":1,"22":2,"23":0,"24":0,"25":1},"weak":[23,24],"peaks":{"22":"ef"}}',
  '{"start":26,"end":31,"nucleus":28,"anchor":26,"tone":"fall","pause":"micro","confidence":0.8,"stress":{"26":1,"27":0,"28":2,"29":0,"30":0,"31":1},"weak":[27,29,30],"peaks":{"26":"pros","28":"part"}}',
  '{"start":32,"end":36,"nucleus":35,"anchor":36,"tone":"fall-rise","pause":"breath","confidence":0.75,"stress":{"32":0,"33":0,"34":0,"35":2,"36":1},"weak":[33,34],"peaks":{"35":"whole"}}',
];

/** The same tokens after the normaliser. */
const GROUPS: PlanGroup[] = [
  {
    range: [0, 8], nucleus: 7, anchor: 5, tone: 'fall', pause: 'breath', confidence: 0.85,
    tokens: [
      { text: 'A', stress: 0 }, { text: 'team', stress: 1 }, { text: 'I', stress: 0 },
      { text: 'worked', stress: 1 }, { text: 'with', stress: 0 }, { text: 'spent', stress: 2 },
      { text: 'three', stress: 1 }, { text: 'years', stress: 2 }, { text: 'listening.', stress: 1 },
    ],
  },
  {
    range: [9, 13], nucleus: 3, tone: 'fall-rise', pause: 'micro', confidence: 0.85,
    tokens: [
      { text: 'They', stress: 0 }, { text: 'recorded', stress: 1 }, { text: 'four', stress: 1 },
      { text: 'hundred', stress: 2 }, { text: 'presentations,', stress: 1 },
    ],
  },
  {
    range: [14, 19], nucleus: 4, anchor: 2, tone: 'fall', pause: 'micro', confidence: 0.8,
    tokens: [
      { text: 'and', stress: 0 }, { text: 'we', stress: 0 }, { text: 'asked', stress: 2 },
      { text: 'listeners', stress: 1 }, { text: 'one', stress: 2 }, { text: 'question:', stress: 1 },
    ],
  },
  {
    range: [20, 25], nucleus: 2, tone: 'fall', pause: 'breath', confidence: 0.8,
    tokens: [
      { text: 'how', stress: 1 }, { text: 'much', stress: 1 }, { text: 'effort', stress: 2 },
      { text: 'did', stress: 0 }, { text: 'that', stress: 0 }, { text: 'take?', stress: 1 },
    ],
  },
  {
    range: [26, 31], nucleus: 2, anchor: 0, tone: 'fall', pause: 'micro', confidence: 0.8,
    tokens: [
      { text: 'Prosody', stress: 2 }, { text: 'was', stress: 0 },
      { text: 'part', stress: 2 }, { text: 'of', stress: 0 }, { text: 'the', stress: 0 },
      { text: 'answer', stress: 1 },
    ],
  },
  {
    range: [32, 36], nucleus: 4, tone: 'fall-rise', pause: 'breath', confidence: 0.75,
    tokens: [
      { text: '—', stress: 0 }, { text: 'not', stress: 0 }, { text: 'the', stress: 0 },
      { text: 'whole', stress: 1 }, { text: 'answer.', stress: 2 },
    ],
  },
];

/** What the normaliser reported on this chunk. */
const NORMALISER_WARNINGS = [
  'repaired 1 mid-phrase group break(s)',
  'kept a 9-word group to avoid a mid-phrase cut',
];

/** What the audit reported on the normalised groups. */
const AUDIT_ISSUES = ['group 1: too long (9)', 'group 6: weak content “—”'];

/** The groups whose span the normaliser changed: no raw group covers it. */
const REPAIRED = new Set(
  GROUPS.flatMap((group, i) => {
    const raw = RAW_PLAN.some((line) => line.startsWith(`{"start":${group.range[0]},"end":${group.range[1]},`));
    return raw ? [] : [i];
  }),
);

/** The flattened tokens, as the client compares them with a fresh tokenisation. */
const FLAT = GROUPS.flatMap((group) => group.tokens.map((token) => token.text));
if (FLAT.length !== TOKENS.length || FLAT.some((text, i) => text !== TOKENS[i])) {
  throw new Error('spokely device: the plan does not reconstruct the chunk token for token');
}

const COPY = {
  stages: { en: 'The five stages of an index-only pass', zh: '只返回词下标的五个阶段' },
  chunks: { en: 'Chunks', zh: '文本块' },
  tokens: { en: 'Frozen tokens', zh: '锁定的词元' },
  model: { en: 'The model returns', zh: '模型返回' },
  normalised: { en: 'After the normaliser', zh: '规范修复后' },
  audit: { en: 'Audit', zh: '结构审计' },
  check: { en: 'Fresh tokenisation of the script', zh: '原稿重新分词' },
  pass: { en: 'Every token matches the script', zh: '每个词元都与原稿一致' },
  repaired: { en: 'repaired', zh: '已修复' },
  passage: { en: 'talk', zh: '讲稿' },
  chunk: { en: 'chunk', zh: '文本块' },
  token: { en: 'tokens', zh: '词元' },
} satisfies Record<string, L>;

/** Where each station's product comes from in the Spokely repository. */
const SOURCE = [
  'src/lib/score/tokenize.ts',
  '.tmp/raw-corpus.json',
  'src/lib/score/normalize.ts',
  'src/lib/score/audit.ts',
  'src/components/studio/studio-client.tsx',
];

export interface PipelineStage {
  id: string;
  title: string;
  what: string;
  why: string;
}

/** What each station's panel shows, in the order of the pipeline's stages. */
const LABEL = [COPY.tokens, COPY.model, COPY.normalised, COPY.audit, COPY.check];

export function SpokelyPipeline({ stages, locale }: { stages: PipelineStage[]; locale: Locale }) {
  if (stages.length !== LABEL.length) throw new Error('spokely device: the pipeline no longer has five stages');
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = stages[at];

  /** Arrow keys move along the line, as a tab list does. */
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = stages.length - 1;
    const next =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? (at + 1) % stages.length
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? (at - 1 + stages.length) % stages.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : -1;
    if (next < 0) return;
    event.preventDefault();
    setAt(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="spokely-device device">
      <div className="spokely-device-stations" role="tablist" aria-label={COPY.stages[locale]} onKeyDown={onKeyDown}>
        {stages.map((item, i) => (
          <button
            key={item.id}
            ref={(node) => {
              tabs.current[i] = node;
            }}
            type="button"
            role="tab"
            id={`spokely-tab-${i}`}
            aria-selected={i === at}
            aria-controls="spokely-panel"
            tabIndex={i === at ? 0 : -1}
            className="spokely-device-station"
            onClick={() => setAt(i)}
          >
            <span className="spokely-device-station-n">{item.id}</span>
            <span className="spokely-device-station-name">{item.title}</span>
          </button>
        ))}
      </div>

      <div className="spokely-device-panel" role="tabpanel" id="spokely-panel" aria-labelledby={`spokely-tab-${at}`}>
        <header className="spokely-device-head">
          <span className="spokely-device-n">{stage.id}</span>
          <h3>{stage.title}</h3>
          <span className="spokely-device-passage">
            {`${COPY.passage[locale]} · ${COPY.chunk[locale]} ${CHUNK + 1}/${CHUNK_SIZES.length} · ${TOKENS.length} ${COPY.token[locale]}`}
          </span>
        </header>

        {/* Keyed on the stage, so the panel's one motion is the change of station. */}
        <div className="spokely-device-art" key={stage.id}>
          <div className="spokely-device-arthead">
            <span>{LABEL[at][locale]}</span>
            <code lang="en">{SOURCE[at]}</code>
          </div>
          <div className="spokely-device-body">
            {at === 0 ? <Tokenise locale={locale} /> : null}
            {at === 1 ? <ModelReply locale={locale} /> : null}
            {at === 2 ? <Normalised locale={locale} /> : null}
            {at === 3 ? <Audited locale={locale} /> : null}
            {at === 4 ? <Checked locale={locale} /> : null}
          </div>
        </div>

        <dl className="spokely-device-notes">
          <div>
            <dt>{UI.what[locale]}</dt>
            <dd>{stage.what}</dd>
          </div>
          <div>
            <dt>{UI.why[locale]}</dt>
            <dd>{stage.why}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/** Station 1: the chunk's tokens, numbered as the model is given them, and where the chunk sits. */
function Tokenise({ locale }: { locale: Locale }) {
  return (
    <>
      <ol className="spokely-device-tokens">
        {TOKENS.map((token, i) => (
          <li key={i}>
            <i>{i}</i>
            <span lang="en">{token}</span>
          </li>
        ))}
      </ol>
      <div className="spokely-device-chunks">
        <span>{COPY.chunks[locale]}</span>
        <ol aria-label={COPY.chunks[locale]}>
          {CHUNK_SIZES.map((size, i) => (
            <li key={i} data-on={i === CHUNK ? 'true' : undefined} style={{ flexGrow: size }}>
              <b>{i + 1}</b>
              <span>{size}</span>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

/** Station 2: the model's reply as it wrote it. */
function ModelReply({ locale }: { locale: Locale }) {
  return (
    <pre className="spokely-device-json" lang="en" role="region" aria-label={COPY.model[locale]} tabIndex={0}>
      <code>{`{"groups":[\n  ${RAW_PLAN.join(',\n  ')}\n]}`}</code>
    </pre>
  );
}

/** Station 3: the normaliser's groups, and what it reported. */
function Normalised({ locale }: { locale: Locale }) {
  return (
    <>
      <Groups locale={locale} />
      <ul className="spokely-device-warnings" lang="en">
        {NORMALISER_WARNINGS.map((warning) => (
          <li key={warning}>{warning}</li>
        ))}
      </ul>
    </>
  );
}

/** Station 4: the same groups, with the audit's findings under the groups they name. */
function Audited({ locale }: { locale: Locale }) {
  return <Groups locale={locale} audit />;
}

/** Station 5: the flattened tokens against the fresh tokenisation, one by one. */
function Checked({ locale }: { locale: Locale }) {
  const matched = FLAT.filter((text, i) => text === TOKENS[i]).length;
  return (
    <>
      <ol className="spokely-device-tokens" data-checked="true">
        {FLAT.map((token, i) => (
          <li key={i} data-bad={token === TOKENS[i] ? undefined : 'true'}>
            <i>{i}</i>
            <span lang="en">{token}</span>
            <b aria-hidden="true">{token === TOKENS[i] ? '✓' : '✗'}</b>
          </li>
        ))}
      </ol>
      <p className="spokely-device-verdict">
        <b>{`${matched} / ${TOKENS.length}`}</b>
        {COPY.pass[locale]}
      </p>
    </>
  );
}

/** The normalised groups, one row each: span, tokens by stress, tone and pause. */
function Groups({ locale, audit = false }: { locale: Locale; audit?: boolean }) {
  return (
    <ol className="spokely-device-groups">
      {GROUPS.map((group, g) => {
        const issue = audit ? AUDIT_ISSUES.find((text) => text.startsWith(`group ${g + 1}:`)) : undefined;
        const repaired = !audit && REPAIRED.has(g);
        return (
          <li key={g} data-flag={issue ? 'true' : undefined} data-repaired={repaired ? 'true' : undefined}>
            <span className="spokely-device-range">{`${group.range[0]}–${group.range[1]}`}</span>
            <p className="spokely-device-line" lang="en">
              {group.tokens.map((token, i) => (
                <Fragment key={i}>
                  {i > 0 ? ' ' : null}
                  <span
                    data-stress={token.stress}
                    data-nucleus={i === group.nucleus ? 'true' : undefined}
                    data-anchor={i === group.anchor ? 'true' : undefined}
                  >
                    {token.text}
                  </span>
                </Fragment>
              ))}
            </p>
            <span className="spokely-device-meta">
              {/* The product's own strings are English; the tag beside them is the reader's language. */}
              <span lang="en">{[group.tone, group.pause, group.confidence].filter((value) => value !== undefined).join(' · ')}</span>
              {repaired ? <em className="spokely-device-tag">{COPY.repaired[locale]}</em> : null}
            </span>
            {issue ? (
              <p className="spokely-device-issue" lang="en">
                {issue}
              </p>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
