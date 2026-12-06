#!/usr/bin/env node
/**
 * Overlap audit.
 *
 * Loads each page of the built export at three widths, in both languages,
 * and checks every visible text node, line by line:
 *
 *   - covered: something else is painted on top of the line, either another
 *     element with a background, an image or a graphic, or another text;
 *   - clipped: the line runs past an ancestor with `overflow: hidden` or
 *     `clip` and part of it is cut off, or `text-overflow` truncates it;
 *   - outside: the line runs past the box of the block that contains it, or
 *     past the edge of the viewport.
 *
 * Text inside a scrolling region (overflow auto or scroll) is not clipped,
 * it is scrolled; text in fixed or sticky chrome is not checked for cover,
 * since the page scrolls under it by design. Hit testing ignores elements
 * with `pointer-events: none`, so a decorative layer drawn over text with it
 * set (pen marks, a device bezel) is not reported.
 *
 * Motion is reduced, so every stage shows its finished state.
 *
 * Run against the built export:  node scripts/overlap-audit.mjs
 * Or against a served copy:      node scripts/overlap-audit.mjs http://127.0.0.1:4400
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const CHROME =
  process.env.CHROME_PATH ??
  `${process.env.HOME}/.cache/puppeteer/chrome/mac_arm-149.0.7827.22/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;

const ROOT = path.join(process.cwd(), 'out');
let PORT = 0;
// An origin may be passed on the command line, so a hosted copy of the same
// export can be audited: node scripts/overlap-audit.mjs http://127.0.0.1:4400
const BASE = (process.argv[2] ?? '').replace(/\/$/, '');
const WIDTHS = [390, 1440, 1920];
const HEIGHT = 900;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
};

if (!fs.existsSync(path.join(ROOT, 'index.html'))) {
  throw new Error('out/ has no export; run `npm run build` first');
}

const PROJECT_SLUGS = fs
  .readdirSync(path.join(ROOT, 'en', 'work'), { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);
if (PROJECT_SLUGS.length === 0) throw new Error('out/en/work/ has no case pages');

const ROUTES = ['en', 'zh'].flatMap((locale) => [
  `/${locale}/`,
  `/${locale}/work/`,
  ...PROJECT_SLUGS.map((slug) => `/${locale}/work/${slug}/`),
  `/${locale}/about/`,
  `/${locale}/cv/`,
]);

/**
 * Runs in the page. Returns every problem as a string, deduplicated.
 * `HEIGHT` is the viewport height, for stepping through the page.
 */
