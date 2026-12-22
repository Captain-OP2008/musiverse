#!/usr/bin/env node
/* Resolve & download example tracks for every subgenre in content/families/*.json.
   - Keeps already-resolved tracks from scripts/.cache/final-tracks.json
   - Searches iTunes for new tracks (with storefront fallbacks), caches queries
   - Downloads 600px covers + 30s previews into assets/covers & assets/audio
   Usage:
     node scripts/resolve-all-tracks.mjs                # resolve missing + download missing assets
     node scripts/resolve-all-tracks.mjs --resolve-only
     node scripts/resolve-all-tracks.mjs --download-only
     node scripts/resolve-all-tracks.mjs --retry-unresolved
     node scripts/resolve-all-tracks.mjs --only=electronic
*/
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import { FAMILY_ORDER } from './themes.mjs';

const ROOT = path.join(import.meta.dirname, '..');
const FAM_DIR = path.join(ROOT, 'content', 'families');
const CACHE_DIR = path.join(ROOT, 'scripts', '.cache');
const COVER_DIR = path.join(ROOT, 'assets', 'covers');
const AUDIO_DIR = path.join(ROOT, 'assets', 'audio');
const FINAL_FILE = path.join(CACHE_DIR, 'final-tracks.json');
const SEARCH_CACHE = path.join(CACHE_DIR, 'itunes-search-v2.json');
const REPORT_FILE = path.join(CACHE_DIR, 'resolve-report.json');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const args = process.argv.slice(2);
const RESOLVE_ONLY = args.includes('--resolve-only');
const DOWNLOAD_ONLY = args.includes('--download-only');
const RETRY_UNRESOLVED = args.includes('--retry-unresolved');
const ONLY = (args.find((a) => a.startsWith('--only=')) || '').split('=')[1] || '';
const REFRESH = new Set(((args.find((a) => a.startsWith('--refresh=')) || '').split('=')[1] || '').split(',').map((s) => s.trim()).filter(Boolean));
const NO_DOWNLOAD = args.includes('--no-download');

async function readJson(file, fallback) {
  try {
    return JSON.parse((await fs.readFile(file, 'utf8')).replace(/^\uFEFF/, ''));
  } catch {
    return fallback;
  }
}

async function saveJson(file, data) {
  await fs.writeFile(file, JSON.stringify(data, null, 2));
}

