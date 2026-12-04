#!/usr/bin/env node
/**
 * Visual and accessibility smoke check against the built static export.
 *
 * Serves out/ on a local port, walks every page in both languages at desktop
 * and phone widths, captures screenshots, and reports:
 *   - console errors and failed requests
 *   - images missing alt text
 *   - headings that skip a level
 *   - text/background contrast below WCAG AA for normal text
 *   - horizontal overflow (the usual cause of mobile scroll bugs)
 *
 * Not a substitute for looking at it, but it catches the things eyes miss.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { mkdir } from 'node:fs/promises';
import puppeteer from 'puppeteer-core';

const CHROME =
  process.env.CHROME_PATH ??
  `${process.env.HOME}/.cache/puppeteer/chrome/mac_arm-149.0.7827.22/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;

const ROOT = path.join(process.cwd(), 'out');
const SHOTS = path.join(process.cwd(), '.qa');
let PORT = 0;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
};

function serve() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const url = decodeURIComponent((req.url ?? '/').split('?')[0]);
      const candidates = [
        path.join(ROOT, url),
        path.join(ROOT, url, 'index.html'),
        path.join(ROOT, `${url.replace(/\/$/, '')}.html`),
      ];
      for (const file of candidates) {
        if (fs.existsSync(file) && fs.statSync(file).isFile()) {
          res.writeHead(200, { 'content-type': MIME[path.extname(file)] ?? 'application/octet-stream' });
          fs.createReadStream(file).pipe(res);
          return;
        }
      }
      res.writeHead(404, { 'content-type': 'text/html' });
      res.end('not found');
    });
    server.listen(PORT, () => {
      PORT = server.address().port;
      resolve(server);
    });
  });
}

/* --------------------------------------------------------------------------
   In-page audits
   -------------------------------------------------------------------------- */
