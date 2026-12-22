import fs from 'node:fs/promises';
import path from 'node:path';
import { FAMILY_ORDER, THEMES } from './themes.mjs';

const ROOT = path.join(import.meta.dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');
const FAMILIES_DIR = path.join(CONTENT_DIR, 'families');
const CACHE_DIR = path.join(ROOT, 'scripts', '.cache');

const TARGET_SUBS = { electronic: 128, default: 24 };
const TARGET_BRANCH_SIZE = { electronic: 8, default: 6 };
const TARGET_EXTRAS = { electronic: 12, default: 8 };

const warnings = [];
const errors = [];
const warn = (m) => {
  warnings.push(m);
  console.warn('WARN  ' + m);
};
const fail = (m) => {
  errors.push(m);
  console.error('ERROR ' + m);
};

const norm = (s = '') =>
  String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`´]/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9\u1100-\u11ff\u3040-\u30ff\u3130-\u318f\u4e00-\u9fff]+/g, ' ')
    .trim();

function parseBirthYear(era = '') {
  const m = String(era).match(/(1[4-9]\d\d|20[0-2]\d)/);
  if (m) return parseInt(m[1], 10);
  const c = String(era).match(/(\d{1,2})\s*世纪/);
  if (c) return (parseInt(c[1], 10) - 1) * 100 + 50;
  return 1950;
}

async function readJson(file, label) {
  try {
    const txt = await fs.readFile(file, 'utf8');
    try {
      return JSON.parse(txt.replace(/^\uFEFF/, ''));
    } catch (e) {
      fail(`${label}: invalid JSON — ${e.message}`);
      return null;
    }
  } catch (e) {
    fail(`${label}: cannot read — ${e.message}`);
    return null;
  }
}

function checkString(val, label, min = 0) {
  if (typeof val !== 'string' || val.trim().length < min) {
    fail(`${label}: expected string${min ? ` (min ${min})` : ''}`);
    return false;
  }
  return true;
}

function checkInt(val, label) {
  if (typeof val !== 'number' || !Number.isFinite(val) || val < 0 || val > 100) {
    fail(`${label}: expected integer 0-100, got ${JSON.stringify(val)}`);
    return false;
  }
  return true;
}

function stripHtml(s) {
  return String(s || '').replace(/[<>]/g, '');
}

async function main() {
  const finalTracks = JSON.parse(await fs.readFile(path.join(CACHE_DIR, 'final-tracks.json'), 'utf8'));
  const trackMap = Object.fromEntries(finalTracks.map((t) => [t.key, t]));
  const timeline = await readJson(path.join(CONTENT_DIR, 'timeline.json'), 'timeline.json');
  const glossary = await readJson(path.join(CONTENT_DIR, 'glossary.json'), 'glossary.json');

  const families = [];
  const allTracks = [];
  let branchCount = 0;
  let unresolved = 0;

  for (const familyId of FAMILY_ORDER) {
    const theme = THEMES[familyId];
    const file = path.join(FAMILIES_DIR, `${familyId}.json`);
    const f = await readJson(file, `families/${familyId}.json`);
    if (!f) continue;
    const L = `families/${familyId}`;
    const targetSubs = TARGET_SUBS[familyId] || TARGET_SUBS.default;
    const targetBranchSize = TARGET_BRANCH_SIZE[familyId] || TARGET_BRANCH_SIZE.default;
    const targetExtras = TARGET_EXTRAS[familyId] || TARGET_EXTRAS.default;

    if (f.id !== familyId) fail(`${L}: id mismatch (${f.id})`);
    for (const [k, min] of [['name', 2], ['en', 2], ['epithet', 6], ['tagline', 10], ['era', 3], ['origin', 2], ['intro', 40], ['manifesto', 8], ['didYouKnow', 20]]) checkString(f[k], `${L}.${k}`, min);
    if (!Array.isArray(f.instruments) || f.instruments.length < 4) fail(`${L}.instruments: need >= 4`);
    if (!Array.isArray(f.keywords) || f.keywords.length < 4) fail(`${L}.keywords: need >= 4`);
    if (!Array.isArray(f.history) || f.history.length !== 5) fail(`${L}.history: need exactly 5, got ${f.history?.length}`);
    if (!Array.isArray(f.listenGuide) || f.listenGuide.length !== 2) fail(`${L}.listenGuide: need exactly 2, got ${f.listenGuide?.length}`);
    if (!f.dna || typeof f.dna !== 'object') fail(`${L}.dna missing`);
    else {
      for (const k of ['energy', 'groove', 'acoustic', 'experiment', 'dance']) checkInt(f.dna[k], `${L}.dna.${k}`);
      checkString(f.dna.bpm, `${L}.dna.bpm`, 2);
    }
    if (!Array.isArray(f.subgenres)) fail(`${L}.subgenres missing`);
    if ((f.subgenres || []).length !== targetSubs) fail(`${L}.subgenres: got ${f.subgenres?.length}, expected ${targetSubs}`);
    if (!Array.isArray(f.extras) || f.extras.length !== targetExtras) fail(`${L}.extras: got ${f.extras?.length}, expected ${targetExtras}`);

    const seenSub = new Set();
    const seenNames = new Set();
    const branchOrder = [];
    const branchMap = new Map();
    const subgenres = (f.subgenres || []).map((sg, idx) => {
      const SL = `${L}/${sg.id || '#' + idx}`;
      if (!sg.id || seenSub.has(sg.id)) fail(`${SL}: missing/duplicate id`);
      seenSub.add(sg.id);
      if (seenNames.has(String(sg.name || '').trim())) fail(`${SL}: duplicate name "${sg.name}"`);
      seenNames.add(String(sg.name || '').trim());
      for (const k of ['name', 'en', 'era', 'origin', 'bpm', 'tagline', 'description', 'why']) checkString(sg[k], `${SL}.${k}`, 2);
      checkInt(sg.energy, `${SL}.energy`);
      if (!Array.isArray(sg.traits) || sg.traits.length < 3) fail(`${SL}.traits: need >= 3`);
      if (!Array.isArray(sg.artists) || sg.artists.length < 3) fail(`${SL}.artists: need >= 3`);
      if (!Array.isArray(sg.also) || sg.also.length !== 2) fail(`${SL}.also: need exactly 2`);
      if (!sg.track || typeof sg.track !== 'object') fail(`${SL}.track missing`);

      // Branch validation
      if (!sg.branch || !sg.branchEn) fail(`${SL}: missing branch/branchEn`);
      else {
        if (!branchMap.has(sg.branch)) {
          branchMap.set(sg.branch, { name: sg.branch, en: sg.branchEn, count: 0 });
          branchOrder.push(sg.branch);
        } else if (branchMap.get(sg.branch).en !== sg.branchEn) {
          fail(`${SL}: inconsistent branchEn for branch "${sg.branch}" ("${sg.branchEn}" vs "${branchMap.get(sg.branch).en}")`);
        }
        branchMap.get(sg.branch).count++;
      }

      const key = `${familyId}/${sg.id}`;
      const meta = trackMap[key];
      const tc = sg.track || {};
      let track;
      if (!meta || !meta.previewUrl) {
        unresolved++;
        warn(`${SL}: no resolved iTunes preview for "${tc.title} — ${tc.artist}" (${key})`);
        track = {
          title: stripHtml(tc.title || ''), artist: stripHtml(tc.artist || ''), year: parseInt(String(tc.year).match(/\d{4}/)?.[0] || '0', 10), note: stripHtml(tc.note || ''),
          album: '', performer: null, itunesTitle: null, itunesArtist: null, cover: null, audio: null, previewUrl: null, artworkUrl: null, trackViewUrl: null,
          storefront: null, trackId: null, key, familyId, familyName: f.name, subId: sg.id, subName: sg.name, playable: false,
        };
      } else {
        const performer = familyId === 'classical' ? meta.itunesArtist : (!norm(meta.itunesArtist).includes(norm(tc.artist).split(' ')[0]) ? meta.itunesArtist : null);
        const cover = meta.coverOk ? meta.cover : meta.artworkUrl || null;
        const audio = meta.audioOk ? meta.audio : meta.previewUrl || null;
        track = {
          title: stripHtml(tc.title || meta.itunesTitle || ''),
          artist: stripHtml(tc.artist || meta.itunesArtist || ''),
          year: parseInt(String(tc.year).match(/\d{4}/)?.[0] || (meta.want && meta.want.year) || 0, 10),
          note: stripHtml(tc.note || ''),
          album: meta.album || '',
          performer,
          itunesTitle: meta.itunesTitle,
          itunesArtist: meta.itunesArtist,
          cover,
          audio,
          previewUrl: meta.previewUrl,
          artworkUrl: meta.artworkUrl,
          trackViewUrl: meta.trackViewUrl,
          storefront: meta.storefront,
          trackId: meta.trackId,
          key,
          familyId,
          familyName: f.name,
          subId: sg.id,
          subName: sg.name,
          playable: !!(audio || meta.previewUrl),
        };
        if (track.playable) allTracks.push(track);
      }

      return {
        id: sg.id, name: sg.name, en: sg.en, branch: sg.branch, branchEn: sg.branchEn,
        era: sg.era, origin: sg.origin, bpm: sg.bpm, energy: sg.energy, tagline: sg.tagline, description: sg.description,
        traits: sg.traits || [], artists: sg.artists || [], why: sg.why, also: sg.also || [],
        birthYear: parseBirthYear(sg.era), track, familyId, familyName: f.name, familyEn: f.en, familyIndex: theme.index, familyColor: theme.primary,
      };
    });

    // Branch size checks
    for (const b of branchMap.values()) {
      if (b.count !== targetBranchSize) fail(`${L}: branch "${b.name}" has ${b.count} subgenres (expected ${targetBranchSize})`);
    }
    const branches = branchOrder.map((b) => branchMap.get(b));
    if (branches.length !== targetSubs / targetBranchSize) fail(`${L}: has ${branches.length} branches (expected ${targetSubs / targetBranchSize})`);
    branchCount += branches.length;

    const extras = (f.extras || []).map((ex, i) => ({
      name: ex.name || `延伸分支 ${i + 1}`, en: ex.en || '', desc: ex.desc || '', track: ex.track || '',
    }));
    const extraNames = new Set();
    for (const ex of extras) {
      const nm = String(ex.name || '').trim();
      if (seenNames.has(nm)) fail(`${L}: extra "${nm}" duplicates a full subgenre name`);
      if (extraNames.has(nm)) fail(`${L}: duplicate extra name "${nm}"`);
      extraNames.add(nm);
    }

    const playableSubs = subgenres.filter((s) => s.track.playable);
    const featuredSub = subgenres.find((s) => s.id === theme.featured && s.track.playable) || playableSubs[0] || subgenres[0];
    const featuredTrack = featuredSub ? featuredSub.track : null;
    const featured = featuredTrack ? { subId: featuredSub.id, label: theme.featuredLabel || featuredTrack.title, ...featuredTrack } : null;

    families.push({
      id: familyId, index: theme.index, name: f.name, en: f.en, epithet: f.epithet, tagline: f.tagline, era: f.era, origin: f.origin,
      intro: f.intro, manifesto: f.manifesto, history: f.history || [], dna: f.dna || {}, instruments: f.instruments || [], keywords: f.keywords || [],
      didYouKnow: f.didYouKnow, listenGuide: f.listenGuide || [], subgenres, extras, branches, featured,
      theme: { ...theme, id: familyId },
    });
    console.log(`${theme.index} ${f.name.padEnd(8)} ${String(subgenres.length).padStart(3)} subgenres · ${branches.length} branches · ${extras.length} extras · playable ${playableSubs.length}`);
  }

  // Timeline validation
  let cleanTimeline = { eras: [], events: [], tech: [] };
  if (timeline) {
    if (!Array.isArray(timeline.eras) || timeline.eras.length !== 6) fail('timeline.eras: need exactly 6');
    if (!Array.isArray(timeline.events) || timeline.events.length < 60) fail(`timeline.events: too few (${timeline.events?.length}; expected 60+)`);
    if (!Array.isArray(timeline.tech) || timeline.tech.length < 10) fail(`timeline.tech: too few (${timeline.tech?.length}; expected 10+)`);
    const eraIds = new Set((timeline.eras || []).map((e) => e.id));
    const validFams = new Set(FAMILY_ORDER);
    const events = (timeline.events || []).map((ev, i) => {
      if (!eraIds.has(ev.era)) fail(`timeline.events[${i}]: invalid era ${ev.era}`);
      if (!Array.isArray(ev.families) || ev.families.some((x) => !validFams.has(x))) fail(`timeline.events[${i}]: invalid families ${JSON.stringify(ev.families)}`);
      return { year: parseInt(String(ev.year).match(/\d{4}/)?.[0] || ev.year, 10), yearLabel: String(ev.year), era: ev.era, title: ev.title, text: ev.text, families: ev.families || [] };
    }).sort((a, b) => a.year - b.year);
    cleanTimeline = {
      eras: timeline.eras.map((e) => ({ id: e.id, name: e.name, range: e.range, summary: e.summary, events: events.filter((ev) => ev.era === e.id) })),
      events,
      tech: timeline.tech || [],
    };
  }

  // Glossary validation
  let cleanGlossary = [];
  if (Array.isArray(glossary)) {
    if (glossary.length < 24) warn(`glossary: expected 24+ terms, got ${glossary.length}`);
    cleanGlossary = glossary.map((g, i) => {
      for (const k of ['term', 'en', 'category', 'text']) if (!g[k]) fail(`glossary[${i}].${k} missing`);
      return { term: g.term, en: g.en, category: g.category, text: g.text };
    });
  } else fail('glossary.json: expected array');

  const meta = {
    title: 'MUSIVERSE 声域',
    tagline: '一张可以聆听的音乐风格星图',
    familyCount: families.length,
    subgenreCount: families.reduce((n, f) => n + f.subgenres.length, 0),
    extraCount: families.reduce((n, f) => n + f.extras.length, 0),
    branchCount,
    trackCount: allTracks.length,
    unresolvedCount: unresolved,
    eraCount: cleanTimeline.eras.length,
    eventCount: cleanTimeline.events.length,
    techCount: cleanTimeline.tech.length,
    termCount: cleanGlossary.length,
    updated: new Date().toISOString().slice(0, 10),
  };

  const data = { meta, families, tracks: allTracks, timeline: cleanTimeline, glossary: cleanGlossary };
  await fs.writeFile(path.join(ROOT, 'data.json'), JSON.stringify(data, null, 2));
  await fs.writeFile(path.join(ROOT, 'data.js'), '/* Auto-generated by scripts/build-data.mjs — do not edit directly. */\nwindow.MUSIVERSE = ' + JSON.stringify(data) + ';\n');
  console.log(`\nBuilt data.js: ${meta.familyCount} families, ${meta.branchCount} branches, ${meta.subgenreCount} subgenres, ${meta.extraCount} extras, ${meta.trackCount} playable tracks (${meta.unresolvedCount} unresolved), ${meta.eventCount} timeline events, ${meta.techCount} tech items, ${meta.termCount} glossary terms.`);
  if (warnings.length) console.log(`Warnings: ${warnings.length}`);
  if (errors.length) {
    console.error(`Errors: ${errors.length}`);
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
