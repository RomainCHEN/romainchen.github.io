#!/usr/bin/env node
/**
 * Build the static image assets and commit the results.
 *
 * Deliberately a one-off script rather than part of `next build`: GitHub Pages
 * builds should not depend on native image tooling, and these inputs change
 * about twice a year. Run `npm run assets` after replacing anything in
 * assets-src/ or public/work/.
 */
import { mkdir, readdir, writeFile, unlink, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, 'public');

const INK = '#1b1a17';
const INK_SOFT = '#423f39';
const PAPER = '#fbfaf7';
const PAPER_RAISED = '#ffffff';
const PAPER_SUNK = '#f4f1ea';
const ACCENT = '#a6412b';
const ACCENT_WASH = '#f6ebe6';
const SLATE = '#34576b';
const SLATE_WASH = '#e8eef1';
const MUTED = '#6b665c';
const RULE = '#e3dfd6';
const RULE_STRONG = '#cfc9bc';

function kb(bytes) {
  return `${Math.round(bytes / 1024)} kB`;
}

/* ------------------------------------------------------------------------- */
/* Portrait                                                                   */
/* ------------------------------------------------------------------------- */
async function portrait() {
  const src = path.join(ROOT, 'assets-src', 'portrait-source.jpg');
  const out = path.join(PUBLIC, 'portrait.jpg');

  // The source is 2400×3600 and 5.4 MB. Displayed at 240 px wide, so 800 px
  // covers a 3× display with room to spare.
  await sharp(src)
    .resize({ width: 800, height: 1000, fit: 'cover', position: 'top' })
    .jpeg({ quality: 80, progressive: true, mozjpeg: true })
    .toFile(out);

  const { size } = await stat(out);
  console.log(`portrait.jpg          ${kb(size)}`);
}

/* ------------------------------------------------------------------------- */
/* Screenshots → WebP                                                         */
/* ------------------------------------------------------------------------- */
async function screenshots() {
  const dirs = [
    path.join(PUBLIC, 'work', 'papercraft'),
    path.join(PUBLIC, 'work', 'ielts-coach'),
  ];

  for (const dir of dirs) {
    const files = await readdir(dir);
    for (const file of files) {
      if (!file.endsWith('.png')) continue;
      const input = path.join(dir, file);
      const output = input.replace(/\.png$/, '.webp');

      await sharp(input)
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 82, effort: 6 })
        .toFile(output);

      const before = (await stat(input)).size;
      const after = (await stat(output)).size;
      await unlink(input);
      console.log(
        `${path.relative(PUBLIC, output).padEnd(38)}${kb(before)} → ${kb(after)}`,
      );
    }
  }
}

/* ------------------------------------------------------------------------- */
/* Open Graph card                                                            */
/* ------------------------------------------------------------------------- */
function ogSvg() {
  const serif = 'Newsreader, Iowan Old Style, Palatino, Georgia, serif';
  const sans = 'Instrument Sans, Helvetica Neue, Helvetica, Arial, sans-serif';
  const mono = 'IBM Plex Mono, SFMono-Regular, Menlo, monospace';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <rect x="56" y="56" width="1088" height="518" fill="none" stroke="${RULE}" stroke-width="2"/>
  <rect x="96" y="120" width="72" height="4" fill="${ACCENT}"/>
  <text x="96" y="108" font-family="${mono}" font-size="20" letter-spacing="3" fill="${MUTED}">ZEMING (ROMAIN) CHEN · 陈泽铭</text>
  <text x="96" y="216" font-family="${serif}" font-size="62" fill="${INK}">Translation × Computer Science.</text>
  <text x="96" y="292" font-family="${serif}" font-size="62" fill="${INK}">From language, into the machine,</text>
  <text x="96" y="368" font-family="${serif}" font-size="62" fill="${INK}">and back to people.</text>
  <rect x="96" y="430" width="1008" height="1" fill="${RULE}"/>
  <text x="96" y="480" font-family="${sans}" font-size="24" fill="${MUTED}">Learning engineering · Human–AI interaction · Language assessment</text>
  <text x="96" y="522" font-family="${mono}" font-size="22" letter-spacing="2" fill="${INK}">romain.is-a.dev</text>
</svg>`;
}

async function openGraph() {
  const out = path.join(PUBLIC, 'og.png');
  await sharp(Buffer.from(ogSvg())).png({ compressionLevel: 9 }).toFile(out);
  const { size } = await stat(out);
  console.log(`og.png                ${kb(size)}`);
}

/* ------------------------------------------------------------------------- */
/* Icons                                                                      */
/* ------------------------------------------------------------------------- */
/**
 * The mark is a Z drawn as a filled polygon plus the four-tick meter that runs
 * through the site as a motif. Drawn as paths rather than text so it renders
 * identically wherever the script runs, with no font dependency.
 */
function iconSvg(bg = PAPER) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="96" fill="${bg}"/>
  <path d="M138 132 H374 V186 L226 330 H374 V384 H138 V330 L286 186 H138 Z" fill="${INK}"/>
  <g fill="${ACCENT}">
    <rect x="138" y="410" width="44" height="10"/>
    <rect x="196" y="410" width="44" height="10"/>
    <rect x="254" y="410" width="44" height="10"/>
  </g>
  <rect x="312" y="410" width="44" height="10" fill="${RULE}"/>
</svg>`;
}

