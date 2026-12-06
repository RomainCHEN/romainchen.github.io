#!/usr/bin/env node
/**
 * Layout audit.
 *
 * qa.mjs checks whether a page is correct: contrast, headings, alt text,
 * overflow. This one checks whether it is *well set*, which is a different
 * question and the one that produced visible complaints:
 *
 *   - Does every structural grid sit on the page's twelve-column field? A
 *     grid with its own tracks is what made figures look randomly offset.
 *   - Is any figure disproportionate, either taller than the budget or soft
 *     because it is displayed wider than half its pixel width?
 *   - Are measures within a readable range? Latin prose wants roughly 45 to 85
 *     characters a line; CJK wants fewer.
 *   - Is the vertical rhythm regular, or are there gaps big enough to read as
 *     mistakes?
 *   - Does running text sit on the five-size scale, with display type only at
 *     the largest sizes?
 *
 * Run against the built export:  node scripts/layout-audit.mjs
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const SOFT_BY_NECESSITY = JSON.parse(
  fs.readFileSync(new URL('../lib/soft-sources.json', import.meta.url), 'utf8'),
);

const CHROME =
  process.env.CHROME_PATH ??
  `${process.env.HOME}/.cache/puppeteer/chrome/mac_arm-149.0.7827.22/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;

const ROOT = path.join(process.cwd(), 'out');
let PORT = 0;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

function readProjectSlugs() {
  const src = fs.readFileSync(path.join(process.cwd(), 'content', 'projects.ts'), 'utf8');
  const byVar = new Map(
    [...src.matchAll(/import\s+\{\s*(\w+)\s*\}\s+from\s+['"]\.\/projects\/([^'"]+)['"]/g)].map(
      ([, name, slug]) => [name, slug],
    ),
  );
  const listMatch = src.match(/PROJECTS\s*:\s*Project\[\]\s*=\s*\[([^\]]+)\]/);
  if (!listMatch) throw new Error('Could not parse PROJECTS array in content/projects.ts');
  return listMatch[1]
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((name) => {
      const slug = byVar.get(name);
      if (!slug) throw new Error(`Unknown project identifier in content/projects.ts: ${name}`);
      return slug;
    });
}

const PROJECT_SLUGS = readProjectSlugs();
const ROUTES = ['en', 'zh'].flatMap((locale) => [
  `/${locale}/`,
  `/${locale}/work/`,
  ...PROJECT_SLUGS.map((slug) => `/${locale}/work/${slug}/`),
  `/${locale}/about/`,
  `/${locale}/cv/`,
]);

const VIEWPORTS = [
  { name: 'desktop', width: 1440 },
  { name: 'laptop', width: 1180 },
  { name: 'tablet', width: 834 },
  { name: 'phone', width: 390 },
];

const AUDIT = (SOFT) => {
  const problems = [];
  const round = (n) => Math.round(n);

  /* ---------------------------------------------------------------- */
  /* The field: one twelve-column grid under every block              */
  /* ---------------------------------------------------------------- */
  // The page is set on a twelve-column field whose column starts are the only
  // places a block may begin. A grid that runs the canvas width is a
  // statement about the page's structure, so its tracks must sit on those
  // lines. Grids inside a card are that card's own composition and are not
  // measured against the page.
  const canvas = document.querySelector('main .canvas') ?? document.querySelector('.canvas');
  const fieldOf = (element) => {
    const style = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    const padLeft = parseFloat(style.paddingLeft);
    const padRight = parseFloat(style.paddingRight);
    const width = rect.width - padLeft - padRight;
    const gap = parseFloat(style.columnGap) || (window.innerWidth >= 1024 ? 32 : 24);
    const column = (width - 11 * gap) / 12;
    return {
      left: rect.left + padLeft,
      width,
      gap,
      column,
      lines: [...Array(12)].map((_, i) => rect.left + padLeft + i * (column + gap)),
    };
  };
  const field = canvas ? fieldOf(canvas) : null;

  if (field) {
    const onLine = (field, x) => field.lines.some((line) => Math.abs(line - x) <= 3);
    const nameOf = (el) => {
      const cls = String(el.className ?? '').trim().split(/\s+/).slice(0, 2).join('.');
      return `${el.tagName.toLowerCase()}${cls ? `.${cls}` : ''}`;
    };

    for (const grid of document.querySelectorAll('main *')) {
      const style = getComputedStyle(grid);
      if (!style.display.includes('grid')) continue;
      if (grid.closest('.stage, .device, .frame-browser, .device-screen, [data-print], [data-edge="canvas"], svg')) continue;
      const tracks = style.gridTemplateColumns.split(' ').filter((t) => /px$/.test(t)).map(parseFloat);
      if (tracks.length < 2) continue;
      // A grid states the page's structure when it is a canvas's own layout or
      // a canvas's direct child. Deeper grids compose inside a block.
      const parent = grid.parentElement;
      const structural = grid.classList.contains('canvas') || parent?.classList.contains('canvas');
      if (!structural) continue;
      const rect = grid.getBoundingClientRect();
      if (rect.width < 80) continue;
      // A grid speaks for the page's structure when it runs its canvas width.
      const own = grid.closest('.canvas') ?? canvas;
      if (!own) continue;
      const gridField = fieldOf(own);
      if (Math.abs(rect.width - gridField.width) > 2) continue;
      const gap = parseFloat(style.columnGap) || 0;
      const starts = [];
      let x = rect.left + parseFloat(style.paddingLeft);
      for (const track of tracks) {
        starts.push(x);
        x += track + gap;
      }
      const off = starts.filter((start) => !onLine(gridField, start));
      if (off.length) {
        problems.push(
          `${nameOf(grid)} is off the field: ${off.length} of ${tracks.length} columns start away from a line (${off
            .slice(0, 3)
            .map(round)
            .join(', ')}; gap ${round(gap)})`,
        );
      }
    }

    // A canvas that is not itself a grid keeps its children on the first line.
    for (const element of document.querySelectorAll('main .canvas')) {
      if (element.closest('.canvas') !== element) continue;
      if (getComputedStyle(element).display.includes('grid')) continue;
      const ownField = fieldOf(element);
      for (const child of element.children) {
        const rect = child.getBoundingClientRect();
        if (rect.width < 40 || rect.height < 8) continue;
        if (child.hasAttribute('data-edge')) continue;
        if (/absolute|fixed/.test(getComputedStyle(child).position)) continue;
        if (!onLine(ownField, rect.left)) problems.push(`${nameOf(child)} starts at ${round(rect.left)}, off the field`);
      }
    }
  }

  /* ---------------------------------------------------------------- */
  /* Figures: proportion and sharpness                                */
  /* ---------------------------------------------------------------- */
  for (const img of document.querySelectorAll('main img')) {
    const rect = img.getBoundingClientRect();
    if (rect.width < 24) continue;
    const name = (img.currentSrc || img.src).split('/').pop();
    if (img.naturalWidth && rect.width > 0) {
      const ratio = img.naturalWidth / rect.width;
      const allowed = SOFT.includes(name);
      if (ratio < 1.9 && !allowed) {
        problems.push(`soft image: ${name} ${round(rect.width)}px from ${img.naturalWidth}px (${ratio.toFixed(2)}x)`);
      }
      if (allowed && ratio < 1.35) {
        problems.push(`known-soft image is now too soft: ${name} (${ratio.toFixed(2)}x)`);
      }
    }
    if (rect.height > 620) {
      problems.push(`tall image: ${name} ${round(rect.height)}px`);
    }
    if (rect.width > window.innerWidth * 0.95 && window.innerWidth > 700) {
      problems.push(`image nearly full-bleed on a wide screen: ${name} ${round(rect.width)}px`);
    }
  }

  /* ---------------------------------------------------------------- */
  /* Measure: characters per line                                     */
  /* ---------------------------------------------------------------- */
  const probe = document.createElement('span');
  probe.style.visibility = 'hidden';
  probe.style.whiteSpace = 'pre';
  document.body.appendChild(probe);

  for (const el of document.querySelectorAll('main p, main li')) {
    const text = (el.textContent ?? '').trim();
    if (text.length < 60) continue;
    // Margin notes are narrow by design, and label rows are flex containers of
    // spans rather than running prose. The same goes for the product
    // replicas a case study shows and the cards in a scrolling strip: they
    // are composed at a fixed width, not set as a column of text. A case
    // study's own body (.ec) and the rows of the work index are composed
    // the same way: a row is several columns side by side, not one column
    // of prose.
    if (el.closest('.col-margin, aside, nav, header, footer, .stage, .pc-walk, .frame-browser, .device, .about-cards, .stack-card, .scrolly-step, .ec, .work-list-item')) continue;
    // A list item that wraps a heading and a paragraph is a container, and its
    // concatenated text is not a line of prose.
    if (el.querySelector('p, h1, h2, h3, h4, ul, ol, dl')) continue;
    const style = getComputedStyle(el);
    if (style.display.includes('flex') || style.display.includes('grid')) continue;
    if (/mono/i.test(style.fontFamily) && text.length < 130) continue;
    const width = el.getBoundingClientRect().width;
    if (width < 40) continue;

    const cjk = /[\u4e00-\u9fff]/.test(text);
    probe.style.font = style.font;
    probe.textContent = cjk ? '汉字示例文本' : 'measuring the average character';
    const perChar = probe.getBoundingClientRect().width / probe.textContent.length;
    if (!perChar) continue;
    const chars = Math.round(width / perChar);
    // A line that does not wrap has no measure problem, however wide its box.
    if (text.length < chars * 1.15) continue;

    // Upper bound is about comfortable reading; the lower bound only matters
    // when there is room to spare, so it scales with the viewport.
    const max = cjk ? 42 : 82;
    // A display line is set short on purpose.
    const roomy = window.innerWidth > 700 && !el.closest('.case-pull, .about-quote, .about-opening, .coda-invite');
    const min = roomy ? (cjk ? 18 : 45) : 0;
    if (chars > max) problems.push(`measure too wide: ${chars} ${cjk ? 'CJK' : 'chars'} in ${Math.round(width)}px — "${text.slice(0, 26)}"`);
    if (min && chars < min) problems.push(`measure too narrow: ${chars} ${cjk ? 'CJK' : 'chars'} — "${text.slice(0, 26)}"`);
  }
  probe.remove();

  /* ---------------------------------------------------------------- */
  /* Vertical rhythm: gaps between consecutive sections               */
  /* ---------------------------------------------------------------- */
  const sections = [...document.querySelectorAll('main > section, main article > section')];
  for (let i = 1; i < sections.length; i += 1) {
    const prev = sections[i - 1].getBoundingClientRect();
    const next = sections[i].getBoundingClientRect();
    const gap = round(next.top - prev.bottom);
    if (gap > 190) problems.push(`gap of ${gap}px before section ${i}`);
  }

  /* ---------------------------------------------------------------- */
  /* Type scale: five sizes and a figure                                 */
  /* ---------------------------------------------------------------- */
  // Every page sets running text on the site's scale, --t-small to --t-h2:
  // 16, 19, 22, 24 and 36px, with 14px reserved for monospaced data. A
  // display line is 40px or more; a page may show two sizes that large.
  // Nothing in between is allowed, and a product replica is its own design.
  const root = getComputedStyle(document.documentElement);
  const tokens = ['--t-small', '--t-body', '--t-h3', '--t-lede', '--t-h2'].map(
    (name) => Math.round(parseFloat(root.getPropertyValue(name)) * 16 * 2) / 2,
  );
  tokens.push(36, 14);
  const display = new Set();
  const offScale = new Map();
  for (const el of document.querySelectorAll('main p, main li, main dt, main dd, main figcaption')) {
    const text = (el.textContent ?? '').trim();
    if (!text || el.children.length) continue;
    // A case study's body (.ec) keeps its own six-step scale, the way a
    // product replica does.
    if (el.closest('.stage, .pc-walk, .frame-browser, .device, .sr-only, .ec')) continue;
    const size = Math.round(parseFloat(getComputedStyle(el).fontSize) * 2) / 2;
    if (size >= 40) {
      display.add(size);
      continue;
    }
    if (tokens.some((token) => Math.abs(token - size) <= 0.6)) continue;
    if (!offScale.has(size)) {
      const cls = String(el.className ?? '').trim().split(/\s+/).slice(0, 2).join('.');
      offScale.set(size, `${el.tagName.toLowerCase()}${cls ? `.${cls}` : ''}`);
    }
  }
  if (offScale.size) {
    problems.push(
      `running text off the type scale: ${[...offScale].map(([size, el]) => `${size}px (${el})`).join(', ')}`,
    );
  }
  if (display.size > 2) {
    problems.push(`display type has ${display.size} sizes: ${[...display].sort((a, b) => a - b).join(', ')}`);
  }

  return problems;
};

