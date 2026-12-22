#!/usr/bin/env node
/* Merge expanded history text from content/parts/timeline-a|b|c.json into content/timeline.json. */
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.join(import.meta.dirname, '..');
const TIMELINE = path.join(ROOT, 'content', 'timeline.json');
const PARTS = ['timeline-a.json', 'timeline-b.json', 'timeline-c.json'].map((n) => path.join(ROOT, 'content', 'parts', n));

const len = (s) => [...String(s || '')].length;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

async function readJson(file) {
  const txt = await fs.readFile(file, 'utf8');
  return JSON.parse(txt.replace(/^\uFEFF/, ''));
}

async function main() {
  const timeline = await readJson(TIMELINE);
  const issues = [];
  const updatedEras = new Set();
  const updatedEvents = new Set();
  const updatedTech = new Set();
  const partEventKeys = new Set();

  for (const file of PARTS) {
    const partName = path.basename(file);
    let part;
    try {
      part = await readJson(file);
    } catch (e) {
      issues.push(`${partName}: cannot read/parse (${e.message})`);
      continue;
    }
    const partEraIds = new Set();

    for (const pe of part.eras || []) {
      const era = timeline.eras.find((e) => e.id === pe.id);
      if (!era) { issues.push(`${partName}: unknown era ${pe.id}`); continue; }
      if (typeof pe.summary !== 'string' || len(pe.summary) < 120) { issues.push(`${partName}: era ${pe.id} summary too short (${len(pe.summary)})`); continue; }
      era.summary = pe.summary.trim();
      partEraIds.add(pe.id);
      updatedEras.add(pe.id);
    }

    if (partEraIds.size) {
      for (const n of part.events || []) {
        const o = timeline.events.find((e) => e.era === n.era && e.year === n.year && String(e.title).trim() === String(n.title).trim());
        const key = `${n.era}|${n.year}|${n.title}`;
        partEventKeys.add(key);
        if (!o) {
          issues.push(`${partName}: event ${n.year} ${n.title} not found in timeline.json`);
          continue;
        }
        if (!same(o.families, n.families) || (o.yearLabel || null) !== (n.yearLabel || null)) {
          issues.push(`${partName}: event ${o.year} ${o.title} identity mismatch`);
          continue;
        }
        if (typeof n.text !== 'string' || len(n.text) < 180) { issues.push(`${partName}: event ${o.year} ${o.title} text too short (${len(n.text)})`); continue; }
        o.text = n.text.trim();
        updatedEvents.add(`${o.era}|${o.year}|${o.title}`);
      }
    }

    for (const pt of part.tech || []) {
      const o = timeline.tech.find((t) => t.year === pt.year && t.name === pt.name);
      if (!o) { issues.push(`${partName}: unknown tech ${pt.year} ${pt.name}`); continue; }
      if (typeof pt.text !== 'string' || len(pt.text) < 140) { issues.push(`${partName}: tech ${pt.year} ${pt.name} text too short (${len(pt.text)})`); continue; }
      o.text = pt.text.trim();
      updatedTech.add(`${o.year}|${o.name}`);
    }
  }

  for (const e of timeline.eras) if (!updatedEras.has(e.id)) issues.push(`era not updated: ${e.id}`);
  for (const key of partEventKeys) if (!updatedEvents.has(key)) issues.push(`event not updated: ${key}`);
  for (const t of timeline.tech) if (!updatedTech.has(`${t.year}|${t.name}`)) issues.push(`tech not updated: ${t.year} ${t.name}`);

  if (issues.length) {
    console.error('Timeline history merge issues:');
    for (const i of issues) console.error('  - ' + i);
    process.exitCode = 1;
    return;
  }

  await fs.writeFile(TIMELINE, JSON.stringify(timeline, null, 2) + '\n');
  console.log(`Merged timeline history: ${timeline.eras.length} eras, ${timeline.events.length} events, ${timeline.tech.length} tech items.`);
  for (const era of timeline.eras) {
    const evs = timeline.events.filter((e) => e.era === era.id);
    const avg = Math.round(evs.reduce((n, e) => n + len(e.text), 0) / evs.length);
    const min = Math.min(...evs.map((e) => len(e.text)));
    const max = Math.max(...evs.map((e) => len(e.text)));
    console.log(`  ${era.name.padEnd(5)} summary ${String(len(era.summary)).padStart(3)} 字 · ${String(evs.length).padStart(2)} events · text ${min}–${max} (avg ${avg})`);
  }
  console.log(`  tech texts: ${timeline.tech.map((t) => len(t.text)).join(', ')}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