const AUDIT = () => {
  const problems = [];

  // Title and description. A duplicated site name means a page set a plain
  // title string where the root layout's template also appends it.
  const title = document.title;
  if (!title || title.length < 8) problems.push(`title too short: "${title}"`);
  const owner = 'Zeming (Romain) Chen';
  if (title.split(owner).length - 1 > 1) problems.push(`site name repeated in title: "${title}"`);
  const description = document
    .querySelector('meta[name="description"]')
    ?.getAttribute('content');
  // CJK says the same thing in far fewer characters, so the floor differs.
  const cjk = /[\u4e00-\u9fff]/.test(description ?? '');
  const floorLength = cjk ? 24 : 40;
  if (!description || description.length < floorLength) {
    problems.push(
      `missing or thin meta description (${description?.length ?? 0} < ${floorLength}): "${description ?? ''}"`,
    );
  }

  // Alt text
  document.querySelectorAll('img').forEach((img) => {
    if (!img.hasAttribute('alt')) problems.push(`img without alt: ${img.currentSrc || img.src}`);
  });

  // Heading order
  const levels = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) =>
    Number(h.tagName[1]),
  );
  const h1s = levels.filter((l) => l === 1).length;
  if (h1s !== 1) problems.push(`expected exactly one h1, found ${h1s}`);
  for (let i = 1; i < levels.length; i += 1) {
    if (levels[i] - levels[i - 1] > 1) {
      problems.push(`heading jumps h${levels[i - 1]} → h${levels[i]}`);
    }
  }

  // Contrast. Computed colours come back in whatever space they were written
  // in (rgb(), oklab() from color-mix(), color(srgb …)), so each one is drawn
  // to a 1px canvas and read back as sRGB bytes.
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const parse = (value) => {
    if (!value || value === 'transparent') return null;
    probe.clearRect(0, 0, 1, 1);
    probe.fillStyle = '#000';
    probe.fillStyle = value;
    probe.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
    return { r, g, b, a: a / 255 };
  };
  const lum = ({ r, g, b }) => {
    const f = (c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const bgOf = (node) => {
    let el = node;
    while (el) {
      const bg = parse(getComputedStyle(el).backgroundColor);
      if (bg && bg.a > 0.5) return bg;
      el = el.parentElement;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };

  const seen = new Set();
  document.querySelectorAll('p,li,h1,h2,h3,h4,a,span,dt,dd,figcaption,cite,button').forEach((el) => {
    const text = el.textContent?.trim();
    if (!text || text.length < 3) return;
    if (el.querySelector('p,li,h1,h2,h3,h4,span,dt,dd')) return;
    const style = getComputedStyle(el);
    if (style.visibility === 'hidden' || style.display === 'none') return;
    const fg = parse(style.color);
    if (!fg) return;
    const bg = bgOf(el);
    const l1 = lum(fg);
    const l2 = lum(bg);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    const size = parseFloat(style.fontSize);
    const bold = Number(style.fontWeight) >= 700;
    const large = size >= 24 || (bold && size >= 18.66);
    const floor = large ? 3 : 4.5;
    if (ratio < floor) {
      const key = `${style.color}|${size}`;
      if (seen.has(key)) return;
      seen.add(key);
      problems.push(
        `contrast ${ratio.toFixed(2)}:1 (need ${floor}), ${style.color} at ${size}px, "${text.slice(0, 42)}"`,
      );
    }
  });

  // Horizontal overflow, with the widest offending element named.
  const doc = document.documentElement;
  if (doc.scrollWidth > doc.clientWidth + 1) {
    const limit = doc.clientWidth;
    const culprits = [];
    document.querySelectorAll('*').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width > limit + 1 || rect.right > limit + 1) {
        const style = getComputedStyle(el);
        if (style.position === 'fixed') return;
        culprits.push(
          `${el.tagName.toLowerCase()}${el.className ? `.${String(el.className).split(' ').slice(0, 3).join('.')}` : ''} w=${Math.round(rect.width)} right=${Math.round(rect.right)} overflow-x=${style.overflowX}`,
        );
      }
    });
    problems.push(
      `horizontal overflow: ${doc.scrollWidth} > ${doc.clientWidth}${
        culprits.length ? `, widest: ${culprits.slice(0, 4).join(' | ')}` : ''
      }`,
    );
  }

  return problems;
};

/* --------------------------------------------------------------------------
   Run
   -------------------------------------------------------------------------- */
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
const PAGES = [];
for (const locale of ['en', 'zh']) {
  PAGES.push(
    `/${locale}/`,
    `/${locale}/work/`,
    ...PROJECT_SLUGS.map((slug) => `/${locale}/work/${slug}/`),
    `/${locale}/about/`,
    `/${locale}/cv/`,
  );
}
// The static export's single 404 document, served the way GitHub Pages serves it.
PAGES.push('/404.html');

/**
 * Pages whose content must survive without motion and without scripting: every
 * entrance on the site starts hidden and is revealed, so a page that is fine
 * with both on can still be blank with either off.
 */
const STILL_PAGES = PAGES.filter((p) => /\/(en|zh)\/$|\/work\/$|papercraft|spokely|404/.test(p));

/**
 * Nothing that carries content may be left invisible once the page has settled.
 * Run after the page has been scrolled through, so every observer has fired.
 * Window chrome that hides by design while the reader scrolls ([data-chrome],
 * the case study's contents capsule) is not content and is skipped.
 */
