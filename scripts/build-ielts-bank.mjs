#!/usr/bin/env node
/**
 * Writes lib/worlds/ielts-bank.json from the ielts-coach repository's
 * references/question_bank_complete.json: each section's topics with their
 * id, English and Chinese names, and whether the topic was carried over from
 * the previous season (`carried_over_from` set in the source).
 *
 * Usage: node scripts/build-ielts-bank.mjs <path to question_bank_complete.json>
 */
import fs from 'node:fs';
import path from 'node:path';

const SECTIONS = [
  'part1_new',
  'part23_new',
  'part1_retained',
  'part1_essential',
  'part23_retained',
  'part1_nonmainland',
  'part23_nonmainland',
];

const src = process.argv[2];
if (!src) throw new Error('usage: node scripts/build-ielts-bank.mjs <question_bank_complete.json>');
const bank = JSON.parse(fs.readFileSync(src, 'utf8'));
const meta = bank.metadata;

const sections = SECTIONS.map((key) => {
  const topics = bank[key].map((t) => ({
    id: t.topic_id,
    en: t.name_en,
    zh: t.name_cn,
    carried: Boolean(t.carried_over_from),
  }));
  if (topics.length !== meta.total_topics[key]) {
    throw new Error(`${key}: ${topics.length} topics, metadata says ${meta.total_topics[key]}`);
  }
  return { key, topics };
});

const total = sections.reduce((n, s) => n + s.topics.length, 0);
const carried = sections.reduce((n, s) => n + s.topics.filter((t) => t.carried).length, 0);
if (total !== meta.total_topics.total) throw new Error(`${total} topics, metadata says ${meta.total_topics.total}`);
if (carried !== meta.carried_over_topics) throw new Error(`${carried} carried over, metadata says ${meta.carried_over_topics}`);

const out = path.join(process.cwd(), 'lib', 'worlds', 'ielts-bank.json');
fs.writeFileSync(out, `${JSON.stringify({ season: meta.season, cutoff: meta.cutoff, sections }, null, 1)}\n`);
console.log(`${out}: ${total} topics, ${carried} carried over`);