async function icons() {
  const svg = iconSvg();
  await writeFile(path.join(PUBLIC, 'icon.svg'), svg, 'utf8');

  await sharp(Buffer.from(svg)).resize(180, 180).png().toFile(path.join(PUBLIC, 'apple-touch-icon.png'));
  await sharp(Buffer.from(svg)).resize(32, 32).png().toFile(path.join(PUBLIC, 'icon-32.png'));
  await sharp(Buffer.from(svg)).resize(192, 192).png().toFile(path.join(PUBLIC, 'icon-192.png'));

  console.log('icon.svg, apple-touch-icon.png, icon-32.png, icon-192.png');
}

/* ------------------------------------------------------------------------- */
/* Case-study architectural plates (IELTS Coach & Grounded Transcreation)     */
/* ------------------------------------------------------------------------- */
function ieltsCoverSvg() {
  const serif = 'Newsreader, Iowan Old Style, Palatino, Georgia, serif';
  const sans = 'Instrument Sans, -apple-system, Helvetica Neue, Arial, sans-serif';
  const mono = 'IBM Plex Mono, SFMono-Regular, Menlo, monospace';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="880" viewBox="0 0 2400 880">
  <rect width="2400" height="880" fill="${PAPER}"/>
  <rect x="44" y="36" width="2312" height="808" rx="6" fill="${PAPER_SUNK}" stroke="${RULE}" stroke-width="2"/>

  <!-- Top eyebrow bar -->
  <rect x="92" y="84" width="56" height="4" fill="${ACCENT}"/>
  <text x="164" y="92" font-family="${mono}" font-size="21" letter-spacing="3" fill="${MUTED}">IELTS COACH · INVERTED SPEAKING &amp; WRITING ARCHITECTURE (v4.0 · MIT)</text>
  <text x="2308" y="92" text-anchor="end" font-family="${mono}" font-size="21" letter-spacing="2" fill="${MUTED}">100 TOPICS · 2026 SEP–DEC SEASON</text>
  <line x1="92" y1="122" x2="2308" y2="122" stroke="${RULE_STRONG}" stroke-width="1.5"/>

  <!-- Stage 01: Learner Interview -->
  <g transform="translate(92, 162)">
    <rect width="680" height="540" rx="6" fill="${ACCENT_WASH}" stroke="${ACCENT}" stroke-width="2.5"/>
    <text x="36" y="50" font-family="${mono}" font-size="20" letter-spacing="2.5" fill="${ACCENT}">01 · LEARNER INTERVIEW (BEFORE GENERATION)</text>
    <text x="36" y="102" font-family="${serif}" font-size="38" fill="${INK}">Structured memory capture</text>
    <text x="36" y="144" font-family="${sans}" font-size="22" fill="${INK_SOFT}">Multi-step local web form instead of open chat</text>
    <line x1="36" y1="174" x2="644" y2="174" stroke="${ACCENT}" stroke-opacity="0.35" stroke-width="1.5"/>

    <!-- Simulated form card inside Stage 01 -->
    <rect x="36" y="202" width="608" height="216" rx="4" fill="${PAPER_RAISED}" stroke="${RULE_STRONG}" stroke-width="1.5"/>
    <text x="60" y="242" font-family="${mono}" font-size="18" letter-spacing="1.5" fill="${MUTED}">PART 2 CUE CARD · PERSONAL EPISODE</text>
    <text x="60" y="282" font-family="${serif}" font-size="26" fill="${INK}">“A song tied to a specific afternoon or memory”</text>
    <rect x="60" y="308" width="560" height="84" rx="3" fill="${PAPER_SUNK}" stroke="${RULE}" stroke-width="1"/>
    <text x="78" y="342" font-family="${sans}" font-size="20" fill="${INK_SOFT}">Learner input: first interpreting contest rehearsal;</text>
    <text x="78" y="372" font-family="${sans}" font-size="20" fill="${INK_SOFT}">stance, concrete sensory detail &amp; Task 1 chart upload.</text>

    <text x="36" y="462" font-family="${mono}" font-size="19" fill="${INK}">→ Persisted per topic in local JSON</text>
    <text x="36" y="496" font-family="${mono}" font-size="19" fill="${MUTED}">→ 48 retained topics migrate across seasons</text>
  </g>

  <!-- Connector 01 -> 02 -->
  <g>
    <line x1="776" y1="432" x2="852" y2="432" stroke="${ACCENT}" stroke-width="3"/>
    <polygon points="852,432 836,422 836,442" fill="${ACCENT}"/>
  </g>

  <!-- Stage 02: Rubric Calibration & Anti-AI Screen -->
  <g transform="translate(860, 162)">
    <rect width="680" height="540" rx="6" fill="${SLATE_WASH}" stroke="${SLATE}" stroke-width="2.5"/>
    <text x="36" y="50" font-family="${mono}" font-size="20" letter-spacing="2.5" fill="${SLATE}">02 · CALIBRATION &amp; ANTI-PATTERN CHECKS</text>
    <text x="36" y="102" font-family="${serif}" font-size="38" fill="${INK}">Rubric alignment in your voice</text>
    <text x="36" y="144" font-family="${sans}" font-size="22" fill="${INK_SOFT}">Model polishes &amp; calibrates; never invents the story</text>
    <line x1="36" y1="174" x2="644" y2="174" stroke="${SLATE}" stroke-opacity="0.35" stroke-width="1.5"/>

    <!-- 4 IELTS Criteria Grid -->
    <rect x="36" y="202" width="294" height="96" rx="4" fill="${PAPER_RAISED}" stroke="${RULE_STRONG}" stroke-width="1.5"/>
    <text x="56" y="240" font-family="${mono}" font-size="18" fill="${SLATE}">TR / TA · BAND 7.0+</text>
    <text x="56" y="274" font-family="${sans}" font-size="20" fill="${INK_SOFT}">Anchored in learner episodes</text>

    <rect x="350" y="202" width="294" height="96" rx="4" fill="${PAPER_RAISED}" stroke="${RULE_STRONG}" stroke-width="1.5"/>
    <text x="370" y="240" font-family="${mono}" font-size="18" fill="${SLATE}">CC · COHESION</text>
    <text x="370" y="274" font-family="${sans}" font-size="20" fill="${INK_SOFT}">Bans mechanical linkers</text>

    <rect x="36" y="314" width="294" height="96" rx="4" fill="${PAPER_RAISED}" stroke="${RULE_STRONG}" stroke-width="1.5"/>
    <text x="56" y="352" font-family="${mono}" font-size="18" fill="${SLATE}">LR · LEXICAL RESOURCE</text>
    <text x="56" y="386" font-family="${sans}" font-size="20" fill="${INK_SOFT}">Retrievable collocations</text>

    <rect x="350" y="314" width="294" height="96" rx="4" fill="${PAPER_RAISED}" stroke="${RULE_STRONG}" stroke-width="1.5"/>
    <text x="370" y="352" font-family="${mono}" font-size="18" fill="${SLATE}">GRA · GRAMMAR RANGE</text>
    <text x="370" y="386" font-family="${sans}" font-size="20" fill="${INK_SOFT}">Screens out AI dash habits</text>

    <text x="36" y="462" font-family="${mono}" font-size="19" fill="${INK}">→ Explicit anti-AI tell checklist enforced</text>
    <text x="36" y="496" font-family="${mono}" font-size="19" fill="${MUTED}">→ MCP vision proxy for Task 1 chart reading</text>
  </g>

  <!-- Connector 02 -> 03 -->
  <g>
    <line x1="1544" y1="432" x2="1620" y2="432" stroke="${SLATE}" stroke-width="3"/>
    <polygon points="1620,432 1604,422 1604,442" fill="${SLATE}"/>
  </g>

  <!-- Stage 03: Printable Summary Site -->
  <g transform="translate(1628, 162)">
    <rect width="680" height="540" rx="6" fill="${PAPER_RAISED}" stroke="${RULE_STRONG}" stroke-width="2.5"/>
    <text x="36" y="50" font-family="${mono}" font-size="20" letter-spacing="2.5" fill="${MUTED}">03 · ARTEFACT (NOT A CHAT TRANSCRIPT)</text>
    <text x="36" y="102" font-family="${serif}" font-size="38" fill="${INK}">Printable study &amp; sprint site</text>
    <text x="36" y="144" font-family="${sans}" font-size="22" fill="${INK_SOFT}">Built for the final week before the exam</text>
    <line x1="36" y1="174" x2="644" y2="174" stroke="${RULE}" stroke-width="1.5"/>

    <rect x="36" y="202" width="608" height="208" rx="4" fill="${PAPER_SUNK}" stroke="${RULE_STRONG}" stroke-width="1.5"/>
    <text x="60" y="242" font-family="${mono}" font-size="18" letter-spacing="1.5" fill="${ACCENT}">GENERATED STUDY MODULES</text>
    <text x="60" y="284" font-family="${sans}" font-size="21" fill="${INK}">• Speaking sprint story cards &amp; highlighted phrases</text>
    <text x="60" y="324" font-family="${sans}" font-size="21" fill="${INK}">• Task 1 &amp; Task 2 calibrated structural templates</text>
    <text x="60" y="364" font-family="${sans}" font-size="21" fill="${INK}">• Coverage heat-map flagging untouched topics in red</text>

    <text x="36" y="462" font-family="${mono}" font-size="19" fill="${INK}">→ Adaptive rescheduling when a day is missed</text>
    <text x="36" y="496" font-family="${mono}" font-size="19" fill="${MUTED}">→ Local-first privacy; one-click static export</text>
  </g>

  <!-- Bottom caption rule -->
  <line x1="92" y1="744" x2="2308" y2="744" stroke="${RULE_STRONG}" stroke-width="1.5"/>
  <text x="92" y="790" font-family="${serif}" font-style="italic" font-size="26" fill="${INK_SOFT}">Design premise: under exam pressure a candidate can only retrieve what is already theirs.</text>
  <text x="2308" y="790" text-anchor="end" font-family="${mono}" font-size="20" letter-spacing="1.5" fill="${MUTED}">PUBLIC BAND DESCRIPTORS (MAY 2023)</text>
</svg>`;
}

function ieltsThumbSvg() {
  const serif = 'Newsreader, Iowan Old Style, Palatino, Georgia, serif';
  const sans = 'Instrument Sans, -apple-system, Helvetica Neue, Arial, sans-serif';
  const mono = 'IBM Plex Mono, SFMono-Regular, Menlo, monospace';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1248" height="936" viewBox="0 0 1248 936">
  <rect width="1248" height="936" fill="${PAPER}"/>
  <rect x="36" y="36" width="1176" height="864" rx="6" fill="${PAPER_SUNK}" stroke="${RULE}" stroke-width="2"/>
  <rect x="76" y="82" width="52" height="4" fill="${ACCENT}"/>
  <text x="142" y="90" font-family="${mono}" font-size="20" letter-spacing="2.5" fill="${MUTED}">IELTS COACH · INVERTED WORKFLOW</text>
  <text x="76" y="156" font-family="${serif}" font-size="44" fill="${INK}">Interview first, calibrate second.</text>

  <!-- Step 01 -->
  <g transform="translate(76, 198)">
    <rect width="1096" height="190" rx="5" fill="${ACCENT_WASH}" stroke="${ACCENT}" stroke-width="2.5"/>
    <text x="32" y="48" font-family="${mono}" font-size="20" letter-spacing="2" fill="${ACCENT}">01 · STRUCTURED LEARNER INTERVIEW</text>
    <text x="32" y="96" font-family="${serif}" font-size="34" fill="${INK}">Multi-step web form captures learner’s own episodes &amp; stance</text>
    <text x="32" y="144" font-family="${sans}" font-size="23" fill="${INK_SOFT}">100 Speaking topics (2026 Sep–Dec) · Task 1 chart uploads · Saved to local JSON</text>
  </g>

  <!-- Step 02 -->
  <g transform="translate(76, 418)">
    <rect width="1096" height="190" rx="5" fill="${SLATE_WASH}" stroke="${SLATE}" stroke-width="2.5"/>
    <text x="32" y="48" font-family="${mono}" font-size="20" letter-spacing="2" fill="${SLATE}">02 · BAND CALIBRATION &amp; ANTI-AI CHECKLIST</text>
    <text x="32" y="96" font-family="${serif}" font-size="34" fill="${INK}">Aligned to TR / CC / LR / GRA criteria without inventing content</text>
    <text x="32" y="144" font-family="${sans}" font-size="23" fill="${INK_SOFT}">Screens out formulaic linkers &amp; dash habits · MCP vision proxy for text-only models</text>
  </g>

  <!-- Step 03 -->
  <g transform="translate(76, 638)">
    <rect width="1096" height="190" rx="5" fill="${PAPER_RAISED}" stroke="${RULE_STRONG}" stroke-width="2.5"/>
    <text x="32" y="48" font-family="${mono}" font-size="20" letter-spacing="2" fill="${MUTED}">03 · PRINTABLE SPRINT SUMMARY SITE</text>
    <text x="32" y="96" font-family="${serif}" font-size="34" fill="${INK}">Standalone review site: story cards, coverage map &amp; lexicon</text>
    <text x="32" y="144" font-family="${sans}" font-size="23" fill="${INK_SOFT}">Adaptive missed-day rescheduling · 48 retained topics migrate across exam seasons</text>
  </g>
</svg>`;
}