const AUDIT = async (HEIGHT) => {
  const problems = new Set();
  const vw = document.documentElement.clientWidth;
  const snippet = (s) => {
    const t = s.replace(/\s+/g, ' ').trim();
    return t.length > 40 ? `${t.slice(0, 40)}…` : t;
  };
  const label = (el) => {
    const cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    return `${el.tagName.toLowerCase()}${cls ? `.${cls}` : ''}`;
  };
  const style = (el) => getComputedStyle(el);
  function* ancestors(el) {
    for (let n = el; n && n !== document.body; n = n.parentElement) yield n;
  }
  const isScreenReaderOnly = (el) => {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const s = style(n);
      if (s.position === 'absolute' && parseFloat(s.width) <= 1 && parseFloat(s.height) <= 1) return true;
      if (s.clipPath === 'inset(50%)' || s.clip === 'rect(0px, 0px, 0px, 0px)') return true;
    }
    return false;
  };
  const isPinned = (el) => {
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      const p = style(n).position;
      if (p === 'fixed' || p === 'sticky') return true;
    }
    return false;
  };
  const isTransparent = (el) => {
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      const s = style(n);
      if (parseFloat(s.opacity) < 0.05 || s.visibility === 'hidden') return true;
    }
    return false;
  };
  /** Text that is meant to be seen: rendered, opaque, not for screen readers only. */
  const visible = (el) =>
    el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) &&
    !isTransparent(el) &&
    !isScreenReaderOnly(el);

  // 1. Every line of every visible text node, in page coordinates.
  const lines = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? '';
    if (!text.trim()) continue;
    const el = node.parentElement;
    if (!el || el.closest('script, style, noscript, template, svg, [hidden]')) continue;
    if (!visible(el)) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const size = parseFloat(style(el).fontSize);
    for (const r of range.getClientRects()) {
      if (r.width < 2 || r.height < 2) continue;
      lines.push({ el, node, text, size, x: r.left, y: r.top + scrollY, w: r.width, h: r.height });
    }
  }

  /** Whether the last character on a line is a full-width closing mark. */
  const endsWithClosingMark = (line) => {
    const t = line.node.textContent ?? '';
    const r = document.createRange();
    const top = line.y - scrollY;
    for (let i = t.length - 1; i >= 0; i--) {
      r.setStart(line.node, i);
      r.setEnd(line.node, i + 1);
      const c = r.getBoundingClientRect();
      if (c.width === 0 || c.top >= top + line.h || c.bottom <= top) continue;
      return '）」』】〉》，。、；：！？'.includes(t[i]) && Math.abs(c.right - (line.x + line.w)) < 1;
    }
    return false;
  };

  // 2. Clipped and outside: purely geometric, from the boxes as laid out.
  const truncated = new Set();
  for (const line of lines) {
    const { el, text, size } = line;
    const top = line.y - scrollY;
    const box = { left: line.x, right: line.x + line.w, top, bottom: top + line.h };
    const slackY = size * 0.35;

    // An ellipsis on the line's own box: reported once, as truncated, and
    // not again as outside, clipped or covered, since the line's glyphs run
    // on past the visible box. An element marked `data-truncate` is cut to
    // one line by design and carries its full text in `title`.
    const ellipsis = [...ancestors(el)].find(
      (n) => style(n).textOverflow === 'ellipsis' && n.scrollWidth > n.clientWidth + 1,
    );
    if (ellipsis) {
      line.skip = true;
      if (!truncated.has(ellipsis) && !ellipsis.hasAttribute('data-truncate')) {
        truncated.add(ellipsis);
        problems.add(`truncated with an ellipsis in ${label(ellipsis)}: "${snippet(ellipsis.textContent ?? '')}"`);
      }
      continue;
    }

    // The block the line belongs to: the nearest ancestor that makes a box.
    let block = el;
    while (block.parentElement && ['inline', 'contents'].includes(style(block).display)) block = block.parentElement;
    const b = block.getBoundingClientRect();
    // A full-width closing mark at the end of a line has its blank half
    // hung past the box (text-spacing-trim); its ink stays inside.
    const hung = box.right > b.right + 2 && box.right <= b.right + size * 0.5 && endsWithClosingMark(line);
    if (box.left < b.left - 2 || (box.right > b.right + 2 && !hung) || box.top < b.top - slackY || box.bottom > b.bottom + slackY) {
      const dx = Math.max(b.left - box.left, box.right - b.right);
      problems.add(`outside ${label(block)} by ${Math.round(Math.max(dx, 0))}px: "${snippet(text)}"`);
    }

    // Clipping ancestors, up to the first one that scrolls.
    let scrolled = false;
    for (const n of ancestors(el)) {
      const s = style(n);
      const ox = s.overflowX;
      const oy = s.overflowY;
      if (['auto', 'scroll'].includes(ox) || ['auto', 'scroll'].includes(oy)) {
        scrolled = true;
        break;
      }
      if (ox === 'visible' && oy === 'visible') continue;
      // The box as painted. A scaled or tilted stage reports a transformed
      // rect but untransformed client sizes, so the borders are scaled by
      // the same ratio.
      const r = n.getBoundingClientRect();
      const kx = n.offsetWidth ? r.width / n.offsetWidth : 1;
      const ky = n.offsetHeight ? r.height / n.offsetHeight : 1;
      const inner = {
        left: r.left + n.clientLeft * kx,
        top: r.top + n.clientTop * ky,
        right: r.right - (n.offsetWidth - n.clientWidth - n.clientLeft) * kx,
        bottom: r.bottom - (n.offsetHeight - n.clientHeight - n.clientTop) * ky,
      };
      const cutX = ox !== 'visible' && (box.left < inner.left - 1 || box.right > inner.right + 1);
      const cutY = oy !== 'visible' && (box.top < inner.top - slackY || box.bottom > inner.bottom + slackY);
      if (cutX || cutY) {
        problems.add(`clipped by ${label(n)} (overflow ${ox}/${oy}): "${snippet(text)}"`);
        break;
      }
    }

    if (!scrolled && !isPinned(el) && (box.left < -1 || box.right > vw + 1)) {
      problems.add(`past the viewport edge by ${Math.round(Math.max(-box.left, box.right - vw))}px: "${snippet(text)}"`);
    }
    line.scrolled = scrolled;
  }

  /**
   * Whether an element paints anything of its own at a point: a background,
   * a border, a shadow, an image, or a drawn shape. A transparent wrapper, or
   * an outer <svg> whose shapes miss the point, covers nothing.
   */
  const paints = (n, x, y) => {
    if (n.closest('svg')) return n.tagName.toLowerCase() !== 'svg';
    if (['img', 'video', 'canvas', 'iframe'].includes(n.tagName.toLowerCase())) return true;
    const s = style(n);
    if (s.backgroundImage !== 'none') return true;
    if (!/rgba\(.*,\s*0\)$|transparent/.test(s.backgroundColor)) return true;
    if (s.boxShadow !== 'none') return true;
    // Its own text, where a line of it passes through the point.
    for (const child of n.childNodes) {
      if (child.nodeType !== Node.TEXT_NODE || !child.textContent?.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(child);
      for (const t of range.getClientRects()) {
        if (x >= t.left && x <= t.right && y >= t.top && y <= t.bottom) return true;
      }
    }
    // A border paints only along the edge, and only where the element's own
    // box is. An overlay pseudo-element can put the element in the hit stack
    // far outside that box (a row-wide click target), where its border is
    // nowhere near the point.
    const r = n.getBoundingClientRect();
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) return false;
    const near = (a, b, w) => w > 0 && Math.abs(a - b) <= w;
    return (
      near(x, r.left, parseFloat(s.borderLeftWidth)) ||
      near(x, r.right, parseFloat(s.borderRightWidth)) ||
      near(y, r.top, parseFloat(s.borderTopWidth)) ||
      near(y, r.bottom, parseFloat(s.borderBottomWidth))
    );
  };

  // 3. Covered: hit-test three points on each line, a viewport at a time.
  const chrome = Math.max(
    0,
    ...[...document.querySelectorAll('body *')]
      .filter((n) => style(n).position === 'fixed' || (style(n).position === 'sticky' && n.closest('header')))
      .map((n) => n.getBoundingClientRect())
      .filter((r) => r.top <= 0 && r.height < HEIGHT / 3)
      .map((r) => r.bottom),
  );
  const pending = lines.filter((l) => !l.skip && !l.scrolled &&!isPinned(l.el) && style(l.el).pointerEvents !== 'none');
  const height = document.documentElement.scrollHeight;
  const step = HEIGHT - chrome - 20;
  for (let y = 0; y < height; y += step) {
    window.scrollTo({ top: y, behavior: 'instant' });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const lo = scrollY + chrome + 4;
    const hi = scrollY + HEIGHT - 4;
    for (const line of pending) {
      if (line.done || line.y + line.h / 2 < lo || line.y + line.h / 2 > hi) continue;
      line.done = true;
      const cy = line.y - scrollY + line.h / 2;
      for (const fx of [0.12, 0.5, 0.88]) {
        const cx = line.x + line.w * fx;
        if (cx < 1 || cx > vw - 1) continue;
        const hit = document.elementsFromPoint(cx, cy).find((n) => !isTransparent(n) && paints(n, cx, cy));
        if (!hit) continue;
        if (hit === line.el || line.el.contains(hit) || hit.contains(line.el)) continue;
        if (isPinned(hit)) continue;
        // Something else is on top of the text at this point.
        const what = hit.textContent?.trim() ? `${label(hit)} "${snippet(hit.textContent)}"` : label(hit);
        problems.add(`covered by ${what}: "${snippet(line.text)}"`);
        break;
      }
    }
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
  return [...problems];
};

