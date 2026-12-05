'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/content/types';
import { SENTENCE_PLAN, SENTENCE_TOKENS, TAMPER_AT, TAMPERED } from './data';
import { STRINGS } from './strings';

/**
 * The index-only pass, drawn stage by stage.
 *
 * The plate stays fixed and the five stages of the pipeline scroll past it.
 * Each panel in the plate belongs to one stage: the words lift and take their
 * numbers, the model is given the numbers and its reply is printed as the
 * JSON the studio's schema accepts, the words drop back into their places
 * wearing their marks, and the script is tokenised again and compared word by
 * word with what came back.
 *
 * The button is the point of the design. It hands the pass a word the model
 * wrote: "hard" comes back as "easy", the third panel carries it, and the
 * check rejects the pass. Pressing it shows what the pipeline exists to stop.
 *
 * Below `lg` nothing pins: the plate sits above the stages, the stages are a
 * plain list, and the plate shows the finished pass with the button live.
 *
 * Above it the plate holds still at the middle of the viewport. Its height
 * is measured and handed to the stylesheet, which is what lets the plate sit
 * centred without a transform that would lift it over the text above before
 * the section is scrolled to.
 */
const LAST = 4;

const STEP_LABEL: { en: string; zh: string }[] = [
  { en: 'Numbered', zh: '上浮编号' },
  { en: 'Only numbers sent', zh: '只送编号' },
  { en: 'Numbers back', zh: '编号返回' },
  { en: 'Words placed back', zh: '原样落回' },
  { en: 'Checked', zh: '逐词核对' },
];

const WEAK = [0, 3, 4];

export function Pipeline({
  stages,
  locale,
}: {
  stages: { id: string; title: { en: string; zh: string }; what: { en: string; zh: string }; why: { en: string; zh: string } }[];
  locale: Locale;
}) {
  // Start at the finished pass: without scripting, and on a phone where
  // nothing pins, the plate shows what the whole pass does.
  const [stage, setStage] = useState(4);
  const [tampered, setTampered] = useState(false);
  const [plateHeight, setPlateHeight] = useState<number | null>(null);
  const steps = useRef<(HTMLLIElement | null)[]>([]);
  const plate = useRef<HTMLDivElement>(null);
  const at = tampered ? LAST : stage;
  const failing = tampered && at === LAST;

  useEffect(() => {
    const nodes = steps.current.filter(Boolean) as HTMLLIElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setStage(Number((entry.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = plate.current;
    if (!node) throw new Error('spokely body: the pipeline plate is missing');
    const observer = new ResizeObserver(() => setPlateHeight(node.offsetHeight));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="spb-pipe">
      <div
        ref={plate}
        className="spb-pipe-plate cb-card"
        data-at={at}
        data-bad={failing ? 'true' : undefined}
        style={{ '--plate-h': plateHeight === null ? undefined : `${plateHeight}px` } as React.CSSProperties}
      >
        <Panel n={0} at={at} title={STRINGS.pipeTokens[locale]}>
          <ol className="spb-pipe-tokens">
            {SENTENCE_TOKENS.map((token, i) => (
              <li key={i}>
                <span className="spb-token-n tnum">{i}</span>
                <span>{token}</span>
              </li>
            ))}
          </ol>
        </Panel>

        <Panel n={1} at={at} title={STRINGS.pipeModel[locale]}>
          <code className="spb-pipe-json">{SENTENCE_PLAN}</code>
        </Panel>

        <Panel n={2} at={at} title={STEP_LABEL[3]![locale]}>
          <ol className="spb-pipe-tokens" data-placed="true">
            {SENTENCE_TOKENS.map((token, i) => {
              const bad = tampered && i === TAMPER_AT;
              return (
                <li
                  key={i}
                  data-weak={WEAK.includes(i) ? 'true' : undefined}
                  data-anchor={i === 1 ? 'true' : undefined}
                  data-nucleus={i === 5 ? 'true' : undefined}
                  data-bad={bad ? 'true' : undefined}
                >
                  <span className="spb-token-n tnum">{i}</span>
                  <span>{bad ? TAMPERED : token}</span>
                </li>
              );
            })}
          </ol>
        </Panel>

        <Panel n={3} at={at} title={STRINGS.pipeCheck[locale]}>
          <p className="spb-pipe-compare">
            {SENTENCE_TOKENS.map((token, i) => {
              const bad = failing && i === TAMPER_AT;
              return (
                <span key={i} data-bad={bad ? 'true' : undefined}>
                  {bad ? TAMPERED : token}
                </span>
              );
            })}
          </p>
          <p className="spb-pipe-verdict" data-bad={failing ? 'true' : undefined}>
            {failing ? STRINGS.pipeReject[locale] : STRINGS.pipePass[locale]}
          </p>
        </Panel>

        <button type="button" className="spb-pipe-button" aria-pressed={tampered} onClick={() => setTampered((on) => !on)}>
          {tampered ? STRINGS.pipeUndo[locale] : STRINGS.pipeTamper[locale]}
        </button>
      </div>

      <ol className="spb-pipe-steps" aria-label={STRINGS.pipeLabel[locale]}>
        {stages.map((item, i) => (
          <li
            key={item.id}
            ref={(node) => {
              steps.current[i] = node;
            }}
            data-i={i}
            aria-current={!tampered && i === stage ? 'step' : undefined}
            className={!tampered && i === stage ? 'cb-card' : undefined}
          >
            <button
              type="button"
              onClick={() => {
                setTampered(false);
                setStage(i);
                steps.current[i]?.scrollIntoView({
                  block: 'center',
                  behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                });
              }}
            >
              <span className="spb-pipe-n tnum">{item.id}</span>
              <span className="spb-pipe-head">{item.title[locale]}</span>
              <span className="spb-pipe-tag cb-pill" data-quiet="true">{STEP_LABEL[i]![locale]}</span>
            </button>
            <p className="spb-pipe-what">{item.what[locale]}</p>
            <p className="spb-pipe-why">{item.why[locale]}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Panel({
  n,
  at,
  title,
  children,
}: {
  n: number;
  at: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="spb-pipe-panel" data-on={at >= n ? 'true' : undefined}>
      <p className="spb-pipe-tag">{title}</p>
      {children}
    </div>
  );
}
