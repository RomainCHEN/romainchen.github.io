# romain.is-a.dev

Personal academic site of Zeming (Romain) Chen: case studies and a CV, in
English and Chinese. A static Next.js build.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export into out/
```

## How content works

There is no CMS and no MDX for the case studies. Everything is typed data in
`content/`, authored bilingually side by side: every string is a `{ en, zh }`
pair.

```
content/
├── types.ts          Section union type, the vocabulary a case study can use
├── site.ts           Identity, links, UI strings
├── about.ts          /about prose
├── cv.ts             Single source for /cv and the PDF
├── projects.ts       Ordering and lookup
└── projects/         One file per case study
```

A case study is a list of sections. Adding one means picking a `kind` from
`content/types.ts`: `lede`, `prose`, `figure`, `metrics`, `pipeline`, `schemas`,
`evidence`, `table`, `quote`, `refs`. Adapters in `components/case-replica/`
map each project's sections into the case-study layout, so content files stay
free of markup.

## Design notes

- Type: Newsreader for display and body, Instrument Sans for interface, IBM Plex
  Mono for data and labels. Body copy is set in the serif because the site is for
  reading.
- Colour: warm paper and ink, one earth-red signal colour, one slate blue held in
  reserve for diagrams. Semantic values live in `:root` / `.dark` in
  `app/globals.css` and are mapped into Tailwind through `@theme inline`.
- Layout: a 12-column field. Body text occupies columns 4–11; columns 1–3 are a
  real margin for years, notes and contents, the way a monograph is set.
- Line length is capped in characters, not pixels (`.measure` in `globals.css`).
- Dark mode follows the OS until the visitor overrides it.

## Privacy

The site sets no analytics and no cookies and makes no third-party requests of
its own. Fonts are self-hosted at build time by `next/font`. The `is-a.dev`
domain is served through Cloudflare, which adds its own Web Analytics beacon to
the pages it serves.