const HIDDEN = () => {
  const problems = [];
  const seen = new Set();
  for (const el of document.querySelectorAll('main h1, main h2, main h3, main p, main li, main img, main svg[role="img"], main .stage')) {
    if (el.closest('.sr-only, [aria-hidden="true"], [inert], details:not([open]), [data-chrome]')) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 4 || rect.height < 4) continue;
    let node = el;
    let hidden = null;
    while (node && node !== document.body) {
      const s = getComputedStyle(node);
      if (parseFloat(s.opacity) < 0.05) hidden = 'opacity 0';
      else if (s.visibility === 'hidden') hidden = 'visibility hidden';
      else if (/inset\(\s*100%/.test(s.clipPath)) hidden = 'clipped away';
      if (hidden) break;
      node = node.parentElement;
    }
    if (!hidden) continue;
    // A scroll-driven entrance (animation-timeline: view()) holds its start
    // state until its element is scrolled to; out of the viewport that is
    // correct, and ENTERED below checks it finishes once it is in view.
    const scrollDriven = node
      .getAnimations()
      .some((a) => a.timeline && typeof ViewTimeline !== 'undefined' && a.timeline instanceof ViewTimeline);
    const box = node.getBoundingClientRect();
    if (scrollDriven && (box.bottom < 0 || box.top > window.innerHeight)) continue;
    const label = `${el.tagName.toLowerCase()} ${hidden}: "${(el.textContent || el.getAttribute('alt') || '').trim().slice(0, 36)}"`;
    if (seen.has(label)) continue;
    seen.add(label);
    problems.push(`content left hidden, ${label}`);
  }
  return problems.slice(0, 6);
};

/**
 * Every entrance ends fully visible once it is in view: each [data-enter]
 * block and chapter stage is scrolled to the middle of the viewport, and its
 * opacity, through all its ancestors, must have reached 1.
 */
const ENTERED = async () => {
  const problems = [];
  const opacity = (el) => {
    let o = 1;
    for (let n = el; n && n !== document.body; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity);
    return o;
  };
  for (const el of document.querySelectorAll('[data-enter] > *, .chapter-stage')) {
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    await new Promise((r) => setTimeout(r, 60));
    const o = opacity(el);
    if (o < 0.98) problems.push(`entrance not finished in view (opacity ${o.toFixed(2)}): "${(el.textContent || '').trim().slice(0, 36)}"`);
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
  return problems.slice(0, 6);
};

/**
 * Stages that are mid-run mark themselves [data-playing]; their start state
 * hides parts on purpose. Wait for every run the scroll-through started to
 * finish, up to a bound, so a stage that never finishes still fails HIDDEN.
 */
async function settleStages(page) {
  await page
    .waitForFunction(() => !document.querySelector('[data-playing]'), { timeout: 15000, polling: 200 })
    .catch(() => {});
  // A run's last step drops [data-playing] in the same render that starts its
  // last fade, so wait for the CSS transitions in flight to land as well. A
  // transition that is cancelled rejects `finished`; it has landed too.
  await page.evaluate(() =>
    Promise.allSettled(document.getAnimations().filter((a) => a instanceof CSSTransition).map((a) => a.finished)),
  );
}

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 1000, dpr: 2 },
  { name: 'phone', width: 390, height: 844, dpr: 2 },
];

const server = await serve();
await mkdir(SHOTS, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--font-render-hinting=none'],
});

let failures = 0;