function norm(s = '') {
  return String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`´]/g, '')
    .replace(/&/g, ' and ')
    .replace(/\b(feat|featuring|ft)\b\.?\s+.*$/i, '')
    .replace(/[^a-z0-9\u0e00-\u0e7f\u1100-\u11ff\u3040-\u30ff\u3130-\u318f\u4e00-\u9fff]+/g, ' ')
    .trim();
}

function stripParens(s = '') {
  return String(s)
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/\s+-\s+(remaster(ed)?|live|single version|radio edit|mono|stereo|deluxe|bonus track).*$/i, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokens(s) {
  return norm(s).split(' ').filter(Boolean);
}

function overlap(want, got) {
  const w = [...new Set(tokens(want))];
  const g = new Set(tokens(got));
  if (!w.length) return 0;
  let hit = 0;
  for (const t of w) if (g.has(t)) hit++;
  return hit / w.length;
}

function titleSim(wantTitle, gotTitle) {
  const a = norm(stripParens(wantTitle));
  const b = norm(stripParens(gotTitle));
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (a.replace(/ /g, '') === b.replace(/ /g, '')) return 0.97;
  if (a.includes(b) || b.includes(a)) return 0.88;
  return overlap(a, b) * 0.9;
}

function canonArtist(s = '') {
  return String(s)
    .replace(/\bchief\s+dr\.?\s+/gi, '')
    .replace(/\s*\(mfr\)/gi, '')
    .replace(/\b(?:oum|om|umm)\s+(?:kulthum|kalsoum|kalthoum|koulthoum)\b/gi, 'Umm Kulthum')
    .replace(/\bfair(?:o)?uz\b/gi, 'Fairuz')
    .replace(/\b(?:pumpuang\s+duangjan|phumphuang\s+duangchan)\b/gi, 'Pumpuang Duangjan')
    .replace(/\b(?:jintara\s+poonlarp(?:\s+r\s+siam)?|jintalar\s+poonlab)\b/gi, 'Jintara Poonlarp')
    .replace(/\bbird\s+thongchai(?:\s+mcintyre)?\b/gi, 'Bird Thongchai');
}

function artistSim(wantArtist, gotArtist) {
  const a = norm(canonArtist(wantArtist));
  const b = norm(canonArtist(gotArtist));
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (a.includes(b) || b.includes(a)) return 0.86;
  // Primary artist match (before & / and / , / x)
  const pa = norm(canonArtist(String(wantArtist).split(/\s*(?:&|,|\bfeat\b|\bft\b|\bwith\b|\bx\b|×|\/)\s*/i)[0]));
  const pb = norm(canonArtist(String(gotArtist).split(/\s*(?:&|,|\bfeat\b|\bft\b|\bwith\b|\bx\b|×|\/)\s*/i)[0]));
  if (pa && (pa === pb || pb.includes(pa) || pa.includes(pb))) return 0.78;
  return overlap(a, b) * 0.8;
}

function scoreResult(r, cand) {
  const tn = String(r.trackName || '');
  const an = String(r.artistName || '');
  const cn = String(r.collectionName || '');
  const tSim = titleSim(cand.title, tn);
  const aSim = artistSim(cand.artist, an);
  let score = tSim * 55 + aSim * 40;
  if (r.previewUrl) score += 28;
  if (r.kind === 'song') score += 4;
  const hay = `${tn} ${an} ${cn}`.toLowerCase();
  const wantHay = `${cand.title} ${cand.artist}`.toLowerCase();
  for (const bad of ['karaoke', 'tribute', 'lullaby', 'cover version', 'made famous', 'in the style of', 'backing track', 'originally performed']) {
    if (hay.includes(bad) && !wantHay.includes(bad)) score -= 45;
  }
  for (const ver of ['instrumental', 'acoustic', 'live', 'remix', 're-recorded', 'rerecorded', 'medley']) {
    if (hay.includes(ver) && !wantHay.includes(ver)) score -= ver === 'live' ? 7 : 12;
  }
  for (const ver of ['mixed', 'mix cut', 'continuous mix', 'dj mix']) {
    if (hay.includes(ver) && !wantHay.includes(ver)) score -= 20;
  }
  for (const ver of ['arr.', 'arranged', 'adapt', 'transcription', 'piano version', 'on piano', 'music box', '8-bit version', 'lofi', 'lo-fi', 'slowed', 'reverb', 'sped up', 'speed up']) {
    if (hay.includes(ver) && !wantHay.includes(ver)) score -= 16;
  }
  return { score, tSim, aSim };
}

function storefrontsFor(familyId, subId, text) {
  if (familyId === 'eastasia') {
    if (/[\uac00-\ud7af]/.test(text) || /k-pop|k-rnb|k-hip-hop|k-indie|k-rock|trot/.test(subId)) return ['KR', 'US', 'JP', 'GB', 'TW', 'HK'];
    if (/[\u3040-\u30ff]/.test(text) || /kayokyoku|city-pop|j-pop|vocaloid|enka|j-rock|visual-kei|shibuya|utaite|vtuber|doujin|rhythm-game/.test(subId)) return ['JP', 'US', 'TW', 'HK', 'GB'];
    return ['TW', 'HK', 'CN', 'US', 'JP', 'GB'];
  }
  if (familyId === 'classical') return ['US', 'GB', 'DE', 'JP'];
  if (familyId === 'reggae') return ['JM', 'US', 'GB', 'FR', 'DE', 'JP'];
  if (familyId === 'african') return ['NG', 'ZA', 'KE', 'GH', 'US', 'GB', 'FR'];
  if (familyId === 'southasia') return ['IN', 'PK', 'BD', 'US', 'GB', 'AE'];
  if (familyId === 'mena') return ['AE', 'SA', 'EG', 'TR', 'MA', 'FR', 'US', 'GB'];
  if (familyId === 'seasia') return ['TH', 'ID', 'VN', 'PH', 'MY', 'SG', 'US', 'JP'];
  if (familyId === 'europe') {
    if (/polka/.test(subId)) return ['US', 'GB', 'FR', 'DE'];
    return ['FR', 'IT', 'ES', 'GR', 'DE', 'IE', 'SE', 'GB', 'US'];
  }
  if (familyId === 'gospel' || familyId === 'experimental') return ['US', 'GB', 'JP', 'DE'];
  return ['US', 'GB', 'JP', 'DE'];
}

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
let ampTokenCache = null;

async function getAmpToken(force = false) {
  const TOKEN_FILE = path.join(CACHE_DIR, 'amp-token.json');
  if (!force && ampTokenCache && Date.now() - ampTokenCache.at < 6 * 3600 * 1000) return ampTokenCache.token;
  if (!force) {
    const cached = await readJson(TOKEN_FILE, null);
    if (cached && cached.token && Date.now() - cached.at < 6 * 3600 * 1000) {
      ampTokenCache = cached;
      return cached.token;
    }
  }
  const headers = { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' };
  const pageRes = await fetch('https://music.apple.com/us/browse', { headers, signal: AbortSignal.timeout(20000) });
  const html = await pageRes.text();
  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  let token = null;
  for (const src of scripts) {
    if (!/assets\/index.*\.js/.test(src)) continue;
    const url = src.startsWith('http') ? src : 'https://music.apple.com' + src;
    const jsRes = await fetch(url, { headers, signal: AbortSignal.timeout(25000) });
    const js = await jsRes.text();
    const toks = js.match(/eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/g) || [];
    for (const t of toks) {
      try {
        const p = JSON.parse(Buffer.from(t.split('.')[1], 'base64url').toString());
        if (p.iss === 'AMPWebPlay') {
          token = t;
          break;
        }
      } catch (_) {}
    }
    if (token) break;
  }
  if (!token) throw new Error('Could not extract Apple Music AMP web token');
  ampTokenCache = { token, at: Date.now() };
  await saveJson(TOKEN_FILE, ampTokenCache);
  return token;
}

async function searchITunes(term, country, cache) {
  const key = `${country}|${term.toLowerCase().trim()}`;
  if (cache[key]) return cache[key];
  const cc = country.toLowerCase();
  const url = `https://amp-api.music.apple.com/v1/catalog/${cc}/search?term=${encodeURIComponent(term)}&types=songs&limit=12`;
  let refreshed = false;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const token = await getAmpToken(refreshed);
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}`, Origin: 'https://music.apple.com', Referer: 'https://music.apple.com/', 'User-Agent': UA, Accept: 'application/json' },
        signal: AbortSignal.timeout(12000),
      });
      if (res.status === 401 || res.status === 403) {
        if (!refreshed) {
          refreshed = true;
          await sleep(250);
          continue;
        }
        await sleep(1600 * (attempt + 1));
        continue;
      }
      if (res.status === 429) {
        await sleep(1600 * (attempt + 1));
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const items = (data.results && data.results.songs && data.results.songs.data ? data.results.songs.data : []).map((s) => {
        const a = s.attributes || {};
        const art = a.artwork && a.artwork.url ? a.artwork.url.replace('{w}x{h}', '100x100') : null;
        return {
          trackId: Number(s.id), trackName: a.name, artistName: a.artistName, collectionName: a.albumName,
          releaseDate: a.releaseDate, previewUrl: (a.previews && a.previews[0] && a.previews[0].url) || null,
          artworkUrl100: art, trackViewUrl: a.url, kind: 'song',
        };
      });
      cache[key] = items;
      await saveJson(SEARCH_CACHE, cache);
      await sleep(130);
      return items;
    } catch (e) {
      if (attempt === 4) {
        console.warn(`  search failed: ${country} "${term}" — ${e.message}`);
        return [];
      }
      await sleep(900 * (attempt + 1));
    }
  }
  return [];
}

function buildVariants(title, artist) {
  const cleanTitle = stripParens(title);
  const primaryArtist = String(artist).split(/\s*(?:&|,|\bfeat\b|\bft\b|\bwith\b|\bx\b|×|\/)\s*/i)[0].trim();
  const list = [
    `${title} ${artist}`,
    `${cleanTitle} ${artist}`,
    `${cleanTitle} ${primaryArtist}`,
    `${cleanTitle}`,
  ];
  return [...new Set(list.map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean))];
}

async function resolveOne(cand, cache) {
  const { familyId, subId, title, artist, year } = cand;
  const text = `${title} ${artist}`;
  const storefronts = storefrontsFor(familyId, subId, text);
  const variants = buildVariants(title, artist);
  let best = null;
  let calls = 0;
  for (const country of storefronts) {
    for (const term of variants) {
      const results = await searchITunes(term, country, cache);
      calls++;
      for (const r of results) {
        if (!r.previewUrl) continue;
        const sc = scoreResult(r, cand);
        if (!best || sc.score > best.score) best = { ...r, ...sc, country, term };
      }
      if (best && best.score >= 96) break;
    }
    if (best && best.score >= 92) break;
  }
  return { best, calls };
}

function artwork600(url = '') {
  return url.replace(/\/100x100bb\.(jpg|png)$/i, '/600x600bb.$1');
}

async function fileOk(file, minBytes) {
  try {
    const st = await fs.stat(file);
    return st.size >= minBytes;
  } catch {
    return false;
  }
}

async function download(url, dest, minBytes) {
  if (await fileOk(dest, minBytes)) return { ok: true, size: (await fs.stat(dest)).size, cached: true };
  let lastErr;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 MusiverseAtlas/2.0' }, signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < minBytes) throw new Error(`too small: ${buf.length}`);
      await fs.writeFile(dest, buf);
      return { ok: true, size: buf.length };
    } catch (e) {
      lastErr = e;
      await sleep(500 * (attempt + 1));
    }
  }
  return { ok: false, error: String(lastErr) };
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}

async function main() {
  await fs.mkdir(COVER_DIR, { recursive: true });
  await fs.mkdir(AUDIO_DIR, { recursive: true });
  await fs.mkdir(CACHE_DIR, { recursive: true });

  const oldFinal = await readJson(FINAL_FILE, []);
  const oldMap = Object.fromEntries(oldFinal.map((t) => [t.key, t]));
  const cache = await readJson(SEARCH_CACHE, {});

  // Load all subgenres from content.
  const all = [];
  for (const familyId of FAMILY_ORDER) {
    if (ONLY && familyId !== ONLY) continue;
    const fam = await readJson(path.join(FAM_DIR, `${familyId}.json`), null);
    if (!fam) {
      console.warn(`missing content/families/${familyId}.json — skipped`);
      continue;
    }
    for (const sg of fam.subgenres || []) {
      const tr = sg.track || {};
      all.push({
        key: `${familyId}/${sg.id}`,
        familyId,
        subId: sg.id,
        title: tr.title || '',
        artist: tr.artist || '',
        year: tr.year || '',
        base: `${familyId}__${sg.id}`,
      });
    }
  }
  console.log(`Found ${all.length} subgenres${ONLY ? ` (only=${ONLY})` : ''}. Existing final tracks: ${oldFinal.length}.`);

  const records = [];
  const failures = [];
  const lowConfidence = [];
  let searched = 0;

  if (!DOWNLOAD_ONLY) {
    for (let i = 0; i < all.length; i++) {
      const cand = all[i];
      const prev = oldMap[cand.key];
      const sameWant = prev && norm(prev.want?.title || '') === norm(cand.title) && norm(prev.want?.artist || '') === norm(cand.artist);
      const usablePrev = prev && prev.previewUrl && prev.status !== 'unresolved' && (prev.status === undefined || sameWant) && !REFRESH.has(cand.key);
      if (usablePrev) {
        records.push(prev);
        continue;
      }
      if (!cand.title || !cand.artist) {
        failures.push({ ...cand, reason: 'missing title/artist in content' });
        continue;
      }
      const { best, calls } = await resolveOne(cand, cache);
      searched++;
      if (best && best.previewUrl) {
        const rec = {
          key: cand.key,
          familyId: cand.familyId,
          subId: cand.subId,
          storefront: best.country,
          trackId: best.trackId || null,
          itunesTitle: best.trackName,
          itunesArtist: best.artistName,
          album: best.collectionName,
          releaseDate: best.releaseDate,
          previewUrl: best.previewUrl,
          artworkUrl: artwork600(best.artworkUrl100),
          artworkUrl100: best.artworkUrl100,
          trackViewUrl: best.trackViewUrl,
          cover: `assets/covers/${cand.base}.jpg`,
          audio: `assets/audio/${cand.base}.m4a`,
          want: { title: cand.title, artist: cand.artist, year: cand.year },
          score: Math.round(best.score),
          titleSim: Number(best.tSim.toFixed(2)),
          artistSim: Number(best.aSim.toFixed(2)),
          query: `${best.country}|${best.term}`,
          status: 'resolved',
        };
        records.push(rec);
        // If a re-resolved track points at different media than before, drop the stale local files so they get re-downloaded.
        if (prev && (prev.previewUrl !== rec.previewUrl || prev.artworkUrl !== rec.artworkUrl)) {
          for (const rel of [rec.cover, rec.audio]) {
            try { await fs.unlink(path.join(ROOT, rel)); } catch (_) {}
          }
        }
        if (best.score < 88 || best.tSim < 0.7 || best.aSim < 0.6) {
          lowConfidence.push({ key: cand.key, want: rec.want, got: `${best.trackName} — ${best.artistName} (${best.collectionName})`, score: rec.score, tSim: rec.titleSim, aSim: rec.artistSim, country: best.country });
        }
        if (searched % 10 === 0) console.log(`  [${searched}] resolved ${cand.key} -> ${best.trackName} — ${best.artistName} [${best.country}, ${Math.round(best.score)}]`);
      } else {
        failures.push({ ...cand, reason: 'no preview result' });
        records.push({
          key: cand.key, familyId: cand.familyId, subId: cand.subId, storefront: null, trackId: null, itunesTitle: null, itunesArtist: null, album: null,
          releaseDate: null, previewUrl: null, artworkUrl: null, artworkUrl100: null, trackViewUrl: null,
          cover: `assets/covers/${cand.base}.jpg`, audio: `assets/audio/${cand.base}.m4a`,
          want: { title: cand.title, artist: cand.artist, year: cand.year }, status: 'unresolved',
        });
        console.log(`  ✗ UNRESOLVED ${cand.key}: ${cand.title} — ${cand.artist}`);
      }
    }
    if (ONLY) {
      const merged = [...oldFinal.filter((t) => t.familyId !== ONLY), ...records];
      await saveJson(FINAL_FILE, merged);
    } else {
      await saveJson(FINAL_FILE, records);
    }
    await saveJson(REPORT_FILE, { total: all.length, resolved: records.filter((r) => r.previewUrl).length, failures, lowConfidence });
    console.log(`\nResolution done. Resolved with preview: ${records.filter((r) => r.previewUrl).length}/${all.length}. New searches: ${searched}. Failures: ${failures.length}. Low-confidence: ${lowConfidence.length}.`);
    if (failures.length) console.log('Failures:\n' + failures.map((f) => `  ${f.key}: ${f.title} — ${f.artist} (${f.reason})`).join('\n'));
    if (lowConfidence.length) console.log('Low-confidence (review):\n' + lowConfidence.map((f) => `  ${f.key}: want "${f.want.title} — ${f.want.artist}" got "${f.got}" [${f.score}]`).join('\n'));
  } else {
    records.push(...oldFinal);
  }

  if (RESOLVE_ONLY || NO_DOWNLOAD) {
    console.log('Skipping downloads (--resolve-only/--no-download).');
    return;
  }

  // Download covers & previews.
  const targets = records.filter((r) => r.previewUrl && (!ONLY || r.familyId === ONLY));
  console.log(`\nDownloading assets for ${targets.length} tracks (4 at a time)...`);
  let okCover = 0, okAudio = 0;
  const dlFail = [];
  await mapLimit(targets, 4, async (t) => {
    const [c, a] = await Promise.all([
      download(t.artworkUrl, path.join(ROOT, t.cover), 3000),
      download(t.previewUrl, path.join(ROOT, t.audio), 30000),
    ]);
    t.coverOk = c.ok;
    t.audioOk = a.ok;
    t.audioBytes = a.size || 0;
    if (c.ok) okCover++; else dlFail.push(`${t.key} cover: ${c.error}`);
    if (a.ok) okAudio++; else dlFail.push(`${t.key} audio: ${a.error}`);
    if ((okCover + okAudio) % 80 === 0) console.log(`  ... covers ${okCover}/${targets.length}, audio ${okAudio}/${targets.length}`);
  });
  // Mark unresolved records explicitly.
  for (const r of records) {
    if (!r.previewUrl) { r.coverOk = false; r.audioOk = false; }
  }
  const finalRecords = DOWNLOAD_ONLY ? oldFinal : ONLY ? [...oldFinal.filter((t) => t.familyId !== ONLY), ...records] : records;
  await saveJson(FINAL_FILE, finalRecords);
  console.log(`\nDownload done. covers ${okCover}/${targets.length}, audio ${okAudio}/${targets.length}.`);
  if (dlFail.length) console.log('Download failures:\n' + dlFail.join('\n'));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