const server = BASE
  ? null
  : await new Promise((resolve) => {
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
const origin = BASE || `http://127.0.0.1:${PORT}`;

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--font-render-hinting=none'],
});

let total = 0;
for (const width of WIDTHS) {
  for (const route of ROUTES) {
    const page = await browser.newPage();
    await page.setViewport({ width, height: HEIGHT, deviceScaleFactor: 1 });
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.goto(`${origin}${route}`, { waitUntil: 'networkidle0' });
    // Load every lazy image and let every reveal fire, then settle.
    await page.evaluate(async () => {
      for (const img of document.querySelectorAll('img')) img.loading = 'eager';
      const step = Math.max(400, Math.floor(window.innerHeight * 0.7));
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 40));
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      await document.fonts.ready;
    });
    await new Promise((r) => setTimeout(r, 400));

    const problems = await page.evaluate(AUDIT, HEIGHT);
    if (problems.length) {
      total += problems.length;
      console.log(`\n✗ ${width} ${route}`);
      for (const p of problems) console.log(`    ${p}`);
    }
    await page.close();
  }
}

await browser.close();
server?.close();

console.log(
  total === 0
    ? `\nno overlap problems across ${ROUTES.length} routes x ${WIDTHS.length} widths`
    : `\n${total} overlap problem(s)`,
);
process.exit(total === 0 ? 0 : 1);