for (const theme of ['light', 'dark']) {
  for (const viewport of VIEWPORTS) {
    // Screenshot every page on desktop light; elsewhere sample the key pages.
    const shotList =
      theme === 'light' && viewport.name === 'desktop'
        ? PAGES
        : PAGES.filter((p) => /\/(en|zh)\/$|\/work\/$|papercraft|spokely|transcreation|about|cv|404/.test(p));

    for (const route of shotList) {
      const page = await browser.newPage();
      await page.setViewport({
        width: viewport.width,
        height: viewport.height,
        deviceScaleFactor: viewport.dpr,
      });
      await page.emulateMediaFeatures([
        { name: 'prefers-color-scheme', value: theme },
        { name: 'prefers-reduced-motion', value: 'no-preference' },
      ]);

      const errors = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
      });
      page.on('requestfailed', (req) => {
        // Next aborts route prefetches when they are no longer needed; that is
        // not a broken link.
        const reason = req.failure()?.errorText ?? '';
        if (reason.includes('ERR_ABORTED')) return;
        errors.push(`request failed (${reason}): ${req.url()}`);
      });
      page.on('pageerror', (err) => errors.push(`page error: ${err.message}`));

      await page.goto(`http://127.0.0.1:${PORT}${route}`, { waitUntil: 'networkidle0' });
      // Step down instantaneously so every Reveal observer triggers even with
      // `html { scroll-behavior: smooth }`, then snap straight back to top.
      await page.evaluate(async () => {
        const step = Math.max(400, Math.floor(window.innerHeight * 0.7));
        for (let y = 0; y <= document.body.scrollHeight; y += step) {
          window.scrollTo({ top: y, behavior: 'instant' });
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
      });
      await new Promise((r) => setTimeout(r, 450));
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await new Promise((r) => setTimeout(r, 250));
      await settleStages(page);

      const problems = [
        ...(await page.evaluate(AUDIT)),
        ...(await page.evaluate(HIDDEN)),
        ...(await page.evaluate(ENTERED)),
      ];
      const all = [...errors, ...problems];

      const label = `${theme}-${viewport.name}-${route.replace(/\//g, '_')}`;
      await page.screenshot({
        path: path.join(SHOTS, `${label}.png`),
        fullPage: theme === 'light' && viewport.name === 'desktop',
      });

      if (all.length) {
        failures += all.length;
        console.log(`\n✗ ${theme}/${viewport.name} ${route}`);
        for (const problem of all) console.log(`    ${problem}`);
      } else {
        console.log(`✓ ${theme}/${viewport.name} ${route}`);
      }

      await page.close();
    }
  }
}

/* --------------------------------------------------------------------------
   Still passes: reduced motion, and no scripting at all. Content must be fully
   visible, nothing may overflow, and under reduced motion nothing may pin.
   -------------------------------------------------------------------------- */
for (const mode of ['reduced-motion', 'no-js']) {
  for (const viewport of VIEWPORTS) {
    for (const route of STILL_PAGES) {
      const page = await browser.newPage();
      await page.setViewport({ width: viewport.width, height: viewport.height, deviceScaleFactor: 1 });
      await page.emulateMediaFeatures([
        { name: 'prefers-color-scheme', value: 'light' },
        { name: 'prefers-reduced-motion', value: mode === 'reduced-motion' ? 'reduce' : 'no-preference' },
      ]);
      if (mode === 'no-js') await page.setJavaScriptEnabled(false);

      const errors = [];
      page.on('pageerror', (err) => errors.push(`page error: ${err.message}`));
      await page.goto(`http://127.0.0.1:${PORT}${route}`, { waitUntil: 'networkidle0' });
      // Scroll through with the wheel rather than from page script: with
      // scripting disabled an async evaluate never resolves, and a real scroll
      // is what fires observers when scripting is on.
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < height; y += 700) {
        await page.mouse.wheel({ deltaY: 700 });
        await new Promise((r) => setTimeout(r, 40));
      }
      await new Promise((r) => setTimeout(r, 400));
      if (mode !== 'no-js') await settleStages(page);

      const problems = [...(await page.evaluate(HIDDEN))];
      if (mode === 'reduced-motion') problems.push(...(await page.evaluate(ENTERED)));
      if (mode === 'reduced-motion') {
        const pinned = await page.evaluate(() => document.querySelectorAll('.pin-spacer').length);
        if (pinned) problems.push(`${pinned} pinned section(s) under reduced motion`);
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      );
      if (overflow) problems.push('horizontal overflow');

      const all = [...errors, ...problems];
      if (all.length) {
        failures += all.length;
        console.log(`\n✗ ${mode}/${viewport.name} ${route}`);
        for (const problem of all) console.log(`    ${problem}`);
      } else {
        console.log(`✓ ${mode}/${viewport.name} ${route}`);
      }
      await page.close();
    }
  }
}

await browser.close();
server.close();

console.log(`\n${failures === 0 ? 'no problems found' : `${failures} problem(s) found`}`);
console.log(`screenshots in ${path.relative(process.cwd(), SHOTS)}/`);
process.exit(failures === 0 ? 0 : 1);
