# Worlds: how a project gets its chapter and its stage

A **world** is a project's own look (ground, inks, accent, faces) and its
**stage** (one real artefact, rebuilt in code, that works once and can be
operated). The same stage component renders in two places: the project's
chapter on the home page, and the head of its case study.

## Register a world

1. **Tokens.** In `app/worlds.css`, add a block `[data-world='<name>'] { … }`
   declaring every variable below, and its ground as `--g-<name>` in `:root`
   (and in `.dark`). Light and dark worlds must alternate along `PROJECTS`.
2. **Map.** In `lib/worlds.ts`, add `slug: '<name>'` to `WORLD_OF`.
3. **Faces.** If the world needs a web font, declare it in `lib/fonts.ts`
   (`next/font`, `subsets: ['latin']`, `preload: false`, a `--font-…`
   variable) and add its `.variable` class to `WORLD_FONTS[slug]`. Use it
   only through `--w-display` / `--w-ui`.
4. **Stage.** Write `components/worlds/<Name>Stage.tsx` and add a case for the
   slug in `components/ChapterStage.tsx` (home and work page) and
   `components/CaseStage.tsx` (case-study head); a slug with no case fails
   the build. Data the stage draws (titles, scores, ratios) goes in
   `lib/worlds/<name>.ts` with its source in a comment, never in the
   component. Import the stage's own stylesheet from the component, so only
   pages that show it load it.
5. **Hero figure.** Set `hero.after` to the English heading of the section
   the project's figure illustrates; the case study places it there.

## The case study around a stage

`app/[locale]/work/[slug]/page.tsx`, top to bottom:

- **Head**, in the world (`.case-head`, `data-case-head`): the name in the
  world's display face, the subtitle, and the stage, operable.
- The lede, the fact bar, and the **evidence summary**: each ledger line's
  label and state, linking to the full ledger.
- The sections, in order. A section kind can draw in the project's world:
  `walkthrough` (one fixed device, steps that scroll past it) puts its
  band on the world's ground. A `prose` section with `stack: true` sets each
  paragraph as a card in a sticky stack.
- The film, then **previous and next**, each on its own world's ground.
- **Contents**: the capsule at the foot of the window (`CaseNav`). Its
  links, and a hash on arrival, open the fold that holds the target.

## CSS variables a world declares

| Variable | Use |
| --- | --- |
| `--w-ground` | chapter / case-head ground (`var(--g-<name>)`) |
| `--w-ink`, `--w-ink-soft` | text, both ≥ 4.5:1 on the ground |
| `--w-accent`, `--w-accent-ink` | link rule, focus ring; accent-ink for small text |
| `--w-rule` | hairlines |
| `--w-display`, `--w-display-weight`, `--w-display-track` | project name |
| `--w-ui` | the stage's interface face |

Inside a stage, declare the artefact's own tokens on the stage's root class
(e.g. `.pc-stage { --o: #C44D20; … }`), copied from the project's source.

## The stage contract (`components/Stage.tsx`)

```tsx
<Stage label="…what the artefact is…" operable={zoomed}>
  {({ run, still }) => <MyArtefact run={run} still={still} />}
</Stage>
```

- `run` is `0` before the stage first reaches the middle band of the
  viewport, then increments once on entry and once per mouse hover (replay;
  never on an `operable` stage). `still` is `true` under reduced motion.
- Drive the artefact with `useSteps(run, still, DELAYS)` from `Stage.tsx`:
  it returns the step to show, `DELAYS.length` (finished) before the first
  run and whenever `still`, `0` the moment a run starts, then one more after
  each delay (ms). A newer run cancels an older one. Render every visual
  from that step; no timers of your own.
- The server renders the finished step, so scripting off shows the finished
  artefact. With scripting on, show the start until the first run with CSS:
  `@media (prefers-reduced-motion: no-preference) { .js .stage[data-run='0'] .my-stage { … } }`.
- Never loop. A video is the only exception: muted, `preload="none"`,
  loaded and played only after `run > 0`.
- `operable` makes the stage a labelled group with reachable controls (case
  head). Otherwise it is `role="img"`: put `aria-hidden` and `tabIndex={-1}`
  on everything inside, and describe it in `label`.

## Layout pieces

- `.stage-layer` tilts with `--rx`, `--ry`, `--rz`; flat below 1024px.
- `[data-depth]` with `style={{ '--depth': n }}` drifts ±n px with the
  scroll (CSS only).
- `.frame-browser` + `.frame-chrome` (`<i/><i/><i/><span>title</span>`).
  Override `--frame-ground`, `--frame-rule`, `--frame-chrome`,
  `--frame-muted` per world.
- A phone is `<Device kind="iphone" width={…}>` from `components/Device.tsx`:
  Apple's bezel image over the content, with the iOS status bar. Never draw a
  device frame in CSS.
- Curves: `--ease-out` (`cubic-bezier(.2,.8,.2,1)`) for anything large,
  `--ease-pop` (`cubic-bezier(.3,1.4,.5,1)`) only for small objects (a
  tick, a stamp, a chip). A step's entrance runs 600 to 900ms; only hover
  and press feedback is shorter. Under reduced motion the stage shows its
  finished state at once.

## Rules

- Every rendered text in a stage is ≥ 14px at 390, 834, 1280 and 1440 wide.
  If it does not fit, show fewer things, never smaller type.
- Real material only: product copy, real data, real screenshots. Anything a
  fictional demo learner produced is labelled as fictional on the stage.
- Bilingual UI copy goes in `content/site.ts` (`UI`) as `{ en, zh }`.