function groundedCoverSvg() {
  const serif = 'Newsreader, Iowan Old Style, Palatino, Georgia, serif';
  const sans = 'Instrument Sans, -apple-system, Helvetica Neue, Arial, sans-serif';
  const mono = 'IBM Plex Mono, SFMono-Regular, Menlo, monospace';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="920" viewBox="0 0 2400 920">
  <rect width="2400" height="920" fill="${PAPER}"/>
  <rect x="44" y="36" width="2312" height="848" rx="6" fill="${PAPER_SUNK}" stroke="${RULE}" stroke-width="2"/>

  <!-- Top eyebrow bar -->
  <rect x="92" y="84" width="56" height="4" fill="${ACCENT}"/>
  <text x="164" y="92" font-family="${mono}" font-size="18.5" letter-spacing="1.6" fill="${MUTED}">GROUNDED TRANSCREATION OF CHINESE AUDIOVISUAL TITLES · CORPUS EVIDENCE, MULTIMODAL CO-TEXT &amp; AN LLM HARNESS</text>
  <text x="2308" y="92" text-anchor="end" font-family="${mono}" font-size="18.5" letter-spacing="1.6" fill="${MUTED}">GDUFS B.A. THESIS · 2026–2027</text>
  <line x1="92" y1="122" x2="2308" y2="122" stroke="${RULE_STRONG}" stroke-width="1.5"/>

  <!-- Column 1: Study 1 Corpus & Memorisation Probe -->
  <g transform="translate(92, 160)">
    <rect width="676" height="580" rx="6" fill="${PAPER_RAISED}" stroke="${RULE_STRONG}" stroke-width="2.5"/>
    <text x="36" y="50" font-family="${mono}" font-size="20" letter-spacing="2.5" fill="${MUTED}">STUDY 1 · THREE-LAYER RELEASED CORPUS</text>
    <text x="36" y="102" font-family="${serif}" font-size="38" fill="${INK}">Films, series &amp; micro-dramas</text>
    <text x="36" y="144" font-family="${sans}" font-size="22" fill="${INK_SOFT}">Chinese-to-English title departures across three media</text>
    <line x1="36" y1="174" x2="640" y2="174" stroke="${RULE}" stroke-width="1.5"/>

    <rect x="36" y="200" width="292" height="114" rx="4" fill="${PAPER_SUNK}" stroke="${RULE_STRONG}" stroke-width="1.5"/>
    <text x="54" y="244" font-family="${serif}" font-size="36" fill="${INK}">3,240 + 1,464</text>
    <text x="54" y="282" font-family="${mono}" font-size="14.5" fill="${MUTED}">FILMS &amp; SERIES (~55% DEPART)</text>

    <rect x="348" y="200" width="292" height="114" rx="4" fill="${ACCENT_WASH}" stroke="${ACCENT}" stroke-width="1.5"/>
    <text x="366" y="244" font-family="${serif}" font-size="36" fill="${ACCENT}">0 / 30 recalled</text>
    <text x="366" y="282" font-family="${mono}" font-size="14.5" fill="${ACCENT}">MICRO-DRAMA MEMORY PROBE</text>

    <rect x="36" y="336" width="604" height="128" rx="4" fill="${PAPER_SUNK}" stroke="${RULE}" stroke-width="1.5"/>
    <text x="54" y="374" font-family="${mono}" font-size="17.5" fill="${INK}">CODING SCHEME (VALIDATED VIA COHEN’S κ)</text>
    <text x="54" y="410" font-family="${sans}" font-size="18.5" fill="${INK_SOFT}">• 4 schema ops (Op1–Op4): Match, Adjust, Create, Reconstruct</text>
    <text x="54" y="442" font-family="${sans}" font-size="18.5" fill="${INK_SOFT}">• Material sources &amp; Genette’s title functions across three media</text>

    <text x="36" y="510" font-family="${mono}" font-size="19" fill="${INK}">→ Freezes medium-labelled precedent base</text>
    <text x="36" y="544" font-family="${mono}" font-size="19" fill="${MUTED}">→ Freezes 3-tier rules before Study 2 runs</text>
  </g>

  <!-- Connector 1 -> 2 -->
  <g>
    <line x1="772" y1="450" x2="854" y2="450" stroke="${ACCENT}" stroke-width="3"/>
    <polygon points="854,450 838,440 838,460" fill="${ACCENT}"/>
  </g>

  <!-- Column 2: Study 2 The LLM Harness & Ablations -->
  <g transform="translate(862, 160)">
    <rect width="676" height="580" rx="6" fill="${ACCENT_WASH}" stroke="${ACCENT}" stroke-width="2.5"/>
    <text x="36" y="50" font-family="${mono}" font-size="20" letter-spacing="2.5" fill="${ACCENT}">STUDY 2 · THE CORPUS-GROUNDED HARNESS</text>
    <text x="36" y="102" font-family="${serif}" font-size="38" fill="${INK}">Explicit monitor around the LLM</text>
    <text x="36" y="144" font-family="${sans}" font-size="22" fill="${INK_SOFT}">Tested on unknown works with text-free poster &amp; synopsis</text>
    <line x1="36" y1="174" x2="640" y2="174" stroke="${ACCENT}" stroke-opacity="0.35" stroke-width="1.5"/>

    <!-- 4 Fixed Harness Steps -->
    <rect x="36" y="198" width="604" height="62" rx="4" fill="${PAPER_RAISED}" stroke="${RULE_STRONG}" stroke-width="1.5"/>
    <text x="56" y="236" font-family="${mono}" font-size="19" fill="${INK}">1. Retrieve coded precedents</text>
    <text x="620" y="236" text-anchor="end" font-family="${mono}" font-size="17" fill="${MUTED}">ABLATION 1</text>

    <rect x="36" y="272" width="604" height="62" rx="4" fill="${PAPER_RAISED}" stroke="${RULE_STRONG}" stroke-width="1.5"/>
    <text x="56" y="310" font-family="${mono}" font-size="19" fill="${INK}">2. Apply 3-tier corpus rules</text>
    <text x="620" y="310" text-anchor="end" font-family="${mono}" font-size="17" fill="${MUTED}">ABLATION 2</text>

    <rect x="36" y="346" width="604" height="62" rx="4" fill="${SLATE_WASH}" stroke="${SLATE}" stroke-width="2"/>
    <text x="56" y="384" font-family="${mono}" font-size="19" fill="${SLATE}">3. Self-check literal default</text>
    <text x="620" y="384" text-anchor="end" font-family="${mono}" font-size="17" fill="${SLATE}">MONITOR · ABL 3</text>

    <rect x="36" y="420" width="604" height="62" rx="4" fill="${PAPER_RAISED}" stroke="${RULE_STRONG}" stroke-width="1.5"/>
    <text x="56" y="458" font-family="${mono}" font-size="19" fill="${INK}">4. Candidates + justification</text>
    <text x="620" y="458" text-anchor="end" font-family="${mono}" font-size="17" fill="${MUTED}">TRANSLATOR NOTE</text>

    <text x="36" y="516" font-family="${mono}" font-size="19" fill="${INK}">→ Models: deepseek-flash &amp; claude-opus-5.5</text>
    <text x="36" y="548" font-family="${mono}" font-size="19" fill="${MUTED}">→ Cross-family judge: mimo-v2.6-pro (order reversed)</text>
  </g>

  <!-- Connector 2 -> 3 -->
  <g>
    <line x1="1542" y1="450" x2="1624" y2="450" stroke="${SLATE}" stroke-width="3"/>
    <polygon points="1624,450 1608,440 1608,460" fill="${SLATE}"/>
  </g>

  <!-- Column 3: Study 3 Reader Evaluation & Web Prototype -->
  <g transform="translate(1632, 160)">
    <rect width="676" height="580" rx="6" fill="${SLATE_WASH}" stroke="${SLATE}" stroke-width="2.5"/>
    <text x="36" y="50" font-family="${mono}" font-size="20" letter-spacing="2.5" fill="${SLATE}">STUDY 3 · RECEPTION &amp; CREATOR AGENT</text>
    <text x="36" y="102" font-family="${serif}" font-size="38" fill="${INK}">Best–Worst Scaling blind test</text>
    <text x="36" y="144" font-family="${sans}" font-size="22" fill="${INK_SOFT}">L1 English &amp; L1 Chinese readers judge appeal and fit</text>
    <line x1="36" y1="174" x2="640" y2="174" stroke="${SLATE}" stroke-opacity="0.35" stroke-width="1.5"/>

    <rect x="36" y="200" width="604" height="256" rx="4" fill="${PAPER_RAISED}" stroke="${RULE_STRONG}" stroke-width="1.5"/>
    <text x="60" y="242" font-family="${mono}" font-size="18" letter-spacing="1.5" fill="${SLATE}">BLIND STIMULUS PER WORK (SOURCE WITHHELD)</text>
    <text x="60" y="284" font-family="${sans}" font-size="20" fill="${INK}">• Text-free poster + one-sentence English synopsis</text>
    <text x="60" y="324" font-family="${sans}" font-size="20" fill="${INK}">• 4 titles: Official · DeepL · Direct LLM · Harness LLM</text>
    <text x="60" y="364" font-family="${sans}" font-size="20" fill="${INK}">• Best–worst choices: most/least tempting &amp; best/worst fit</text>
    <text x="60" y="404" font-family="${sans}" font-size="20" fill="${INK}">• Web prototype agent runs the exact Study 2 harness code</text>

    <text x="36" y="510" font-family="${mono}" font-size="19" fill="${INK}">→ Operationalises Halverson &amp; Tirkkonen-Condit</text>
    <text x="36" y="544" font-family="${mono}" font-size="19" fill="${MUTED}">→ Supervised by Prof. Chen Lang (GDUFS SITS)</text>
  </g>

  <!-- Bottom caption rule -->
  <line x1="92" y1="780" x2="2308" y2="780" stroke="${RULE_STRONG}" stroke-width="1.5"/>
  <text x="92" y="828" font-family="${serif}" font-style="italic" font-size="26" fill="${INK_SOFT}">Turning cognitive translation theory (gravitational pull &amp; monitor model) into an ablatable LLM harness.</text>
  <text x="2308" y="828" text-anchor="end" font-family="${mono}" font-size="20" letter-spacing="1.5" fill="${MUTED}">THESIS PROPOSAL · NOV 2026</text>
</svg>`;
}

function groundedThumbSvg() {
  const serif = 'Newsreader, Iowan Old Style, Palatino, Georgia, serif';
  const sans = 'Instrument Sans, -apple-system, Helvetica Neue, Arial, sans-serif';
  const mono = 'IBM Plex Mono, SFMono-Regular, Menlo, monospace';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1248" height="936" viewBox="0 0 1248 936">
  <rect width="1248" height="936" fill="${PAPER}"/>
  <rect x="36" y="36" width="1176" height="864" rx="6" fill="${PAPER_SUNK}" stroke="${RULE}" stroke-width="2"/>
  <rect x="76" y="82" width="52" height="4" fill="${ACCENT}"/>
  <text x="142" y="90" font-family="${mono}" font-size="20" letter-spacing="2.5" fill="${MUTED}">GDUFS B.A. THESIS · LLM HARNESS</text>
  <text x="76" y="156" font-family="${serif}" font-size="38" fill="${INK}">Grounded transcreation of Chinese audiovisual titles.</text>

  <g transform="translate(76, 198)">
    <rect width="1096" height="190" rx="5" fill="${PAPER_RAISED}" stroke="${RULE_STRONG}" stroke-width="2.5"/>
    <text x="32" y="48" font-family="${mono}" font-size="20" letter-spacing="2" fill="${MUTED}">STUDY 1 · THREE-LAYER CORPUS &amp; MEMORY PROBE</text>
    <text x="32" y="96" font-family="${serif}" font-size="34" fill="${INK}">3,240 films &amp; 1,464 series (~55% zero literal overlap)</text>
    <text x="32" y="144" font-family="${sans}" font-size="23" fill="${INK_SOFT}">0 / 30 micro-dramas recalled by tested LLMs · Coded for Op1–Op4 &amp; functions</text>
  </g>

  <g transform="translate(76, 418)">
    <rect width="1096" height="190" rx="5" fill="${ACCENT_WASH}" stroke="${ACCENT}" stroke-width="2.5"/>
    <text x="32" y="48" font-family="${mono}" font-size="20" letter-spacing="2" fill="${ACCENT}">STUDY 2 · ABLATABLE FOUR-STEP HARNESS</text>
    <text x="32" y="96" font-family="${serif}" font-size="34" fill="${INK}">Precedents → 3-tier rules → Synopsis monitor → Justification</text>
    <text x="32" y="144" font-family="${sans}" font-size="23" fill="${INK_SOFT}">Evaluated on unknown works with poster &amp; synopsis against DeepL &amp; direct LLM</text>
  </g>

  <g transform="translate(76, 638)">
    <rect width="1096" height="190" rx="5" fill="${SLATE_WASH}" stroke="${SLATE}" stroke-width="2.5"/>
    <text x="32" y="48" font-family="${mono}" font-size="20" letter-spacing="2" fill="${SLATE}">STUDY 3 · BEST–WORST SCALING &amp; PROTOTYPE</text>
    <text x="32" y="96" font-family="${serif}" font-size="34" fill="${INK}">Blind appeal &amp; multimodal fit ratings (L1 EN &amp; L1 ZH)</text>
    <text x="32" y="144" font-family="${sans}" font-size="23" fill="${INK_SOFT}">Cross-family judge mimo-v2.6-pro · Creator web agent built on the same harness</text>
  </g>
</svg>`;
}

async function caseStudyPlates() {
  const ieltsDir = path.join(PUBLIC, 'work', 'ielts-coach');
  const groundedDir = path.join(PUBLIC, 'work', 'grounded-transcreation');
  await mkdir(ieltsDir, { recursive: true });
  await mkdir(groundedDir, { recursive: true });

  const plates = [
    { svg: ieltsCoverSvg(), out: path.join(ieltsDir, 'cover.webp') },
    { svg: ieltsThumbSvg(), out: path.join(ieltsDir, 'cover-thumb.webp') },
    { svg: groundedCoverSvg(), out: path.join(groundedDir, 'cover.webp') },
    { svg: groundedThumbSvg(), out: path.join(groundedDir, 'cover-thumb.webp') },
  ];

  for (const plate of plates) {
    await sharp(Buffer.from(plate.svg)).webp({ quality: 90, effort: 6 }).toFile(plate.out);
    const { size } = await stat(plate.out);
    console.log(`${path.relative(PUBLIC, plate.out).padEnd(42)}${kb(size)}`);
  }
}

/* ------------------------------------------------------------------------- */
await portrait();
await screenshots();
await caseStudyPlates();
await openGraph();
await icons();
console.log('\nassets built');
