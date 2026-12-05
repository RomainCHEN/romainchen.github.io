'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  IE_SESSION_BEFORE_DIFF,
  IE_SESSION_CARD,
  IE_SESSION_FORM,
  IE_SESSION_MOMENTS,
  IE_SESSION_TURNS,
  IE_SESSION_UI,
  type SessionLine,
} from '@/lib/worlds/ielts-session';
import type { Locale } from '@/content/types';
import './ielts-session.css';

type Item = { moment: number; line: SessionLine };

const ITEMS: Item[] = IE_SESSION_TURNS.flatMap((t, moment) => t.lines.map((line) => ({ moment, line })));
/** Index one past each moment's last item. */
const ENDS = IE_SESSION_MOMENTS.map((_, m) => ITEMS.findLastIndex((it) => it.moment === m) + 1);

const TYPE_MS = 32;
const PAUSE_AFTER_TYPING = 700;

/**
 * Wait before showing item i, from the recorded timestamps: the gap since the
 * previous line in the same turn, compressed so a 60-second turn plays in a
 * few seconds while slow steps still feel slower than fast ones.
 */
function gap(i: number): number {
  const prev = ITEMS[i - 1]?.line;
  const cur = ITEMS[i].line;
  if (!prev || cur.role === 'learner') return 900;
  const from = prev.role === 'learner' ? 0 : prev.at + (prev.role === 'tool' ? prev.ms : 0);
  const delta = Math.max(0, cur.at - from);
  return Math.min(2200, Math.max(380, delta * 0.12));
}

const seconds = (ms: number) => `${(ms / 1000).toFixed(1)}s`;

/**
 * The recorded IELTS Coach session, replayed in a terminal. Before hydration,
 * without JS and under prefers-reduced-motion the whole session is shown; once
 * the terminal scrolls into view the replay starts from the first line. The
 * learner's prompts type out, agent replies land as blocks, and each tool call
 * is one line that opens to its input and output. Beside the terminal, the
 * moment's artefact: the learner's state, the discovery form, the answer card.
 */