/* ------------------------------------------------------------------ */
const server = await new Promise((resolve) => {
  const s = http.createServer((req, res) => {
    const url = decodeURIComponent((req.url ?? '/').split('?')[0]);
    for (const file of [path.join(ROOT, url), path.join(ROOT, url, 'index.html')]) {
      if (fs.existsSync(file) && fs.statSync(file).isFile()) {
        res.writeHead(200, { 'content-type': MIME[path.extname(file)] ?? 'application/octet-stream' });
        fs.createReadStream(file).pipe(res);
        return;
      }
    }
    res.writeHead(404).end('not found');
  });
  s.listen(PORT, () => {
    PORT = s.address().port;
    resolve(s);
  });
});

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--font-render-hinting=none'],
});

let total = 0;
for (const viewport of VIEWPORTS) {
  for (const route of ROUTES) {
    const page = await browser.newPage();
    await page.setViewport({ width: viewport.width, height: 900, deviceScaleFactor: 1 });
    await page.goto(`http://127.0.0.1:${PORT}${route}`, { waitUntil: 'networkidle0' });
    // Force lazy images in and trigger all reveals instantaneously.
    await page.evaluate(async () => {
      for (const img of document.querySelectorAll('img')) img.loading = 'eager';
      const step = Math.max(400, Math.floor(window.innerHeight * 0.7));
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 40));
      }
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
    });
    await new Promise((r) => setTimeout(r, 500));
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await new Promise((r) => setTimeout(r, 250));

    const problems = await page.evaluate(AUDIT, Object.keys(SOFT_BY_NECESSITY));
    if (problems.length) {
      total += problems.length;
      console.log(`\n✗ ${viewport.name} ${route}`);
      for (const p of problems) console.log(`    ${p}`);
    }
    await page.close();
  }
}

await browser.close();
server.close();

console.log(
  total === 0
    ? `\nno layout problems across ${ROUTES.length} routes x ${VIEWPORTS.length} widths`
    : `\n${total} layout problem(s)`,
);
process.exit(total === 0 ? 0 : 1);
