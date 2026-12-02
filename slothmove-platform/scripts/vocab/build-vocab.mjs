#!/usr/bin/env node
// Builds the /vocab flashcard data into public/vocab/:
//   index.json         [{id, word, level, theme, emoji}] for the topic picker and round building
//   t-<theme>.json     full cards of one topic, fetched only when a round needs them
// Source: the card batches written for SlothMove (JSON arrays) in a private folder, default
// ../output/private/vocab-src/out (never committed). `--sample` builds from lib/vocab/words.ts instead.
// Run from slothmove-platform/:  node scripts/vocab/build-vocab.mjs [--src=DIR] [--sample]
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')).map(([k, v]) => [k, v ?? true]));
const OUT = path.resolve('public/vocab');
const THEMES = ['people', 'body', 'food', 'home', 'work', 'money', 'travel', 'education', 'society', 'news', 'nature', 'tech', 'feelings', 'time', 'leisure', 'actions', 'describe', 'grammar'];
const LEVELS = ['A1', 'A2', 'B1', 'B2'];

let cards = [];
if (args.sample) {
  const require = createRequire(import.meta.url);
  const jiti = require('jiti')(import.meta.url, { alias: { '@': path.resolve('.') }, interopDefault: true });
  cards = jiti('../../lib/vocab/words.ts').WORDS;
} else {
  const src = path.resolve(args.src ?? '../output/private/vocab-src/out');
  const files = fs.readdirSync(src).filter((f) => /^batch-\d+\.json$/.test(f)).sort();
  for (const f of files) cards.push(...JSON.parse(fs.readFileSync(path.join(src, f), 'utf8')));
  console.log(`read ${files.length} batch files from ${src}`);
}

// Month and day names always start with a capital letter.
const PROPER = /^(january|february|march|april|may|june|july|august|september|october|november|december|monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/;
for (const c of cards) if (PROPER.test(c.word ?? '') && !(c.word === 'may' && !/n\./.test(c.pos))) c.word = c.word[0].toUpperCase() + c.word.slice(1);

// Validate. Problems are listed; the build stops if any card is unusable.
const problems = [];
const ids = new Set();
const str = (v) => typeof v === 'string' && v.trim().length > 0;
for (const c of cards) {
  const where = c?.id ?? JSON.stringify(c).slice(0, 40);
  if (!str(c.id) || ids.has(c.id)) problems.push(`${where}: missing or duplicate id`);
  ids.add(c.id);
  for (const k of ['word', 'pos', 'emoji', 'ipa', 'th']) if (!str(c[k])) problems.push(`${where}: missing ${k}`);
  if (!LEVELS.includes(c.level)) problems.push(`${where}: bad level ${c.level}`);
  if (!THEMES.includes(c.theme)) problems.push(`${where}: bad theme ${c.theme}`);
  if (!str(c.ex?.en) || !str(c.ex?.th)) problems.push(`${where}: missing example`);
  if (/[—–]/.test(JSON.stringify(c))) problems.push(`${where}: has an em/en dash`);
  for (const k of ['family', 'pairs']) if (c[k] !== undefined && (!Array.isArray(c[k]) || !c[k].length)) problems.push(`${where}: empty ${k}`);
}
if (problems.length) {
  console.error(`${problems.length} problem(s):\n` + problems.slice(0, 60).join('\n'));
  if (problems.some((p) => /missing (id|word|th|example)|bad (level|theme)|duplicate/.test(p))) process.exit(1);
}

fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (/^(index|t-[a-z]+)\.json$/.test(f)) fs.unlinkSync(path.join(OUT, f));
const index = cards.map(({ id, word, level, theme, emoji }) => ({ id, word, level, theme, emoji }));
fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index));
const counts = {};
for (const t of THEMES) {
  const list = cards.filter((c) => c.theme === t);
  counts[t] = list.length;
  if (list.length) fs.writeFileSync(path.join(OUT, `t-${t}.json`), JSON.stringify(list));
}
console.log(`${cards.length} cards →`, counts);
