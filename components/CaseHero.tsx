'use client';

import { useState } from 'react';
import { GroundedPoster, GROUNDED_TITLES } from './posters/GroundedPoster';
import { IeltsPoster, IELTS_LAYERS } from './posters/IeltsPoster';
import { PaperCraftPoster, PAPERCRAFT_STEPS } from './posters/PaperCraftPoster';
import { SpokelyPoster, SPOKELY_LAYERS, type SpokelyLayer } from './posters/SpokelyPoster';
import { TranscreationPoster } from './posters/TranscreationPoster';
import { useFirstView } from './Poster';
import { UI } from '@/content/site';
import { POSTER_ALT, ladderCases, posterStyle } from '@/lib/poster';
import type { Locale, Project } from '@/content/types';

/**
 * The poster, at the head of its case study, made something a reader can
 * operate.
 *
 * The home page's poster plays its action once and is otherwise still; here
 * the same artwork takes one control, and the reader performs the action
 * themselves. Every state it can show is drawn from what the case study
 * already reports, so operating it never shows a reader something the page
 * does not say.
 *
 * The controls are ordinary buttons with pressed states. The artwork stays
 * aria-hidden with its full description beside it, and the controls announce
 * what they change, so the hero is usable without seeing the poster at all.
 */
export function CaseHero({ project, locale }: { project: Project; locale: Locale }) {
  const { ref, shown } = useFirstView<HTMLDivElement>();
  const alt = POSTER_ALT[project.slug];

  return (
    <div ref={ref}>
      <div
        className="poster poster-wipe"
        style={{ ...posterStyle(project.slug), viewTransitionName: `poster-${project.slug}` }}
        data-shown={shown ? 'true' : 'false'}
      >
        <Operated project={project} locale={locale} />
        {alt ? <span className="sr-only">{alt[locale]}</span> : null}
      </div>
    </div>
  );
}

/** The artwork and its one control, per project. */
function Operated({ project, locale }: { project: Project; locale: Locale }) {
  switch (project.slug) {
    case 'papercraft':
      return <PaperCraftHero locale={locale} />;
    case 'spokely':
      return <SpokelyHero locale={locale} />;
    case 'grounded-transcreation':
      return <GroundedHero locale={locale} />;
    case 'transcreation':
      return <TranscreationHero project={project} locale={locale} />;
    case 'ielts-coach':
      return <IeltsHero locale={locale} />;
    default:
      return null;
  }
}

/**
 * The control strip, under the artwork and inside the plate, in the poster's
 * palette so it reads as part of the object. It has its own row rather than
 * sitting over the art, so nothing the artwork draws is ever under a button,
 * at any width.
 */
function Controls({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap items-center gap-2 border-t px-4 py-3.5 sm:px-6"
      style={{ borderColor: 'var(--poster-rule)' }}
    >
      {children}
    </div>
  );
}

function Chip({
  pressed,
  onClick,
  children,
}: {
  pressed?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick} className="press hero-chip">
      {children}
    </button>
  );
}

/* PaperCraft: run the checks, one press at a time. ------------------------ */
function PaperCraftHero({ locale }: { locale: Locale }) {
  const [step, setStep] = useState(0);
  const done = step >= PAPERCRAFT_STEPS;
  return (
    <>
      <PaperCraftPoster playing step={step} />
      <Controls label={UI.runChecks[locale]}>
        <Chip onClick={() => setStep(done ? 0 : PAPERCRAFT_STEPS)}>
          {done ? UI.resetChecks[locale] : UI.runChecks[locale]}
        </Chip>
      </Controls>
    </>
  );
}

/* Spokely: turn each layer of the score on and off. ------------------------ */
function SpokelyHero({ locale }: { locale: Locale }) {
  const [layers, setLayers] = useState<SpokelyLayer[]>(SPOKELY_LAYERS);
  const toggle = (layer: SpokelyLayer) =>
    setLayers((on) => (on.includes(layer) ? on.filter((l) => l !== layer) : [...on, layer]));
  return (
    <>
      <SpokelyPoster playing layers={layers} />
      <Controls label={UI.showLayer[locale]}>
        {SPOKELY_LAYERS.map((layer) => (
          <Chip key={layer} pressed={layers.includes(layer)} onClick={() => toggle(layer)}>
            {UI.layerNames[layer][locale]}
          </Chip>
        ))}
      </Controls>
    </>
  );
}

/* Grounded Transcreation: move between the titles the page names. ---------- */
function GroundedHero({ locale }: { locale: Locale }) {
  const [title, setTitle] = useState(0);
  return (
    <>
      <GroundedPoster playing title={title} />
      <Controls label={UI.chooseTitle[locale]}>
        {GROUNDED_TITLES.map((t, i) => (
          <Chip key={t.source} pressed={title === i} onClick={() => setTitle(i)}>
            <span lang="zh-Hans">{t.source}</span>
          </Chip>
        ))}
      </Controls>
    </>
  );
}

/* Transcreation: step through the four operations. ------------------------- */
function TranscreationHero({ project, locale }: { project: Project; locale: Locale }) {
  const cases = [...ladderCases(project)].sort((a, b) => a.load - b.load);
  const [level, setLevel] = useState(0);
  return (
    <>
      <TranscreationPoster playing cases={cases} level={level} />
      <Controls label={UI.chooseOperation[locale]}>
        {cases.map((c, i) => (
          <Chip key={c.source} pressed={level === i} onClick={() => setLevel(i)}>
            {c.operation[locale]}
          </Chip>
        ))}
      </Controls>
    </>
  );
}

/* IELTS Coach: fill the map one band at a time. ---------------------------- */
function IeltsHero({ locale }: { locale: Locale }) {
  const [layer, setLayer] = useState(IELTS_LAYERS);
  const bands = [
    { n: 1, label: UI.mapStates.all[locale] },
    { n: 2, label: UI.mapStates.applies[locale] },
    { n: 3, label: UI.mapStates.carried[locale] },
  ];
  return (
    <>
      <IeltsPoster playing layer={layer} />
      <Controls label={UI.fillMap[locale]}>
        {bands.map((band) => (
          <Chip key={band.n} pressed={layer === band.n} onClick={() => setLayer(band.n)}>
            {band.label}
          </Chip>
        ))}
      </Controls>
    </>
  );
}