export function IeltsSession({ locale }: { locale: Locale }) {
  const [shown, setShown] = useState(ITEMS.length);
  const [typed, setTyped] = useState(0);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const t = IE_SESSION_UI;

  // Start once, on first view, unless motion is reduced. Until then the
  // whole session stays on screen, as the server rendered it.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = root.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setShown(0);
        setPlaying(true);
      },
      { threshold: 0.35 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // One timer per step: type the learner's next character, or reveal the next line.
  useEffect(() => {
    if (!playing || shown >= ITEMS.length) return;
    const line = ITEMS[shown].line;
    if (line.role === 'learner') {
      if (typed === 0) {
        const id = setTimeout(() => setTyped(1), gap(shown));
        return () => clearTimeout(id);
      }
      const id = setTimeout(
        () => {
          if (typed < line.text.length) setTyped(typed + 1);
          else {
            setTyped(0);
            setShown(shown + 1);
          }
        },
        typed < line.text.length ? TYPE_MS : PAUSE_AFTER_TYPING,
      );
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => setShown(shown + 1), gap(shown));
    return () => clearTimeout(id);
  }, [playing, shown, typed]);

  // Keep the newest line in view inside the terminal, never scrolling the page.
  useEffect(() => {
    const el = log.current;
    if (el && playing) el.scrollTop = el.scrollHeight;
  }, [shown, typed, playing]);

  const done = shown >= ITEMS.length;
  /** The moment of the newest line on screen. */
  const moment = shown === 0 ? 0 : ITEMS[shown - 1].moment;

  // Both show a whole moment at once and hold there; 重播 restarts the replay.
  const jump = (m: number) => {
    setPlaying(false);
    setTyped(0);
    setShown(ENDS[m]);
    // Bring the moment's first line to the top of the terminal.
    requestAnimationFrame(() => {
      const el = log.current;
      const head = el?.querySelector<HTMLElement>(`[data-moment='${m}']`);
      if (el && head) el.scrollTop = head.offsetTop - 14;
    });
  };
  const next = () => jump(shown < ENDS[moment] ? moment : Math.min(moment + 1, ENDS.length - 1));
  const replay = () => {
    setTyped(0);
    setShown(0);
    setPlaying(true);
  };

  // The artefact follows the line that produced it: the form once the server
  // starts, the answer card once the agent edits ielts_answers.html.
  const panel = useMemo(() => {
    const seen = ITEMS.slice(0, shown).map((it) => it.line);
    const has = (f: (l: SessionLine) => boolean) => seen.some(f);
    const revised = has((l) => l.role === 'tool' && l.name === 'Edit' && l.input.includes(IE_SESSION_CARD.after));
    if (has((l) => l.role === 'tool' && l.name === 'Edit' && l.input.includes('D4'))) return revised ? 'revised' : 'card';
    if (has((l) => l.role === 'tool' && l.head.includes('topic_form_server'))) return 'form';
    return 'state';
  }, [shown]);

  return (
    <div className="ies" ref={root}>
      <div className="ies-main">
        <div className="ies-term">
          <div className="ies-chrome" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>claude · ielts-run</span>
          </div>
          <div className="ies-log" ref={log} role="log" aria-label={t.log[locale]} tabIndex={0}>
            {ITEMS.slice(0, shown + (typed > 0 ? 1 : 0)).map((it, i) => (
              <Line key={i} item={it} typing={i === shown ? typed : undefined} first={i === 0 || ITEMS[i - 1].moment !== it.moment} locale={locale} />
            ))}
            {playing && typed === 0 && !done ? <span className="ies-wait" aria-hidden="true" /> : null}
          </div>
        </div>
        <aside className="ies-side" aria-label={t.side[locale]}>
          <Panel kind={panel} locale={locale} />
        </aside>
      </div>
      <div className="ies-controls">
        <button type="button" className="ies-btn" onClick={replay}>
          {t.replay[locale]}
        </button>
        <button type="button" className="ies-btn" onClick={next} disabled={done}>
          {t.next[locale]}
        </button>
        <ol className="ies-steps" aria-label={t.steps[locale]}>
          {IE_SESSION_MOMENTS.map((m, i) => (
            <li key={m.key}>
              <button
                type="button"
                className="ies-step"
                aria-current={i === moment ? 'step' : undefined}
                data-state={i < moment || done ? 'done' : i === moment ? 'now' : 'todo'}
                onClick={() => jump(i)}
              >
                <span className="ies-step-n">{i + 1}</span>
                {m.label[locale]}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Line({ item, typing, first, locale }: { item: Item; typing?: number; first: boolean; locale: Locale }) {
  const { line } = item;
  const sep = first ? (
    <p className="ies-moment" data-moment={item.moment}>
      {item.moment + 1} · {IE_SESSION_MOMENTS[item.moment].label[locale]}
    </p>
  ) : null;
  if (line.role === 'learner') {
    const text = typing === undefined ? line.text : line.text.slice(0, typing);
    return (
      <>
        {sep}
        <p className="ies-learner">
          <span className="ies-prompt" aria-hidden="true">
            &gt;{' '}
          </span>
          {text}
          {typing !== undefined ? <span className="ies-caret" aria-hidden="true" /> : null}
        </p>
      </>
    );
  }
  if (line.role === 'agent') {
    return (
      <>
        {sep}
        <p className="ies-agent">
          <span className="ies-dot" aria-hidden="true">
            ⏺
          </span>
          <span className="ies-agent-t">{line.text}</span>
        </p>
      </>
    );
  }
  return (
    <>
      {sep}
      <details className="ies-tool">
        <summary>
          <span className="ies-dot ies-dot-tool" aria-hidden="true">
            ⏺
          </span>
          <span className="ies-tool-n">{line.name}</span>
          <span className="ies-tool-h" data-truncate title={line.head}>
            {line.head}
          </span>
          <span className="ies-tool-ms">{seconds(line.ms)}</span>
        </summary>
        {line.input ? <pre className="ies-pre">{line.input}</pre> : null}
        {line.output ? <pre className="ies-pre ies-out">{line.output}</pre> : null}
      </details>
    </>
  );
}

function Panel({ kind, locale }: { kind: 'state' | 'form' | 'card' | 'revised'; locale: Locale }) {
  const t = IE_SESSION_UI;
  const card = useRef<HTMLElement>(null);

  // After the revision, scroll the card (never the page) to the changed sentence.
  useEffect(() => {
    const el = card.current;
    const ins = el?.querySelector('ins');
    if (kind === 'revised' && el && ins) el.scrollTop = ins.getBoundingClientRect().top - el.getBoundingClientRect().top - 120;
  }, [kind]);

  if (kind === 'state') {
    return (
      <div className="ies-card ies-state">
        <p className="ies-card-k">user_profile.json</p>
        <dl>
          {t.profile.map((row) => (
            <div key={row.k}>
              <dt>{row.k}</dt>
              <dd>{row.v}</dd>
            </div>
          ))}
        </dl>
        <p className="ies-card-k">progress.json</p>
        <p className="ies-state-p">{t.progress[locale]}</p>
      </div>
    );
  }
  if (kind === 'form') {
    return (
      <figure className="ies-form">
        <div className="ies-form-shot" tabIndex={0} role="region" aria-label={t.formShot[locale]}>
          <Image src={IE_SESSION_FORM.src} alt="" width={IE_SESSION_FORM.w} height={IE_SESSION_FORM.h} sizes="300px" />
        </div>
        <figcaption>{t.formCaption[locale]}</figcaption>
      </figure>
    );
  }
  const c = IE_SESSION_CARD;
  return (
    <article
      className="ies-card ies-answer"
      ref={card}
      tabIndex={0}
      role="region"
      aria-label={t.answerShot[locale]}
    >
      <p className="ies-card-k">ielts_answers.html · {c.day}</p>
      <div className="ies-answer-h">
        <span className="ies-type">Part 2</span>
        <span className="ies-answer-t">{c.title}</span>
        <span className="ies-answer-m">
          {c.band} · {c.words}
        </span>
      </div>
      <div className="ies-answer-b">
        {c.paragraphs.map((p, i) => (
          <p key={i}>
            {p}
            {i === c.paragraphs.length - 1 ? (
              kind === 'revised' ? (
                <>
                  <del>{IE_SESSION_BEFORE_DIFF}</del>
                  <ins>{c.after}</ins>
                </>
              ) : (
                c.before
              )
            ) : null}
          </p>
        ))}
        <ul className="ies-tags">
          {c.highlights.map((h) => (
            <li key={h.exp}>
              <span>{h.exp}</span>
              <span>{h.meaning}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
