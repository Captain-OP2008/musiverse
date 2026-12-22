#!/usr/bin/env node
/* Merge the 8 original electronic subgenres + four parallel part files into content/families/electronic.json. */
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.join(import.meta.dirname, '..');
const FAM_DIR = path.join(ROOT, 'content', 'families');
const PARTS_DIR = path.join(ROOT, 'content', 'parts');
const BASE_FILE = path.join(PARTS_DIR, 'electronic-base.json');
const OUT_FILE = path.join(FAM_DIR, 'electronic.json');

const BRANCHES = [
  ['浩室', 'House'],
  ['科技舞曲', 'Techno'],
  ['迷幻舞曲', 'Trance'],
  ['鼓打贝斯与丛林', 'Drum & Bass / Jungle'],
  ['回响贝斯与低音', 'Dubstep & Bass'],
  ['硬核与硬派', 'Hardcore & Hardstyle'],
  ['氛围与缓拍', 'Ambient & Downtempo'],
  ['智能舞曲与故障', 'IDM & Glitch'],
  ['合成器浪潮与复古', 'Synthwave & Retro'],
  ['车库与碎拍', 'Garage & Breaks'],
  ['全球俱乐部', 'Global Club'],
  ['足步与俱乐部', 'Footwork & Club'],
  ['欧陆与意大利', 'Euro & Italo'],
  ['低音与未来', 'Bass & Future'],
  ['迷幻出神', 'Psytrance & Psychedelic'],
  ['芯片音乐与实验电子', 'Chiptune & Experimental'],
];

const EXISTING_BRANCH = {
  house: '浩室',
  techno: '科技舞曲',
  trance: '迷幻舞曲',
  'drum-and-bass': '鼓打贝斯与丛林',
  dubstep: '回响贝斯与低音',
  synthwave: '合成器浪潮与复古',
  ambient: '氛围与缓拍',
  idm: '智能舞曲与故障',
};

async function readJson(file) {
  const txt = await fs.readFile(file, 'utf8');
  return JSON.parse(txt.replace(/^\uFEFF/, ''));
}

async function main() {
  await fs.mkdir(PARTS_DIR, { recursive: true });
  // Keep the original 8-entry electronic.json as the base file (idempotent).
  let base;
  try {
    base = await readJson(BASE_FILE);
  } catch {
    base = await readJson(OUT_FILE);
    if (!base.subgenres || base.subgenres.length !== 8) {
      throw new Error('Cannot find electronic-base.json and electronic.json is not the original 8-entry file.');
    }
    await fs.writeFile(BASE_FILE, JSON.stringify(base, null, 2));
    console.log('Saved base electronic file to content/parts/electronic-base.json');
  }

  const branchEn = Object.fromEntries(BRANCHES);
  const baseSubs = base.subgenres.map((sg) => {
    const b = EXISTING_BRANCH[sg.id];
    if (!b) throw new Error(`No branch mapping for existing electronic subgenre: ${sg.id}`);
    return { ...sg, branch: b, branchEn: branchEn[b] };
  });

  const parts = [];
  for (let i = 1; i <= 4; i++) {
    const name = `electronic-0${i}.json`;
    const file = path.join(PARTS_DIR, name);
    try {
      parts.push({ name, data: await readJson(file) });
    } catch (e) {
      throw new Error(`Missing or invalid part file: content/parts/${name} (${e.message})`);
    }
  }

  // Validate declared branches in each part.
  for (const { name, data } of parts) {
    if (!Array.isArray(data.branches) || !Array.isArray(data.subgenres)) throw new Error(`${name}: missing branches/subgenres`);
    for (const b of data.branches) {
      if (branchEn[b.name] !== b.en) throw new Error(`${name}: branch "${b.name}" / "${b.en}" does not match expected "${branchEn[b.name]}"`);
    }
  }

  const newSubs = [];
  for (const { name, data } of parts) {
    for (const sg of data.subgenres) {
      if (!branchEn[sg.branch]) throw new Error(`${name}: subgenre ${sg.id} has unknown branch "${sg.branch}"`);
      if (sg.branchEn !== branchEn[sg.branch]) throw new Error(`${name}: subgenre ${sg.id} branchEn mismatch`);
      newSubs.push(sg);
    }
  }

  // Merge ordered by branch: existing entry first, then new entries in part order.
  const allSubs = [];
  const issues = [];
  for (const [b, en] of BRANCHES) {
    const existing = baseSubs.filter((s) => s.branch === b);
    const added = newSubs.filter((s) => s.branch === b);
    const combined = [...existing, ...added];
    if (combined.length !== 8) issues.push(`Branch "${b}" (${en}): ${combined.length} subgenres (expected 8; existing ${existing.length}, new ${added.length})`);
    allSubs.push(...combined);
  }

  // Duplicate checks.
  const ids = new Map();
  const names = new Map();
  const ens = new Map();
  for (const s of allSubs) {
    for (const [label, map, val] of [['id', ids, s.id], ['name', names, s.name], ['en', ens, s.en]]) {
      const key = String(val || '').toLowerCase().trim();
      if (!key) issues.push(`Subgenre ${s.id || '?'} missing ${label}`);
      else if (map.has(key)) issues.push(`Duplicate ${label}: "${val}" (${map.get(key)} vs ${s.id})`);
      else map.set(key, s.id);
    }
  }
  if (allSubs.length !== 128) issues.push(`Total subgenres ${allSubs.length} (expected 128)`);

  // Extras from part 1.
  const extras = parts[0].data.extras || [];
  if (!Array.isArray(extras) || extras.length !== 12) issues.push(`Extras: ${extras ? extras.length : 0} (expected 12)`);
  for (const ex of extras) {
    if (names.has(String(ex.name || '').toLowerCase().trim())) issues.push(`Extra duplicates full subgenre name: ${ex.name}`);
  }
  const extraNames = new Set();
  for (const ex of extras) {
    const k = String(ex.name || '').toLowerCase().trim();
    if (extraNames.has(k)) issues.push(`Duplicate extra name: ${ex.name}`);
    extraNames.add(k);
  }

  if (issues.length) {
    console.error('Merge validation issues:');
    for (const i of issues) console.error('  - ' + i);
    process.exitCode = 1;
    if (allSubs.length !== 128) throw new Error('Aborting merge because total count is wrong.');
  }

  const merged = { ...base, subgenres: allSubs, extras };
  await fs.writeFile(OUT_FILE, JSON.stringify(merged, null, 2) + '\n');
  console.log(`Merged electronic.json: ${allSubs.length} subgenres across ${BRANCHES.length} branches, ${extras.length} extras.`);
  for (const [b] of BRANCHES) {
    const n = allSubs.filter((s) => s.branch === b).length;
    console.log(`  ${b.padEnd(10)} ${n}`);
  }
  if (issues.length) console.error(`Issues: ${issues.length}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
