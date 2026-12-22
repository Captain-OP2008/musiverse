#!/usr/bin/env node
/* Append new-family events from content/parts/timeline-new.json into content/timeline.json. */
import fs from 'node:fs/promises';
import path from 'node:path';
import { FAMILY_ORDER } from './themes.mjs';

const ROOT = path.join(import.meta.dirname, '..');
const TIMELINE = path.join(ROOT, 'content', 'timeline.json');
const PART = path.join(ROOT, 'content', 'parts', 'timeline-new.json');
const len = (s) => [...String(s || '')].length;
const ERA_RANGE = { roots: [0, 1899], electric: [1900, 1949], youth: [1950, 1969], plural: [1970, 1989], digital: [1990, 2009], algorithm: [2010, 2100] };

async function readJson(file) {
  const txt = await fs.readFile(file, 'utf8');
  return JSON.parse(txt.replace(/^\uFEFF/, ''));
}

async function main() {
  const timeline = await readJson(TIMELINE);
  const part = await readJson(PART);
  const issues = [];
  const eraIds = new Set(timeline.eras.map((e) => e.id));
  const famIds = new Set(FAMILY_ORDER);
  const existingTitles = new Set(timeline.events.map((e) => String(e.title).trim()));
  const incoming = part.events || [];
  const seen = new Set();
  let added = 0, updated = 0;

  for (const [i, ev] of incoming.entries()) {
    const tag = `timeline-new[${i}] ${ev.year} ${ev.title}`;
    const year = Number(ev.year);
    if (!Number.isInteger(year) || year < 1000 || year > 2100) { issues.push(`${tag}: bad year`); continue; }
    if (!eraIds.has(ev.era)) { issues.push(`${tag}: bad era ${ev.era}`); continue; }
    const [lo, hi] = ERA_RANGE[ev.era];
    if (year < lo || year > hi) issues.push(`${tag}: year ${year} outside era ${ev.era} (${lo}–${hi})`);
    if (!Array.isArray(ev.families) || !ev.families.length || ev.families.some((f) => !famIds.has(f))) { issues.push(`${tag}: bad families ${JSON.stringify(ev.families)}`); continue; }
    if (typeof ev.text !== 'string' || len(ev.text) < 220 || len(ev.text) > 360) { issues.push(`${tag}: text length ${len(ev.text)} (expected 220–360)`); continue; }
    const key = `${year}|${String(ev.title).trim()}`;
    if (seen.has(key)) { issues.push(`${tag}: duplicate in part`); continue; }
    seen.add(key);
    const clean = { year, yearLabel: String(ev.yearLabel || year), era: ev.era, title: String(ev.title).trim(), text: ev.text.trim(), families: ev.families };
    const found = timeline.events.find((e) => e.year === year && String(e.title).trim() === clean.title);
    if (found) { found.text = clean.text; found.families = clean.families; updated++; }
    else { timeline.events.push(clean); added++; }
  }

  // title duplicates against existing events (excluding updates)
  const titleCount = new Map();
  for (const e of timeline.events) titleCount.set(String(e.title).trim(), (titleCount.get(String(e.title).trim()) || 0) + 1);
  for (const [t, n] of titleCount) if (n > 1) issues.push(`duplicate event title: ${t} (${n})`);

  if (issues.length) {
    console.error('Timeline-new merge issues:');
    for (const x of issues) console.error('  - ' + x);
    process.exitCode = 1;
    return;
  }
  timeline.events.sort((a, b) => a.year - b.year);
  await fs.writeFile(TIMELINE, JSON.stringify(timeline, null, 2) + '\n');
  const newFams = ['reggae', 'african', 'southasia', 'mena', 'seasia', 'gospel', 'europe', 'experimental'];
  console.log(`Merged timeline-new: +${added} added, ${updated} updated → ${timeline.events.length} events total.`);
  for (const f of newFams) console.log(`  ${f.padEnd(12)} ${timeline.events.filter((e) => e.families.includes(f)).length} events`);
}

main().catch((e) => { console.error(e); process.exit(1); });
