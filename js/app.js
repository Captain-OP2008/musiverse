/* ==========================================================================
   MUSIVERSE 声域 — application (router, views, search, quiz, interactions)
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.MUSIVERSE;
  const ART = window.MUSIVERSE_ART || {};
  const CARD_ART = window.MUSIVERSE_CARD_ART || {};
  const Player = window.MusiversePlayer;
  const view = document.getElementById('view');
  if (!DATA || !Player) {
    if (view) view.innerHTML = '<div class="fatal"><h1>声域加载失败</h1><p>请刷新页面重试。</p></div>';
    return;
  }

  const FAMS = DATA.families;
  const FAM = Object.fromEntries(FAMS.map((f) => [f.id, f]));
  const TRACKS = DATA.tracks;
  const TRACK = Object.fromEntries(TRACKS.map((t) => [t.key, t]));
  const META = DATA.meta;
  const TIMELINE = DATA.timeline || { eras: [], events: [], tech: [] };
  const GLOSSARY = DATA.glossary || [];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const POINT_COLORS = {
    blues: '#e08a3c', jazz: '#e2b65c', soul: '#f0a13a', rock: '#ef3e2f', hiphop: '#f5b82e',
    electronic: '#b8ff2c', metal: '#c9cbd4', folk: '#d9a84e', latin: '#e94f37', classical: '#c9a45c',
    pop: '#ff5c9e', eastasia: '#ff7a6b',
    reggae: '#ffc72c', african: '#f2b134', southasia: '#ff9f1c', mena: '#e0b25a', seasia: '#17a589',
    gospel: '#f2c14e', europe: '#1f4e8c', experimental: '#ff5a36',
  };
  const CARD_LAYOUT = {
    blues: 'span-5 tall', jazz: 'span-7 tall', soul: 'span-4', rock: 'span-4', hiphop: 'span-4',
    electronic: 'span-7 tall', metal: 'span-5 tall', folk: 'span-4', latin: 'span-4', classical: 'span-4',
    pop: 'span-5 tall', eastasia: 'span-7 tall',
    reggae: 'span-6', african: 'span-6', southasia: 'span-4', mena: 'span-4', seasia: 'span-4',
    gospel: 'span-4', europe: 'span-4', experimental: 'span-4',
  };
  const CN_DIGITS = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  const cnNum = (n) => {
    n = Number(n);
    if (!Number.isFinite(n) || n < 0) return String(n);
    if (n < 10) return CN_DIGITS[n];
    if (n === 10) return '十';
    if (n < 20) return '十' + CN_DIGITS[n - 10];
    const tens = Math.floor(n / 10), ones = n % 10;
    return CN_DIGITS[tens] + '十' + (ones ? CN_DIGITS[ones] : '');
  };
  const ORBIT_SHORT_BY_ID = { europe: '欧洲民间', experimental: '实验声音' };
  const DNA_LABELS = [
    ['energy', '能量', 'ENERGY'],
    ['groove', '律动', 'GROOVE'],
    ['acoustic', '原声', 'ACOUSTIC'],
    ['experiment', '实验', 'EXPERIMENT'],
    ['dance', '舞池', 'DANCE'],
  ];

  const state = {
    route: { name: 'home', query: {} },
    cleanup: null,
    wipeBusy: false,
    modalOpen: false,
    modal: null,
    lastFocus: null,
    searchOpen: false,
    search: { results: [], active: -1, index: [] },
    atlas: { filter: 'all', activeKey: null },
    timeline: { filter: 'all' },
    about: { cat: '全部', term: null },
    quiz: null,
    orbit: { onResize: null },
    world: { familyId: null, branch: 'all', query: '', limit: 24 },
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad2 = (n) => String(n).padStart(2, '0');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const STORE_VISITED = 'musiverse-visited-v1';
  const STORE_QUIZ_BEST = 'musiverse-quiz-best-v1';
  function readVisited() {
    try {
      const list = JSON.parse(localStorage.getItem(STORE_VISITED) || '[]');
      return new Set(Array.isArray(list) ? list.filter((id) => FAM[id]) : []);
    } catch (_) { return new Set(); }
  }
  function writeVisited(set) {
    try { localStorage.setItem(STORE_VISITED, JSON.stringify([...set])); } catch (_) {}
  }
  function markVisited(id) {
    if (!FAM[id]) return readVisited();
    const set = readVisited();
    if (!set.has(id)) { set.add(id); writeVisited(set); }
    return set;
  }
  function readQuizBest() {
    try {
      const v = JSON.parse(localStorage.getItem(STORE_QUIZ_BEST) || '{}');
      return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
    } catch (_) { return {}; }
  }
  function writeQuizBest(data) {
    try { localStorage.setItem(STORE_QUIZ_BEST, JSON.stringify(data)); } catch (_) {}
  }
  function dayInfo() {
    const now = new Date();
    const start = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    return {
      dayNum: Math.floor(start / 86400000),
      key: `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`,
      label: `${now.getMonth() + 1} 月 ${now.getDate()} 日`,
    };
  }

  const ICON = {
    play: '<span class="p-icon" aria-hidden="true"><svg class="ico-play" viewBox="0 0 24 24"><path d="M8 5l11 7-11 7V5z"/></svg><svg class="ico-pause" viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg></span>',
    arrow: '<svg class="arrow-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    shuffle: '<svg class="shuffle-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h4l10 10h4M17 7h4v4M3 17h4l2.5-2.5M15 9.5L17 7M21 17v4h-4"/></svg>',
    external: '<svg class="ext-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M11 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-5"/></svg>',
    replay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 5v4h4"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
  };

  function showToast(message, ms = 2400) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-on');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('is-on'), ms);
  }

  function orbitShort(name) {
    // "灵魂与 R&B" → "灵魂R&B", "民谣与乡村" → "民谣乡村"（保留 & 符号）
    return name.replace(/\s*与\s*/g, '').replace(/\s+/g, ' ').trim();
  }

  function styledEn(f) {
    if (f.id === 'rock') {
      return [...f.en].map((ch, j) => `<i style="--r:${[-5, 4, -2, 6, -3, 3][j % 6]}deg">${esc(ch)}</i>`).join('');
    }
    if (f.id === 'eastasia') return `<i>${esc(f.en)}</i>`;
    return esc(f.en);
  }

  function playButton(key, label, cls = '') {
    return `<button class="btn ${cls}" type="button" data-action="play" data-play-key="${esc(key)}">${ICON.play}<span>${esc(label)}</span></button>`;
  }

  function trackByline(t) {
    return `${esc(t.artist)}${t.performer ? ` <span class="performer">· ${esc(t.performer)}</span>` : ''} · ${t.year}`;
  }

  /* ------------------------------------------------------------------------
     Footer
     ------------------------------------------------------------------------ */
  function renderFooter() {
    const worldLinks = FAMS.map((f) => `<a href="#/genre/${f.id}" data-world-link="${f.id}" style="--dot:${f.theme.primary}"><i></i><span>${f.index}</span>${esc(f.name)}<em>${esc(f.en)}</em></a>`).join('');
    return `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-brand">
            <a class="brand" href="#/" aria-label="MUSIVERSE 声域 首页">
              <span class="brand-disc" aria-hidden="true"><i></i></span>
              <span class="brand-text"><strong>MUSIVERSE</strong><em>声域</em></span>
            </a>
            <p>一张可以聆听的音乐风格星图。${cnNum(META.familyCount)}个世界，${cnNum(META.familyCount)}种看法——从密西西比三角洲到东京深夜，声音一直在改道。</p>
            <p class="footer-mini">${META.familyCount} 大声域 · ${META.subgenreCount} 种子风格 · ${META.extraCount} 条延伸支流 · ${META.trackCount} 首范例试听</p>
          </div>
          <div class="footer-col">
            <h4>探索</h4>
            <a href="#/">星图首页</a>
            <a href="#/atlas">曲风罗盘</a>
            <a href="#/timeline">历史时间线</a>
            <a href="#/quiz">听歌识曲</a>
            <a href="#/about">关于 &amp; 声音词典</a>
          </div>
          <div class="footer-col footer-worlds">
            <h4>${cnNum(META.familyCount)}声域</h4>
            <div class="footer-worlds-grid">${worldLinks}</div>
          </div>
          <div class="footer-col footer-credit">
            <h4>数据与致谢</h4>
            <p>曲目元数据、30 秒试听与专辑封面来自 Apple iTunes Search API / Apple Music（美国、日本、英国、台湾、香港商店），版权归原权利人所有，仅用于教育与演示。</p>
            <p>字体由 Google Fonts 提供。全站为纯静态站点，无追踪、无登录。</p>
          </div>
        </div>
        <div class="container footer-bottom">
          <span>© 2026 MUSIVERSE 声域 · 为好奇的耳朵而造</span>
          <span class="footer-motto">LISTEN · FEEL · REPEAT ·</span>
          <span>数据更新于 ${META.updated}</span>
        </div>
      </footer>`;
  }

  /* ------------------------------------------------------------------------
     Scatter plot (shared by home teaser + atlas)
     ------------------------------------------------------------------------ */
  const SCATTER = { x0: 54, x1: 1150, y0: 34, y1: 568, yearMin: 1590, yearMax: 2030, w: 1200, h: 640 };
  function scatterPos(year, energy, i = 0, jitter = true) {
    const { x0, x1, y0, y1, yearMin, yearMax } = SCATTER;
    const jx = jitter ? (((i * 37) % 11) - 5) * 2.5 : 0;
    const jy = jitter ? (((i * 53) % 11) - 5) * 2.5 : 0;
    const nx = (clamp(year, yearMin, yearMax) - yearMin) / (yearMax - yearMin);
    const ny = clamp(energy, 0, 100) / 100;
    return { x: x0 + nx * (x1 - x0) + jx, y: y1 - ny * (y1 - y0) + jy };
  }

  function buildScatterPreview() {
    const W = 1000, H = 446, m = { l: 46, r: 22, t: 24, b: 52 };
    const x = (year) => m.l + ((clamp(year, 1590, 2030) - 1590) / 440) * (W - m.l - m.r);
    const y = (e) => H - m.b - (clamp(e, 0, 100) / 100) * (H - m.t - m.b);
    const xTicks = [1600, 1750, 1850, 1900, 1950, 2000, 2020];
    const yTicks = [0, 25, 50, 75, 100];
    let s = `<svg class="scatter-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${META.subgenreCount} 种子风格的年代与能量散点图">`;
    yTicks.forEach((t) => {
      s += `<line x1="${m.l}" y1="${y(t)}" x2="${W - m.r}" y2="${y(t)}" stroke="rgba(243,239,228,.1)" stroke-dasharray="3 7"/>`;
      s += `<text x="${m.l - 10}" y="${y(t) + 4}" text-anchor="end" class="sc-axis">${t}</text>`;
    });
    xTicks.forEach((t) => {
      s += `<line x1="${x(t)}" y1="${m.t}" x2="${x(t)}" y2="${H - m.b}" stroke="rgba(243,239,228,.07)"/>`;
      s += `<text x="${x(t)}" y="${H - m.b + 21}" text-anchor="middle" class="sc-axis">${t}</text>`;
    });
    s += `<text x="${W - m.r}" y="${H - 8}" text-anchor="end" class="sc-axis-label">诞生年代 →</text>`;
    s += `<text x="${m.l}" y="14" class="sc-axis-label">↑ 能量 ENERGY</text>`;
    let i = 0;
    FAMS.forEach((f) => {
      f.subgenres.forEach((sg) => {
        const px = m.l + ((clamp(sg.birthYear, 1590, 2030) - 1590) / 440) * (W - m.l - m.r) + (((i * 37) % 9) - 4) * 1.5;
        const py = y(sg.energy) + (((i * 53) % 9) - 4) * 1.5;
        s += `<circle class="sc-dot" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.6" fill="${POINT_COLORS[f.id]}" opacity="0.86"/>`;
        i++;
      });
    });
    s += '</svg>';
    return s;
  }

  /* ------------------------------------------------------------------------
     HOME
     ------------------------------------------------------------------------ */
  function worldCard(f, i, visited = readVisited()) {
    const t = f.theme;
    const isVisited = visited.has(f.id);
    const chips = f.subgenres.slice(0, 4).map((s) => `<span>${esc(s.name)}</span>`).join('') + `<span class="wc-chip-more">+${f.subgenres.length - 4}</span>`;
    return `
      <article class="world-card reveal ${CARD_LAYOUT[f.id] || 'span-4'}${isVisited ? ' is-visited' : ''}" data-world="${f.id}" style="--d:${(i % 3) * 80}ms">
        <div class="wc-art" aria-hidden="true">${CARD_ART[f.id] || ART[f.id] || ''}</div>
        <div class="wc-content">
          <header class="wc-top">
            <span class="wc-index">${f.index}</span>${isVisited ? '<span class="wc-visited" title="已探索" aria-label="已探索">✓</span>' : ''}
            <span class="wc-art-label">${esc(t.art)}</span>
            <span class="wc-era">${esc(f.era)}</span>
          </header>
          <div class="wc-title">
            <span class="wc-en">${styledEn(f)}</span>
            <h3 class="wc-cn">${esc(f.name)}</h3>
          </div>
          <p class="wc-epithet">${esc(f.epithet)}</p>
          <div class="wc-bottom">
            <div class="wc-chips">${chips}</div>
            <button class="wc-play" type="button" data-action="play" data-play-key="${f.featured.key}" aria-label="试听${esc(f.name)}代表曲目：${esc(f.featured.title)}">${ICON.play}<span>试听 30s</span></button>
            <span class="wc-enter">进入声域 ${ICON.arrow}</span>
          </div>
        </div>
        <a class="wc-link" href="#/genre/${f.id}" data-world-link="${f.id}" aria-label="进入${esc(f.name)}声域：${esc(f.epithet)}"></a>
      </article>`;
  }

  function coverRows() {
    const ROWS = 4, PER_ROW = 32, TOTAL = ROWS * PER_ROW;
    const rows = Array.from({ length: ROWS }, () => []);
    const n = TRACKS.length;
    for (let i = 0; i < TOTAL; i++) {
      const idx = n <= TOTAL ? i % n : Math.floor((i * n) / TOTAL);
      const t = TRACKS[idx];
      if (t) rows[i % ROWS].push(t);
    }
    return rows.map((list, r) => {
      const items = list.map((t) => `
        <button class="cw-item" type="button" data-action="play" data-play-key="${esc(t.key)}" aria-label="播放 ${esc(t.title)} — ${esc(t.artist)}" title="${esc(t.title)} — ${esc(t.artist)}">
          ${t.cover ? `<img src="${esc(t.cover)}" alt="${esc(t.title)} 封面" loading="lazy" width="168" height="168">` : ''}
          <span class="cw-cap"><b>${esc(t.title)}</b><em>${esc(t.artist)}</em></span>
          <span class="cw-play">${ICON.play}</span>
        </button>`).join('');
      const dur = [112, 132, 102, 122][r] || 110;
      return `<div class="cw-row" style="--dur:${dur}s"><div class="cw-track">${items}${items}</div></div>`;
    }).join('');
  }

  function renderHome() {
    const orbitOuterCount = FAMS.length > 12 ? 12 : FAMS.length;
    const visited = readVisited();
    const visitedCount = visited.size;
    const visitPct = Math.round((visitedCount / FAMS.length) * 100);
    const nextUnvisited = FAMS.find((x) => !visited.has(x.id)) || null;
    const day = dayInfo();
    const dailyWorld = FAMS[((day.dayNum % FAMS.length) + FAMS.length) % FAMS.length];
    const dailySub = dailyWorld.subgenres[(day.dayNum * 5 + 2) % dailyWorld.subgenres.length];
    const dailyTrack = dailySub.track;
    const orbitNodes = FAMS.map((f, i) => `
      <a class="orbit-node${i >= orbitOuterCount ? ' is-inner' : ''}${visited.has(f.id) ? ' is-visited' : ''}" href="#/genre/${f.id}" data-world-link="${f.id}" data-orbit-node="${f.id}" style="--node-color:${f.theme.primary};--node-ink:${f.theme.chipInk};--d:${i * 40}ms" aria-label="进入${esc(f.name)}声域">
        <span class="on-idx">${f.index}</span><span class="on-name">${esc(ORBIT_SHORT_BY_ID[f.id] || orbitShort(f.name))}</span>
      </a>`).join('');
    const tickerItems = FAMS.map((f) => `<span class="ticker-item"><i style="background:${f.theme.primary}"></i>${esc(f.en)}<em>${esc(f.name)}</em></span><span class="ticker-star">✦</span>`).join('');
    const cards = FAMS.map((f, i) => worldCard(f, i, visited)).join('');
    const eras = TIMELINE.eras.map((era, i) => `
      <a class="era-card reveal" href="#/timeline" style="--d:${i * 70}ms">
        <div class="era-card-top"><span class="era-card-num">0${i + 1}</span><span class="era-card-range">${esc(era.range)}</span></div>
        <h3>${esc(era.name)}</h3>
        <p>${esc(era.summary)}</p>
        <div class="era-card-foot"><span>${era.events.length} 个转折点</span><span class="era-card-arrow">${ICON.arrow}</span></div>
      </a>`).join('');
    const qtBars = Array.from({ length: 24 }, (_, i) => `<i style="--h:${20 + ((i * 37) % 70)}%;--d:${i * 0.07}s"></i>`).join('');
    const allSubsFlat = FAMS.flatMap((f) => f.subgenres.map((s) => ({ f, s })));
    const hottest = allSubsFlat.slice().sort((a, b) => b.s.energy - a.s.energy)[0];
    const calmest = allSubsFlat.slice().sort((a, b) => a.s.energy - b.s.energy)[0];

    return `
      <div class="page page-home">
        <section class="hero" id="top">
          <div class="hero-bg" aria-hidden="true">
            <div class="hero-glow g1"></div><div class="hero-glow g2"></div><div class="hero-glow g3"></div>
            <div class="hero-gridlines"></div>
            <span class="hero-coord c1">N 32°18′ · W 90°11′</span>
            <span class="hero-coord c2">33⅓ RPM · STEREO · 2026</span>
          </div>
          <div class="container hero-grid">
            <div class="hero-copy">
              <p class="hero-kicker hero-anim a1"><span class="pulse-dot"></span> AN AUDIBLE ATLAS <span class="k-dot">·</span> 可聆听的音乐风格百科 <span class="k-edition">VOL. 01</span></p>
              <h1 class="hero-title hero-anim a2">
                <span class="hero-title-cn">声域</span>
                <span class="hero-title-en"><span class="solid">MUSI</span><span class="outline">VERSE</span><span class="dot">.</span></span>
              </h1>
              <p class="hero-lede hero-anim a3">从密西西比河畔的一把破吉他，到东京深夜的一盘磁带——<strong>${META.familyCount} 个音乐世界、${META.subgenreCount} 种曲风、${META.extraCount} 条延伸支流、${META.trackCount} 首真实 30 秒试听</strong>。戴上耳机，开始一场穿越百年的声音漫游。</p>
              <div class="hero-cta hero-anim a4">
                <button class="btn btn-lime btn-lg" type="button" data-action="scroll-to" data-target="#worlds">开始漫游 ${ICON.arrow}</button>
                <button class="btn btn-ghost-light btn-lg" type="button" data-action="random-world">${ICON.shuffle}<span>随机降落</span></button>
                <button class="hero-text-btn" type="button" data-action="play-random">或者，随便听一首 <span>→</span></button>
              </div>
              <dl class="hero-stats hero-anim a5">
                <div><dt>${META.familyCount}</dt><dd>大声域</dd></div>
                <div><dt>${META.subgenreCount}</dt><dd>种子风格</dd></div>
                <div><dt>${META.extraCount}</dt><dd>条延伸支流</dd></div>
                <div><dt>${META.trackCount}</dt><dd>首范例试听</dd></div>
              </dl>
            </div>
            <div class="hero-orbit hero-anim a3">
              <div class="orbit-readout" id="orbit-readout"><span class="or-k">HOVER A WORLD</span><span class="or-v">悬停任意星球，预览它的气质</span></div>
              <div class="orbit-stage" id="orbit-stage">
                <svg class="orbit-lines" id="orbit-lines" aria-hidden="true"></svg>
                <div class="orbit-ring r1" aria-hidden="true"></div>
                <div class="orbit-ring r2" aria-hidden="true"></div>
                <div class="orbit-ring r3" aria-hidden="true"></div>
                <div class="orbit-core" aria-hidden="true">
                  <div class="orbit-vinyl">
                    <span class="ov-groove"></span><span class="ov-groove g2"></span><span class="ov-groove g3"></span>
                    <span class="ov-label"><b>MUSIVERSE</b><em>${META.familyCount} WORLDS</em><i>33⅓ RPM</i></span>
                  </div>
                </div>
                ${orbitNodes}
              </div>
              <p class="orbit-caption"><span>${META.familyCount} 颗星球 = ${META.familyCount} 个声域</span><span>点击任意一颗降落</span></p>
            </div>
          </div>
          <div class="hero-ticker" aria-hidden="true"><div class="ticker-track">${tickerItems}${tickerItems}</div></div>
        </section>

        <section class="daily-spin" aria-label="今日漫游">
          <div class="container">
            <div class="daily-inner reveal" style="--daily:${dailyWorld.theme.primary};--daily-ink:${dailyWorld.theme.chipInk}">
              <button class="daily-cover" type="button" data-action="play" data-play-key="${esc(dailyTrack.key)}" aria-label="试听今日推荐：${esc(dailyTrack.title)}">
                <img src="${esc(dailyTrack.cover)}" alt="" width="88" height="88" loading="lazy">
                <span class="daily-cover-play">${ICON.play}</span>
              </button>
              <div class="daily-copy">
                <p class="daily-kicker"><span class="daily-dot" aria-hidden="true"></span>TODAY'S SPIN · 今日漫游 <em>${esc(day.label)}</em></p>
                <h2>${esc(dailySub.name)} <span>${esc(dailySub.en)}</span></h2>
                <p>${esc(dailyWorld.name)} · ${esc(dailySub.tagline)}</p>
              </div>
              <div class="daily-meta">
                <span class="daily-track">♪ ${esc(dailyTrack.title)} — ${esc(dailyTrack.artist)}</span>
                <div class="daily-actions">
                  <button class="btn btn-lime btn-sm" type="button" data-action="play" data-play-key="${esc(dailyTrack.key)}">${ICON.play}<span>试听今日推荐</span></button>
                  <a class="daily-link" href="#/genre/${dailyWorld.id}" data-world-link="${dailyWorld.id}">降落 ${esc(dailyWorld.name)} ${ICON.arrow}</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="manifesto">
          <div class="container">
            <div class="manifesto-grid">
              <div class="manifesto-label reveal"><span>MANIFESTO</span><span>为什么做这张星图</span></div>
              <div class="manifesto-copy">
                <p class="manifesto-lead reveal">音乐风格不是一只只<em>抽屉</em>，<br>而是一条不断改道的<em>河</em>。</p>
                <div class="manifesto-cols">
                  <p class="reveal" style="--d:80ms">我们习惯用标签认识音乐：蓝调、爵士、摇滚、嘻哈……但真正的历史从不按标签发生。布鲁斯借来教堂的呼应与西非的节奏，在芝加哥插上电，成了摇滚；牙买加移民把雷鬼的低音带到伦敦，在录音室里拆成 Dubstep 的骨架。</p>
                  <p class="reveal" style="--d:140ms">MUSIVERSE 把 ${META.familyCount} 个曲风大类做成 ${META.familyCount} 个视觉与声音各自独立的世界，再把每个世界拆成 4–16 条分支、24–128 种子风格与若干延伸支流。每一种子风格都配有一首真实可听的 30 秒范例曲目——你不需要先读完历史，才能听懂它。</p>
                </div>
                <div class="principles">
                  <div class="principle reveal" style="--d:60ms"><span class="pr-num">01</span><h3>一个世界，一套视觉语言</h3><p>从木刻酒馆到酸性赛博网格，${META.familyCount} 个声域拒绝同一张脸。</p></div>
                  <div class="principle reveal" style="--d:140ms"><span class="pr-num">02</span><h3>每一种曲风，都有一首范例</h3><p>${META.subgenreCount} 首真实 30 秒试听，抓住一种声音的骨架。</p></div>
                  <div class="principle reveal" style="--d:220ms"><span class="pr-num">03</span><h3>历史不是背景，是线索</h3><p>${META.eventCount} 个转折点、${META.termCount} 个术语，串起技术、城市与青年文化。</p></div>
                </div>
              </div>
            </div>
          </div>
          <div class="manifesto-marquee" aria-hidden="true"><div>LISTEN · FEEL · REPEAT · QUESTION · LISTEN · FEEL · REPEAT · QUESTION · </div></div>
        </section>

        <section class="section worlds-section" id="worlds">
          <div class="container">
            <header class="section-head reveal">
              <div class="sh-top"><span class="sh-index">01</span><span class="eyebrow">ALL WORLDS · ${cnNum(META.familyCount)}声域</span></div>
              <div class="sh-row">
                <h2>${cnNum(META.familyCount)}个世界，<br><em>${cnNum(META.familyCount)}种看音乐的方式</em></h2>
                <p>每一个大类都有自己的艺术风格、历史叙事与 4–16 条分支。别急着按顺序读——挑一张最顺眼的封面，先降落到那个世界。</p>
              </div>
            </header>
            <div class="explore-strip reveal" style="--ex-pct:${visitPct}%">
              <div class="ex-info">
                <span class="ex-kicker">YOUR JOURNEY · 探索进度</span>
                <p><strong>${visitedCount} / ${FAMS.length}</strong> 个声域已点亮<span>${visitedCount === 0 ? '从任意一张封面开始，点亮你的星图。' : visitedCount >= FAMS.length ? '二十个世界全部走完，了不起。' : `还有 ${FAMS.length - visitedCount} 个声域等待降落。`}</span></p>
              </div>
              <div class="ex-meter" role="progressbar" aria-valuemin="0" aria-valuemax="${FAMS.length}" aria-valuenow="${visitedCount}" aria-label="已探索声域进度"><i></i></div>
              <div class="ex-actions">
                <button class="btn btn-ghost btn-sm" type="button" data-action="continue-explore">${nextUnvisited ? (visitedCount === 0 ? '开始探索' : '继续探索') : '再逛一次'} ${ICON.arrow}</button>
                ${visitedCount > 0 ? '<button class="ex-reset" type="button" data-action="reset-progress">重置进度</button>' : ''}
              </div>
            </div>
            <div class="worlds-grid">${cards}</div>
          </div>
        </section>

        <section class="section compass-teaser" id="compass">
          <div class="container compass-grid">
            <div class="compass-copy reveal">
              <p class="eyebrow">THE COMPASS · 曲风罗盘</p>
              <h2>把 ${META.subgenreCount} 种声音，<br><em>放上同一张地图</em></h2>
              <p>横轴是诞生的年代，纵轴是身体的能量。古典乐在左侧低语，金属与硬核在右上角轰鸣，而电子、嘻哈与流行，把整张图的中下部变成了巨大的舞池。</p>
              <ul class="compass-points">
                <li><span>横轴</span>诞生年代：从 1600 年的巴洛克到 2010 年代的 Hyperpop</li>
                <li><span>纵轴</span>能量值：从${esc(calmest.s.name)}的 ${calmest.s.energy} 到${esc(hottest.s.name)}的 ${hottest.s.energy}</li>
                <li><span>颜色</span>${cnNum(META.familyCount)}声域：每个点都能点开试听与故事</li>
              </ul>
              <a class="btn btn-lime" href="#/atlas">打开完整曲风罗盘 ${ICON.arrow}</a>
            </div>
            <div class="scatter-preview reveal" style="--d:120ms" aria-hidden="true">
              ${buildScatterPreview()}
              <div class="scatter-legend">${FAMS.map((f) => `<span><i style="background:${POINT_COLORS[f.id]}"></i>${esc(f.name)}</span>`).join('')}</div>
            </div>
          </div>
        </section>

        <section class="timeline-preview" id="timeline-preview">
          <div class="container">
            <header class="section-head reveal">
              <div class="sh-top"><span class="sh-index">02</span><span class="eyebrow">A SHORT HISTORY OF SOUND · 历史长廊</span></div>
              <div class="sh-row">
                <h2>一百五十年，<br><em>声音如何变成今天的样子</em></h2>
                <p>从留声机第一次抓住人类的声音，到算法决定你明早听什么——六个时代，${META.eventCount} 个转折点，${TIMELINE.tech.length} 次技术改写。</p>
              </div>
            </header>
            <div class="eras-grid">${eras}</div>
            <div class="timeline-preview-cta reveal"><a class="btn btn-dark" href="#/timeline">走进完整历史时间线 ${ICON.arrow}</a><span>1877 → 今天 · 可按时段与声域筛选</span></div>
          </div>
        </section>

        <section class="coverwall" id="covers">
          <div class="container cw-head reveal">
            <div>
              <p class="eyebrow">THE COVER WALL · 封面墙</p>
              <h2>${META.trackCount} 张封面，<em>一部可以听的流行史</em></h2>
            </div>
            <p>从全站 ${META.trackCount} 张封面中精选 128 张轮播；点击任意一张，直接播放它的 30 秒试听——让耳朵带着眼睛一起逛。</p>
          </div>
          <div class="cw-rows">${coverRows()}</div>
        </section>

        <section class="quiz-teaser" id="quiz-preview">
          <div class="container quiz-teaser-grid">
            <div class="qt-copy reveal">
              <p class="eyebrow dark">SOUND BLIND TEST · 听歌识曲</p>
              <h2>闭上眼，<br>你听得出这是<span>哪个世界</span>吗？</h2>
              <p>10 段 30 秒试听，从 ${META.subgenreCount} 种子风格里随机抽题，两种难度。从“这是哪大类”到“这是哪种子风格”，看看你的耳朵站在哪一边。</p>
              <a class="btn btn-dark btn-lg" href="#/quiz">开始声音盲测 ${ICON.arrow}</a>
            </div>
            <div class="qt-visual reveal" style="--d:120ms" aria-hidden="true">
              <div class="qt-disc"><span>?</span></div>
              <div class="qt-bars">${qtBars}</div>
              <div class="qt-sticker s1">30 SEC</div>
              <div class="qt-sticker s2">NO PEEKING!</div>
              <div class="qt-sticker s3">10 ROUNDS</div>
            </div>
          </div>
        </section>

        ${renderFooter()}
      </div>`;
  }

  function layoutOrbit() {
    const stage = document.getElementById('orbit-stage');
    if (!stage) return;
    const w = stage.clientWidth;
    if (!w) return;
    const cx = w / 2;
    const cy = w / 2;
    const nodes = $$('.orbit-node', stage);
    const n = nodes.length;
    const lines = document.getElementById('orbit-lines');
    let lineHtml = '';
    const outerCount = n > 12 ? 12 : n;
    const innerCount = n - outerCount;
    const outerR = w * (innerCount > 0 ? 0.425 : 0.405);
    const innerR = w * 0.252;
    nodes.forEach((node, i) => {
      let x, y;
      if (i < outerCount) {
        const angle = (-90 + i * (360 / outerCount)) * (Math.PI / 180);
        x = cx + Math.cos(angle) * outerR;
        y = cy + Math.sin(angle) * outerR;
        node.classList.remove('is-inner');
      } else {
        const k = i - outerCount;
        const step = 360 / innerCount;
        const startA = innerCount === 6 ? -75 : innerCount === 8 ? -82.5 : innerCount === 10 ? -87 : -90 + 15;
        const angle = (startA + k * step) * (Math.PI / 180);
        x = cx + Math.cos(angle) * innerR;
        y = cy + Math.sin(angle) * innerR;
        node.classList.add('is-inner');
      }
      node.style.left = `${x}px`;
      node.style.top = `${y}px`;
      lineHtml += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(243,239,228,.13)" stroke-width="1" stroke-dasharray="2 6"/>`;
      lineHtml += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.5" fill="${FAMS[i].theme.primary}" opacity=".8"/>`;
    });
    if (lines) {
      lines.setAttribute('viewBox', `0 0 ${w} ${w}`);
      lines.innerHTML = lineHtml;
    }
  }

  function afterHome() {
    const stage = document.getElementById('orbit-stage');
    if (!stage) return;
    layoutOrbit();
    const readout = document.getElementById('orbit-readout');
    const defaultReadout = readout ? readout.innerHTML : '';
    const setReadout = (fid) => {
      if (!readout) return;
      const f = FAM[fid];
      if (!f) {
        readout.innerHTML = defaultReadout;
        return;
      }
      readout.innerHTML = `<span class="or-k" style="color:${f.theme.primary}">${f.index} · ${esc(f.en)} · ${esc(f.theme.artCn)}</span><span class="or-v">${esc(f.epithet)}</span>`;
    };
    $$('.orbit-node', stage).forEach((node) => {
      const fid = node.getAttribute('data-orbit-node');
      node.addEventListener('mouseenter', () => setReadout(fid));
      node.addEventListener('focus', () => setReadout(fid));
      node.addEventListener('mouseleave', () => setReadout(null));
      node.addEventListener('blur', () => setReadout(null));
    });
    let raf = null;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(layoutOrbit);
    };
    window.addEventListener('resize', onResize);
    state.cleanup = () => window.removeEventListener('resize', onResize);
  }

  /* ------------------------------------------------------------------------
     WORLD PAGE
     ------------------------------------------------------------------------ */
  function renderWorld(family, route) {
    const f = family;
    const idx = FAMS.findIndex((x) => x.id === f.id);
    const next = FAMS[(idx + 1) % FAMS.length];
    const t = f.theme;
    const dnaBars = DNA_LABELS.map(([key, cn, en]) => {
      const val = clamp(Number(f.dna[key]) || 0, 0, 100);
      return `<div class="dna-row"><div class="dna-label"><span>${cn}</span><em>${en}</em></div><div class="dna-track"><i style="width:${val}%"></i></div><span class="dna-val">${val}</span></div>`;
    }).join('');
    const history = f.history.map((h, i) => `
      <li class="hist-item reveal" style="--d:${i * 60}ms">
        <span class="hist-year">${esc(h.year)}</span>
        <div class="hist-body"><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div>
      </li>`).join('');
    const ticker = f.keywords.map((k) => `<span>${esc(k)}</span><i>✦</i>`).join('') + f.instruments.map((k) => `<span>${esc(k)}</span><i>✦</i>`).join('');
    const guide = f.listenGuide.map((g, i) => `<div class="lg-item reveal" style="--d:${i * 90}ms"><span class="lg-num">0${i + 1}</span><h4>${esc(g.title)}</h4><p>${esc(g.text)}</p></div>`).join('');
    const sgCards = f.subgenres.map((sg, i) => {
      const tr = sg.track || {};
      const hay = [sg.name, sg.en, sg.branch, sg.branchEn, sg.era, sg.origin, sg.tagline, sg.description, ...(sg.traits || []), ...(sg.artists || []), tr.title, tr.artist, tr.album].filter(Boolean).join(' ').toLowerCase();
      const hasAudio = !!tr.audio;
      return `
        <article class="sg-card" data-sub="${sg.id}" data-branch="${esc(sg.branch || '')}" data-hay="${esc(hay)}">
          <button class="sg-card-hit" type="button" data-action="open-sub" data-family="${f.id}" data-sub="${sg.id}" aria-label="展开 ${esc(sg.name)} ${esc(sg.en)} 的详情"></button>
          <div class="sg-cover">
            ${tr.cover ? `<img src="${esc(tr.cover)}" alt="${esc(tr.title || sg.name)} 封面" loading="lazy" width="320" height="320">` : `<span class="sg-cover-fallback">${esc((sg.en || '?').slice(0, 2).toUpperCase())}</span>`}
            <span class="sg-energy" title="能量值">ENERGY ${sg.energy}</span>
            ${hasAudio ? `<button class="sg-play" type="button" data-action="play" data-play-key="${esc(tr.key)}" aria-label="试听 ${esc(sg.name)} 范例曲目：${esc(tr.title)}">${ICON.play}</button>` : ''}
          </div>
          <div class="sg-body">
            <header class="sg-top"><span class="sg-num">${String(i + 1).padStart(2, '0')}</span><span class="sg-branch-tag">${esc(sg.branch || '')}</span><span class="sg-era">${esc(sg.era)}</span></header>
            <h3 class="sg-name">${esc(sg.name)}</h3>
            <p class="sg-en">${esc(sg.en)}</p>
            <p class="sg-tagline">${esc(sg.tagline)}</p>
            <div class="sg-track">
              <span class="sg-track-label">${hasAudio ? '范例曲目 · 30s' : '范例曲目'}</span>
              <strong>${esc(tr.title || '待补充')}</strong>
              <span class="sg-track-by">${esc(tr.artist || '')}${tr.year ? ` · ${tr.year}` : ''}</span>
            </div>
            <footer class="sg-foot"><span class="sg-artists">${(sg.artists || []).map(esc).join(' / ')}</span><span class="sg-more">详情 ${ICON.arrow}</span></footer>
          </div>
        </article>`;
    }).join('');
    const branches = f.branches || [];
    const branchChips = `<button class="filter-chip is-active" type="button" data-action="sg-branch" data-branch="all"><span>全部</span><b>${f.subgenres.length}</b></button>` +
      branches.map((b) => `<button class="filter-chip" type="button" data-action="sg-branch" data-branch="${esc(b.name)}"><span>${esc(b.name)}</span><b>${b.count}</b></button>`).join('');
    const extras = f.extras.map((ex, i) => `
      <article class="extra-card reveal" style="--d:${i * 70}ms">
        <span class="extra-num">EXTRA ${String(i + 1).padStart(2, '0')}</span>
        <h3>${esc(ex.name)}</h3>
        <p class="extra-en">${esc(ex.en)}</p>
        <p class="extra-desc">${esc(ex.desc)}</p>
        <div class="extra-track"><span>按图索骥</span>${esc(ex.track)}</div>
      </article>`).join('');

    return `
      <div class="world-page" data-world="${f.id}">
        <nav class="world-rail" aria-label="本页目录">
          <button class="world-rail-link is-active" type="button" data-action="scroll-to" data-target="#overview" data-rail="#overview"><i></i><span>档案</span></button>
          <button class="world-rail-link" type="button" data-action="scroll-to" data-target="#history" data-rail="#history"><i></i><span>历史</span></button>
          <button class="world-rail-link" type="button" data-action="scroll-to" data-target="#subgenres" data-rail="#subgenres"><i></i><span>图鉴</span></button>
          <button class="world-rail-link" type="button" data-action="scroll-to" data-target="#extras" data-rail="#extras"><i></i><span>支流</span></button>
        </nav>
        <section class="world-hero">
          <div class="world-hero-art" aria-hidden="true">${ART[f.id] || ''}</div>
          <div class="world-hero-shade" aria-hidden="true"></div>
          <div class="container world-hero-inner">
            <nav class="crumbs" aria-label="面包屑"><a class="crumb-back" href="#/">← 返回星图</a><span>/</span><span>声域 ${f.index}</span><span>/</span><span>${esc(f.en)}</span></nav>
            <p class="wh-kicker"><span>${f.index}</span> ${esc(t.artCn)} · ${esc(t.art)} · ${esc(f.era)}</p>
            <div class="wh-titles">
              <span class="wh-en">${styledEn(f)}</span>
              <h1 class="wh-cn">${esc(f.name)}</h1>
            </div>
            <p class="wh-epithet">${esc(f.epithet)}</p>
            <p class="wh-tagline">${esc(f.tagline)}</p>
            <div class="wh-meta">
              <span><em>发源</em>${esc(f.origin)}</span>
              <span><em>年代</em>${esc(f.era)}</span>
              <span><em>图鉴</em>${f.subgenres.length} 种子风格 · ${f.extras.length} 条支流</span>
            </div>
            <div class="wh-actions">
              <button class="btn btn-solid btn-lg" type="button" data-action="play" data-play-key="${esc(f.featured.key)}">${ICON.play}<span>播放代表曲 · ${esc(f.featured.label || f.featured.title)}</span></button>
              <button class="btn btn-ghost btn-lg" type="button" data-action="scroll-to" data-target="#subgenres">探索 ${f.subgenres.length} 种子风格 ↓</button>
            </div>
          </div>
        </section>

        <div class="world-ticker" aria-hidden="true"><div class="world-ticker-track">${ticker}${ticker}</div></div>

        <section class="world-section world-overview" id="overview">
          <div class="container">
            <div class="wo-grid">
              <div class="wo-narrative">
                <p class="eyebrow reveal">THE SOUND · 声域档案</p>
                <p class="wo-intro reveal">${esc(f.intro)}</p>
                <blockquote class="wo-manifesto reveal">“${esc(f.manifesto)}”</blockquote>
                <div class="wo-history" id="history">
                  <header class="wo-subhead reveal"><span class="sh-index">A</span><h2>来龙去脉 <em>ORIGINS &amp; TURNING POINTS</em></h2></header>
                  <ol class="history-list">${history}</ol>
                </div>
              </div>
              <aside class="wo-aside">
                <div class="dna-card reveal">
                  <p class="eyebrow">SONIC DNA · 声音基因</p>
                  <div class="dna-bpm"><span>BPM</span><strong>${esc(f.dna.bpm)}</strong></div>
                  <div class="dna-bars">${dnaBars}</div>
                </div>
                <div class="instruments-card reveal" style="--d:80ms">
                  <p class="eyebrow">INSTRUMENTS &amp; KEYWORDS · 声音零件</p>
                  <div class="tag-list">${f.instruments.map((x) => `<span class="tag-inst">${esc(x)}</span>`).join('')}</div>
                  <div class="tag-list tag-list-kw">${f.keywords.map((x) => `<span class="tag-kw"># ${esc(x)}</span>`).join('')}</div>
                </div>
                <div class="didyouknow-card reveal" style="--d:140ms">
                  <span class="dyk-label">DID YOU KNOW?</span>
                  <p>${esc(f.didYouKnow)}</p>
                </div>
                <div class="listen-guide reveal" style="--d:200ms">
                  <p class="eyebrow">HOW TO LISTEN · 聆听指南</p>
                  ${guide}
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section class="world-section world-subgenres" id="subgenres">
          <div class="container">
            <header class="section-head reveal">
              <div class="sh-top"><span class="sh-index">B</span><span class="eyebrow">THE MAP · 子风格图鉴</span></div>
              <div class="sh-row">
                <h2>${f.subgenres.length} 扇门，<br><em>通往 ${esc(f.name)} 的深处</em></h2>
                <p>${branches.length} 条分支、${f.subgenres.length} 种子风格。按分支筛选，或直接搜索；点击任意卡片展开它的历史位置、听点与延伸曲目，点击播放键直接试听 30 秒。每一种子风格，都有一首属于它的歌。</p>
              </div>
            </header>
            <div class="sg-toolbar reveal">
              <div class="filter-chips sg-branches" id="sg-branches" role="group" aria-label="按分支筛选">${branchChips}</div>
              <div class="sg-tools">
                <label class="sg-search">${ICON.search}<input id="sg-search-input" type="search" placeholder="搜索 ${esc(f.name)} 子风格、艺人或曲目…" autocomplete="off" spellcheck="false" aria-label="在 ${esc(f.name)} 中搜索子风格"></label>
                <button class="sg-random" type="button" data-action="random-sub" aria-label="随机抽一种子风格并试听" title="随机抽一种并试听">${ICON.shuffle}<span>随机一种</span></button>
              </div>
            </div>
            <div class="sg-result-row reveal">
              <p class="sg-result-count" id="sg-count">显示全部 ${f.subgenres.length} 种子风格 · ${branches.length} 条分支</p>
              <span class="sg-result-count">${f.subgenres.length > 24 ? '默认展示前 24 种，可继续加载' : `共 ${f.subgenres.length} 种，已全部展示`}</span>
            </div>
            <div class="sg-grid" id="sg-grid">${sgCards}<div class="sg-empty" id="sg-empty" hidden>没有找到匹配的子风格。试试其他关键词，或切换到“全部”分支。</div></div>
            <div class="sg-load-wrap" id="sg-load-wrap">
              <button class="btn btn-ghost" type="button" data-action="sg-more" id="sg-more-btn">加载更多</button>
              <p class="sg-load-note" id="sg-load-note"></p>
            </div>
          </div>
        </section>

        <section class="world-section world-extras" id="extras">
          <div class="container">
            <header class="section-head reveal">
              <div class="sh-top"><span class="sh-index">C</span><span class="eyebrow">BEYOND THE MAP · 边界地带</span></div>
              <div class="sh-row">
                <h2>${f.extras.length} 条支流，<br><em>通往更远的边界</em></h2>
                <p>它们没有被放进上面的 ${f.subgenres.length} 种子风格，却同样是 ${esc(f.name)} 版图里不可忽略的风景。每条支流都附上一首按图索骥的曲目。</p>
              </div>
            </header>
            <div class="extras-grid">${extras}</div>
          </div>
        </section>

        <section class="next-world" data-world="${next.id}">
          <div class="next-world-art" aria-hidden="true">${ART[next.id] || ''}</div>
          <div class="container next-world-inner">
            <p class="eyebrow">NEXT WORLD · 下一站</p>
            <a class="next-world-link" href="#/genre/${next.id}" data-world-link="${next.id}">
              <span class="nw-index">${next.index}</span>
              <span class="nw-en">${styledEn(next)}</span>
              <span class="nw-cn">${esc(next.name)}</span>
              <span class="nw-epithet">${esc(next.epithet)}</span>
              <span class="nw-enter">进入下一个声域 ${ICON.arrow}</span>
            </a>
            <a class="nw-home" href="#/">或者返回星图，重新选择世界</a>
          </div>
        </section>

        ${renderFooter()}
      </div>`;
  }

  function applyWorldFilter() {
    const f = FAM[state.world.familyId];
    const grid = document.getElementById('sg-grid');
    if (!f || !grid) return;
    const cards = $$('.sg-card', grid);
    const q = state.world.query.trim().toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    let matched = 0;
    cards.forEach((card) => {
      const branchOk = state.world.branch === 'all' || card.dataset.branch === state.world.branch;
      const hay = card.dataset.hay || '';
      const qOk = !tokens.length || tokens.every((t) => hay.includes(t));
      const ok = branchOk && qOk;
      card.classList.toggle('is-hidden', !ok);
      if (ok) {
        card.classList.toggle('is-limit-hidden', matched >= state.world.limit);
        matched++;
      } else {
        card.classList.add('is-limit-hidden');
      }
    });
    const countEl = document.getElementById('sg-count');
    const shown = Math.min(matched, state.world.limit);
    const filterActive = state.world.branch !== 'all' || !!q;
    if (countEl) {
      countEl.textContent = !filterActive && matched === cards.length
        ? `显示全部 ${cards.length} 种子风格 · ${(f.branches || []).length} 条分支`
        : `显示 ${shown} / ${matched} 种子风格${filterActive ? '（已筛选）' : ''}`;
    }
    const chipWrap = document.getElementById('sg-branches');
    if (chipWrap) $$('.filter-chip', chipWrap).forEach((c) => c.classList.toggle('is-active', c.getAttribute('data-branch') === state.world.branch));
    const empty = document.getElementById('sg-empty');
    if (empty) empty.hidden = matched > 0;
    const wrap = document.getElementById('sg-load-wrap');
    const btn = document.getElementById('sg-more-btn');
    const note = document.getElementById('sg-load-note');
    const remaining = Math.max(0, matched - state.world.limit);
    if (wrap) wrap.hidden = remaining <= 0;
    if (btn) btn.textContent = `加载更多（还有 ${remaining} 种）`;
    if (note) note.textContent = remaining > 0 ? `已显示 ${shown} / ${matched} 种` : '';
  }

  function afterWorld(family, route) {
    if (!family) return;
    state.world = { familyId: family.id, branch: 'all', query: '', limit: 24 };
    const input = document.getElementById('sg-search-input');
    if (input) {
      input.addEventListener('input', () => {
        state.world.query = input.value;
        state.world.limit = 24;
        applyWorldFilter();
      });
    }
    applyWorldFilter();
    const railLinks = $$('.world-rail-link', view);
    let railCleanup = null;
    if (railLinks.length) {
      const targets = railLinks.map((link) => ({ link, target: $(link.getAttribute('data-rail'), view) })).filter((x) => x.target);
      const onRailScroll = () => {
        const marker = window.scrollY + Math.min(window.innerHeight * 0.42, 420);
        let active = targets[0];
        targets.forEach((x) => {
          const top = x.target.getBoundingClientRect().top + window.scrollY;
          if (top <= marker) active = x;
        });
        railLinks.forEach((l) => l.classList.toggle('is-active', !!active && l === active.link));
      };
      window.addEventListener('scroll', onRailScroll, { passive: true });
      onRailScroll();
      railCleanup = () => window.removeEventListener('scroll', onRailScroll);
    }
    state.cleanup = railCleanup;
    if (route.query && route.query.sub) {
      const sg = family.subgenres.find((s) => s.id === route.query.sub);
      if (sg) {
        setTimeout(() => openSubgenre(family.id, sg.id, { fromRoute: true }), 60);
      }
    }
    if (route.query && route.query.extra !== undefined) {
      const i = parseInt(route.query.extra, 10);
      const cards = $$('.extra-card', view);
      const target = cards[i];
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
          target.classList.add('is-highlight');
          setTimeout(() => target.classList.remove('is-highlight'), 2600);
        }, 180);
      }
    }
  }

  /* ------------------------------------------------------------------------
     SUBGENRE MODAL
     ------------------------------------------------------------------------ */
  function modalArt(fid) {
    const raw = ART[fid] || '';
    return raw
      .replace(/id="([^"]+)"/g, 'id="sm-$1"')
      .replace(/url\(#([^)]+)\)/g, 'url(#sm-$1)')
      .replace(/href="#([^"]+)"/g, 'href="#sm-$1"');
  }

  function openSubgenre(familyId, subId, opts = {}) {
    const f = FAM[familyId];
    if (!f) return;
    const sub = f.subgenres.find((s) => s.id === subId);
    if (!sub) return;
    const idx = f.subgenres.findIndex((s) => s.id === subId);
    const t = sub.track;
    const root = document.getElementById('modal-root');
    if (!state.modalOpen) state.lastFocus = document.activeElement;

    const hasAudio = !!t.audio;
    const also = sub.also.map((a, i) => `
      <li><span class="also-num">0${i + 1}</span><div><b>${esc(a.title)}</b><em>${esc(a.artist)} · ${a.year}</em></div></li>`).join('');

    root.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal"></div>
      <article class="sub-modal" data-world="${f.id}" role="dialog" aria-modal="true" aria-labelledby="sm-title" tabindex="-1">
        <div class="sm-art" aria-hidden="true">${modalArt(f.id)}</div>
        <header class="sm-bar">
          <span class="sm-crumb"><b>${f.index}</b> ${esc(f.name)} <i>/</i> 子风格 ${pad2(idx + 1)} / ${pad2(f.subgenres.length)}</span>
          <button class="sm-close" type="button" data-action="close-modal" aria-label="关闭详情"><span>关闭</span> ✕</button>
        </header>
        <div class="sm-grid">
          <aside class="sm-visual">
            <div class="sm-cover">
              ${t.cover ? `<img src="${esc(t.cover)}" alt="${esc(t.title)} 专辑封面" width="600" height="600">` : `<span class="sg-cover-fallback">${esc((sub.en || '?').slice(0, 2).toUpperCase())}</span>`}
              ${hasAudio ? `<button class="sm-cover-play" type="button" data-action="play" data-play-key="${esc(t.key)}" aria-label="播放 ${esc(t.title)} 30 秒试听">${ICON.play}<span class="sm-play-label">播放 30 秒试听</span></button>` : ''}
            </div>
            <div class="sm-track">
              <p class="eyebrow">EXAMPLE TRACK · 范例曲目</p>
              <h3>${esc(t.title)}</h3>
              <p class="sm-track-artist">${esc(t.artist)}${t.performer ? ` <span>· ${esc(t.performer)}</span>` : ''}</p>
              <p class="sm-track-album">${esc(t.album || '')}${t.album ? ' · ' : ''}${t.year}</p>
              <p class="sm-note">“${esc(t.note)}”</p>
              ${t.trackViewUrl ? `<a class="sm-apple" href="${esc(t.trackViewUrl)}" target="_blank" rel="noopener">在 Apple Music 查看完整版 ${ICON.external}</a>` : ''}
            </div>
          </aside>
          <div class="sm-content">
            <p class="eyebrow">SUBGENRE ${pad2(idx + 1)} / ${pad2(f.subgenres.length)}${sub.branch ? ` · ${esc(sub.branch)}` : ''} · ${esc(sub.era)}</p>
            <h2 id="sm-title">${esc(sub.name)}</h2>
            <p class="sm-en">${esc(sub.en)}</p>
            <p class="sm-tagline">${esc(sub.tagline)}</p>
            <div class="sm-meta">
              ${sub.branch ? `<span><em>分支</em>${esc(sub.branch)}</span>` : ''}
              <span><em>年代</em>${esc(sub.era)}</span>
              <span><em>发源</em>${esc(sub.origin)}</span>
              <span><em>速度</em>${esc(sub.bpm)} BPM</span>
              <span><em>能量</em>${sub.energy} / 100</span>
            </div>
            <p class="sm-desc">${esc(sub.description)}</p>
            <div class="sm-traits">${sub.traits.map((x) => `<span>${esc(x)}</span>`).join('')}</div>
            <div class="sm-cols">
              <div>
                <h4>代表音乐人 <em>KEY ARTISTS</em></h4>
                <ul class="sm-artists">${sub.artists.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
              </div>
              <div>
                <h4>为什么值得听 <em>WHY IT MATTERS</em></h4>
                <p>${esc(sub.why)}</p>
              </div>
            </div>
            <div class="sm-also">
              <h4>延伸聆听 <em>FURTHER LISTENING</em></h4>
              <ol>${also}</ol>
            </div>
            <div class="sm-actions">
              ${hasAudio ? `<button class="btn btn-solid" type="button" data-action="play" data-play-key="${esc(t.key)}">${ICON.play}<span>播放范例曲目</span></button>` : `<span class="sm-no-audio">该曲目暂无 30 秒试听，可先按图索骥聆听延伸曲目。</span>`}
              <button class="btn btn-ghost" type="button" data-action="modal-goto-family" data-family="${f.id}">进入 ${esc(f.name)} 声域 ${ICON.arrow}</button>
            </div>
          </div>
        </div>
      </article>`;

    root.hidden = false;
    state.modalOpen = true;
    state.modal = { familyId: f.id, subId: sub.id, trackKey: t.key };
    document.body.classList.add('modal-open');
    syncOverlayState();
    requestAnimationFrame(() => {
      root.classList.add('is-open');
      const modal = $('.sub-modal', root);
      if (modal) modal.focus({ preventScroll: true });
    });
    Player.sync && Player.sync();
    syncModalPlayLabel();
  }

  function syncModalPlayLabel() {
    const label = $('.sm-play-label');
    if (!label || !state.modal) return;
    const cur = Player.current;
    label.textContent = cur && cur.key === state.modal.trackKey && Player.playing ? '暂停试听' : '播放 30 秒试听';
  }

  function closeModal(silent = false) {
    if (!state.modalOpen) return;
    const root = document.getElementById('modal-root');
    state.modalOpen = false;
    root.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    syncOverlayState();
    const hadModal = !!state.modal;
    state.modal = null;
    setTimeout(() => {
      if (!state.modalOpen) {
        root.hidden = true;
        root.innerHTML = '';
      }
    }, 240);
    if (!silent && hadModal) {
      // clean ?sub= from URL when the modal was opened via deep link
      const route = parseHash();
      if (route.name === 'world' && route.query.sub) {
        try {
          history.replaceState(null, '', `#/genre/${route.id}`);
        } catch (_) {}
      }
      if (state.lastFocus && document.contains(state.lastFocus)) {
        try {
          state.lastFocus.focus({ preventScroll: true });
        } catch (_) {}
      }
    }
  }

  /* ------------------------------------------------------------------------
     ATLAS
     ------------------------------------------------------------------------ */
  function buildAtlasSVG() {
    const W = SCATTER.w, H = SCATTER.h;
    const x = (year) => SCATTER.x0 + ((clamp(year, SCATTER.yearMin, SCATTER.yearMax) - SCATTER.yearMin) / (SCATTER.yearMax - SCATTER.yearMin)) * (SCATTER.x1 - SCATTER.x0);
    const y = (e) => SCATTER.y1 - (clamp(e, 0, 100) / 100) * (SCATTER.y1 - SCATTER.y0);
    const xTicks = [1600, 1700, 1800, 1850, 1900, 1920, 1940, 1960, 1980, 2000, 2020];
    const yTicks = [0, 25, 50, 75, 100];
    let s = `<svg class="atlas-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${META.subgenreCount} 种子风格的年代—能量散点图">`;
    // zones
    s += `<rect x="${SCATTER.x0}" y="${y(100)}" width="${SCATTER.x1 - SCATTER.x0}" height="${y(50) - y(100)}" fill="rgba(216,255,63,.025)"/>`;
    yTicks.forEach((t) => {
      s += `<line x1="${SCATTER.x0}" y1="${y(t)}" x2="${SCATTER.x1}" y2="${y(t)}" stroke="rgba(243,239,228,.12)" stroke-dasharray="3 8"/>`;
      s += `<text x="${SCATTER.x0 - 14}" y="${y(t) + 4}" text-anchor="end" class="atlas-tick">${t}</text>`;
    });
    xTicks.forEach((t) => {
      s += `<line x1="${x(t)}" y1="${SCATTER.y0}" x2="${x(t)}" y2="${SCATTER.y1}" stroke="rgba(243,239,228,.08)"/>`;
      s += `<text x="${x(t)}" y="${SCATTER.y1 + 28}" text-anchor="middle" class="atlas-tick">${t}</text>`;
    });
    s += `<text x="${SCATTER.x0}" y="${SCATTER.y1 + 56}" class="atlas-axis-title">← 诞生年代 · YEAR OF ORIGIN →</text>`;
    s += `<text x="${SCATTER.x0 - 14}" y="${SCATTER.y0 - 14}" text-anchor="start" class="atlas-axis-title">↑ 能量 ENERGY · 0 — 100</text>`;
    s += `<text x="${SCATTER.x1}" y="${y(100) + 22}" text-anchor="end" class="atlas-zone-label">HIGH ENERGY</text>`;
    s += `<text x="${SCATTER.x1}" y="${y(50) + 22}" text-anchor="end" class="atlas-zone-label">MID</text>`;
    s += `<text x="${SCATTER.x1}" y="${y(0) - 12}" text-anchor="end" class="atlas-zone-label">LOW / AMBIENT</text>`;

    let i = 0;
    FAMS.forEach((f) => {
      f.subgenres.forEach((sg) => {
        const p = scatterPos(sg.birthYear, sg.energy, i, true);
        const color = POINT_COLORS[f.id];
        s += `<g class="atlas-pt" data-action="atlas-open" data-family="${f.id}" data-sub="${sg.id}" data-key="${sg.track.key}" data-color="${color}" tabindex="0" role="button" aria-label="${esc(f.name)} · ${esc(sg.name)}，${sg.birthYear} 年代，能量 ${sg.energy}，点击查看详情">
          <circle class="pt-ring" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="10" fill="none" stroke="${color}" stroke-width="1.5"/>
          <circle class="pt-main" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5.2" fill="${color}" stroke="#07080c" stroke-width="1.5"/>
        </g>`;
        i++;
      });
    });
    s += '</svg>';
    return s;
  }

  function renderAtlas() {
    const total = FAMS.reduce((n, f) => n + f.subgenres.length, 0);
    const filters = `<button class="filter-chip is-active" type="button" data-action="atlas-filter" data-family="all"><span>全部</span><b>${total}</b></button>` + FAMS.map((f) => `<button class="filter-chip" type="button" data-action="atlas-filter" data-family="${f.id}" style="--chip-color:${POINT_COLORS[f.id]}"><i></i><span>${esc(f.name)}</span><b>${f.subgenres.length}</b></button>`).join('');
    const allSubs = FAMS.flatMap((f) => f.subgenres.map((s) => ({ f, s })));
    const hottest = allSubs.slice().sort((a, b) => b.s.energy - a.s.energy)[0];
    const calmest = allSubs.slice().sort((a, b) => a.s.energy - b.s.energy)[0];
    const oldest = allSubs.slice().sort((a, b) => a.s.birthYear - b.s.birthYear)[0];
    const newest = allSubs.slice().sort((a, b) => b.s.birthYear - a.s.birthYear)[0];
    const avg = Math.round(allSubs.reduce((n, x) => n + x.s.energy, 0) / allSubs.length);

    return `
      <div class="page page-atlas">
        <header class="page-hero atlas-hero">
          <div class="page-hero-bg" aria-hidden="true"><div class="ph-glow a"></div><div class="ph-glow b"></div><div class="ph-grid"></div></div>
          <div class="container">
            <p class="eyebrow reveal">02 / 曲风罗盘 · THE COMPASS</p>
            <h1 class="reveal">把 ${META.subgenreCount} 种声音，<br><em>放上同一张地图</em></h1>
            <div class="page-hero-row">
              <p class="page-lede reveal" style="--d:80ms">横轴是它们诞生的年代，纵轴是身体的能量。每一个点都是一种子风格，颜色是它所属的声域。悬停查看坐标，点击即可试听并展开完整故事。</p>
              <button class="btn btn-lime btn-lg reveal" style="--d:140ms" type="button" data-action="atlas-random">${ICON.shuffle}<span>随机抽一种曲风</span></button>
            </div>
          </div>
        </header>

        <section class="atlas-section">
          <div class="container">
            <div class="atlas-toolbar reveal">
              <div class="filter-chips" id="atlas-filters" role="group" aria-label="按声域筛选">${filters}</div>
              <p class="atlas-hint">提示：圆点较密，可用上方声域筛选；悬停查看，点击展开。</p>
            </div>
            <div class="atlas-scroll">
              <div class="atlas-canvas" id="atlas-canvas">
                <div id="atlas-chart"></div>
                <div class="atlas-tooltip" id="atlas-tooltip" hidden></div>
              </div>
            </div>
            <div class="atlas-insights">
              <article class="insight-card reveal"><span class="ic-label">ENERGY PEAK · 能量之巅</span><h3>${esc(hottest.s.name)}</h3><p>${esc(hottest.f.name)} · 能量 ${hottest.s.energy} / 100。${esc(hottest.s.tagline)}</p></article>
              <article class="insight-card reveal" style="--d:70ms"><span class="ic-label">THE QUIETEST ROOM · 最安静的角落</span><h3>${esc(calmest.s.name)}</h3><p>${esc(calmest.f.name)} · 能量 ${calmest.s.energy} / 100。${esc(calmest.s.tagline)}</p></article>
              <article class="insight-card reveal" style="--d:140ms"><span class="ic-label">TIME TRAVEL · 时间的两端</span><h3>${esc(oldest.s.name)} → ${esc(newest.s.name)}</h3><p>从 ${oldest.s.birthYear} 年的${esc(oldest.f.name)}，到 ${newest.s.birthYear} 年代的${esc(newest.f.name)}；全部 ${total} 种曲风的平均能量是 ${avg}。</p></article>
            </div>
            <p class="atlas-footnote reveal">坐标说明：横轴取每种曲风起始年代；纵轴为编辑团队依据速度、响度、失真与节奏密度给出的相对能量值（0—100），用于横向比较，不是声学测量数据。为避免重叠，圆点位置加入了极小的视觉偏移。</p>
          </div>
        </section>
        ${renderFooter()}
      </div>`;
  }

  function afterAtlas() {
    const chart = document.getElementById('atlas-chart');
    if (!chart) return;
    chart.innerHTML = buildAtlasSVG();
    const canvas = document.getElementById('atlas-canvas');
    const tip = document.getElementById('atlas-tooltip');
    if (!canvas || !tip) return;

    const hideTip = () => {
      tip.hidden = true;
      tip.classList.remove('is-on');
      state.atlas.activeKey = null;
    };
    const showTip = (pt) => {
      const fid = pt.getAttribute('data-family');
      const sid = pt.getAttribute('data-sub');
      const f = FAM[fid];
      const sg = f && f.subgenres.find((x) => x.id === sid);
      if (!sg) return;
      state.atlas.activeKey = pt.getAttribute('data-key');
      tip.innerHTML = `
        <span class="att-family" style="color:${POINT_COLORS[fid]}"><i style="background:${POINT_COLORS[fid]}"></i>${esc(f.name)} · ${esc(f.en)}</span>
        <strong class="att-name">${esc(sg.name)}</strong>
        <span class="att-en">${esc(sg.en)}</span>
        <span class="att-meta">${esc(sg.era)} · ${esc(sg.bpm)} BPM · 能量 ${sg.energy}</span>
        <span class="att-track">♪ ${esc(sg.track.title)} — ${esc(sg.track.artist)}</span>
        <span class="att-cta">点击展开详情并试听 ${ICON.arrow}</span>`;
      tip.hidden = false;
      const cr = canvas.getBoundingClientRect();
      const pr = pt.getBoundingClientRect();
      const tw = tip.offsetWidth || 250;
      const th = tip.offsetHeight || 160;
      let left = pr.left - cr.left + pr.width / 2 - tw / 2;
      let top = pr.top - cr.top - th - 14;
      if (left < 8) left = 8;
      if (left + tw > cr.width - 8) left = cr.width - tw - 8;
      if (top < 8) top = pr.top - cr.top + pr.height + 14;
      tip.style.left = `${left}px`;
      tip.style.top = `${top}px`;
      requestAnimationFrame(() => tip.classList.add('is-on'));
    };

    chart.addEventListener('mouseover', (e) => {
      const pt = e.target.closest && e.target.closest('.atlas-pt');
      if (pt) showTip(pt);
    });
    chart.addEventListener('mouseout', (e) => {
      const pt = e.target.closest && e.target.closest('.atlas-pt');
      if (pt && !pt.contains(e.relatedTarget)) hideTip();
    });
    chart.addEventListener('focusin', (e) => {
      const pt = e.target.closest && e.target.closest('.atlas-pt');
      if (pt) showTip(pt);
    });
    chart.addEventListener('focusout', (e) => {
      if (e.target.closest && e.target.closest('.atlas-pt')) hideTip();
    });
    chart.addEventListener('keydown', (e) => {
      const pt = e.target.closest && e.target.closest('.atlas-pt');
      if (pt && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        openSubgenre(pt.getAttribute('data-family'), pt.getAttribute('data-sub'));
        const key = pt.getAttribute('data-key');
        if (key) Player.playKey(key);
      }
    });
  }

  function applyAtlasFilter() {
    const filter = state.atlas.filter;
    $$('.filter-chip', document.getElementById('atlas-filters')).forEach((c) => c.classList.toggle('is-active', c.getAttribute('data-family') === filter));
    $$('.atlas-pt', document.getElementById('atlas-chart')).forEach((pt) => {
      const on = filter === 'all' || pt.getAttribute('data-family') === filter;
      pt.classList.toggle('is-dim', !on);
      pt.style.pointerEvents = on ? '' : 'none';
    });
  }

  /* ------------------------------------------------------------------------
     TIMELINE
     ------------------------------------------------------------------------ */
  function renderTimeline() {
    const filters = `<button class="filter-chip is-active" type="button" data-action="tl-filter" data-family="all"><span>全部</span></button>` + FAMS.map((f) => `<button class="filter-chip" type="button" data-action="tl-filter" data-family="${f.id}" style="--chip-color:${f.theme.primary}"><i></i><span>${esc(f.name)}</span></button>`).join('');
    const erasHtml = TIMELINE.eras.map((era, ei) => {
      const events = era.events.map((ev, i) => {
        const first = FAM[ev.families[0]] || FAMS[0];
        const tags = ev.families.map((fid) => {
          const ff = FAM[fid];
          if (!ff) return '';
          return `<a class="tl-tag" href="#/genre/${ff.id}" data-world-link="${ff.id}" style="--tag:${ff.theme.primary};--tag-ink:${ff.theme.chipInk}"><i></i>${esc(ff.name)}</a>`;
        }).join('');
        const feat = first.featured;
        const listen = feat ? `<div class="tl-listen-row"><button class="tl-listen" type="button" data-action="play" data-play-key="${esc(feat.key)}" style="--listen:${first.theme.primary};--listen-ink:${first.theme.chipInk}"><span class="tl-listen-ico">${ICON.play}</span><span class="tl-listen-text"><em>试听 · ${esc(first.name)}代表作</em><b>${esc(feat.label || feat.title)}</b></span></button></div>` : '';
        return `
          <article class="tl-event reveal" data-families="${ev.families.join(' ')}" style="--d:${(i % 3) * 60}ms;--dot:${first.theme.primary}">
            <div class="tl-year">${esc(ev.yearLabel || ev.year)}</div>
            <div class="tl-dot" aria-hidden="true"></div>
            <div class="tl-card">
              <h3>${esc(ev.title)}</h3>
              <p>${esc(ev.text)}</p>
              <div class="tl-tags">${tags}</div>
              ${listen}
            </div>
          </article>`;
      }).join('');
      return `
        <section class="tl-era" data-era="${era.id}" id="era-${era.id}">
          <header class="tl-era-head reveal">
            <span class="tl-era-num">0${ei + 1}</span>
            <p class="eyebrow">${esc(era.range)}</p>
            <h2>${esc(era.name)}</h2>
            <p class="tl-era-summary">${esc(era.summary)}</p>
            <span class="tl-era-count">${era.events.length} 个转折点</span>
          </header>
          <div class="tl-events">${events}</div>
        </section>`;
    }).join('');
    const tech = TIMELINE.tech.map((t, i) => `
      <article class="tech-card reveal" style="--d:${(i % 4) * 60}ms">
        <div class="tech-top"><span class="tech-index">0${i + 1}</span><span class="tech-year">${esc(t.year)}</span></div>
        <h3 class="tech-name">${esc(t.name)}</h3>
        <p>${esc(t.text)}</p>
      </article>`).join('');

    return `
      <div class="page page-timeline">
        <header class="page-hero timeline-hero">
          <div class="page-hero-bg" aria-hidden="true"><div class="ph-glow a"></div><div class="ph-glow b"></div><div class="ph-staff"></div></div>
          <div class="container">
            <p class="eyebrow reveal">03 / 历史时间线 · A SHORT HISTORY OF SOUND</p>
            <h1 class="reveal">一百五十年，<br><em>声音如何变成今天的样子</em></h1>
            <div class="page-hero-row">
              <p class="page-lede reveal" style="--d:80ms">从 1877 年留声机第一次抓住人类的声音，到算法决定你明早听什么。六个时代、${META.eventCount} 个转折点、${TIMELINE.tech.length} 次技术改写——历史不是背景板，而是每一种曲风之所以成为它的原因。</p>
              <div class="tl-hero-stats reveal" style="--d:140ms"><div><b>${META.eraCount}</b><span>个时代</span></div><div><b>${META.eventCount}</b><span>个转折点</span></div><div><b>${TIMELINE.tech.length}</b><span>次技术改写</span></div></div>
            </div>
          </div>
        </header>

        <div class="tl-filterbar">
          <div class="container tl-filter-inner">
            <div class="filter-chips tl-chips" id="tl-chips" role="group" aria-label="按声域筛选历史事件">${filters}</div>
            <span class="tl-count" id="tl-count">显示全部 ${META.eventCount} 个转折点</span>
          </div>
        </div>

        <section class="timeline-section">
          <div class="container">
            <nav class="tl-eranav reveal" aria-label="按时代跳转">
              <span class="tl-eranav-k">JUMP TO · 跳转时代</span>
              ${TIMELINE.eras.map((era, i) => `<button class="tl-era-chip" type="button" data-action="scroll-to" data-target="#era-${era.id}"><b>0${i + 1}</b><span>${esc(era.name)}</span><em>${esc(era.range)}</em></button>`).join('')}
            </nav>
            <div class="tl-eras" id="tl-eras">${erasHtml}</div>
            <div class="tl-empty" id="tl-empty" hidden>这个声域在所选时代里还没有登记转折点——试试“全部”，或者去它的声域主页看看。</div>
          </div>
        </section>

        <section class="tl-tech-section">
          <div class="container">
            <header class="section-head reveal">
              <div class="sh-top"><span class="sh-index">T</span><span class="eyebrow">TOOLS THAT CHANGED THE SOUND · 技术简史</span></div>
              <div class="sh-row">
                <h2>每一次技术革命，<br><em>都长出一种新的耳朵</em></h2>
                <p>留声机让声音脱离了现场，多轨录音让乐队可以和自己合奏，合成器让噪音变成乐器，采样器让整座唱片库变成素材，流媒体让“曲风”变成算法标签。</p>
              </div>
            </header>
            <div class="tech-grid">${tech}</div>
          </div>
        </section>

        <section class="page-cta">
          <div class="container page-cta-inner reveal">
            <div><p class="eyebrow">KEEP EXPLORING · 继续探索</p><h2>读完历史，再去听听它们。</h2></div>
            <div class="page-cta-actions"><a class="btn btn-lime btn-lg" href="#/atlas">打开曲风罗盘 ${ICON.arrow}</a><a class="btn btn-ghost-light btn-lg" href="#/quiz">测试你的耳朵</a></div>
          </div>
        </section>
        ${renderFooter()}
      </div>`;
  }

  function applyTimelineFilter() {
    const filter = state.timeline.filter;
    $$('.filter-chip', document.getElementById('tl-chips')).forEach((c) => c.classList.toggle('is-active', c.getAttribute('data-family') === filter));
    let shown = 0;
    $$('.tl-era', view).forEach((era) => {
      let visible = 0;
      $$('.tl-event', era).forEach((ev) => {
        const fams = (ev.getAttribute('data-families') || '').split(' ');
        const on = filter === 'all' || fams.includes(filter);
        ev.classList.toggle('is-hidden', !on);
        if (on) visible++;
      });
      era.classList.toggle('is-hidden', visible === 0);
      const countEl = $('.tl-era-count', era);
      if (countEl) countEl.textContent = filter === 'all' ? `${visible} 个转折点` : `${visible} 个相关转折点`;
      shown += visible;
    });
    const total = META.eventCount;
    const count = document.getElementById('tl-count');
    if (count) count.textContent = filter === 'all' ? `显示全部 ${total} 个转折点` : `筛选：${FAM[filter] ? FAM[filter].name : filter} · ${shown} / ${total} 个转折点`;
    const empty = document.getElementById('tl-empty');
    if (empty) empty.hidden = shown > 0;
  }

  /* ------------------------------------------------------------------------
     QUIZ
     ------------------------------------------------------------------------ */
  function quizRank(score, total) {
    const pct = total ? score / total : 0;
    if (pct === 1) return { title: '金耳朵 · 曲库行走者', text: '满分！你不仅听得出曲风，还听得出它们之间的血缘。' };
    if (pct >= 0.8) return { title: '资深挖碟人', text: '非常稳。大多数声音都逃不过你的耳朵。' };
    if (pct >= 0.6) return { title: '有品位的乐迷', text: '不错！再逛几圈曲风罗盘，你会更强。' };
    if (pct >= 0.4) return { title: '好奇心旺盛的听众', text: '已经抓住了一些线索。多听、多比较，耳朵会越来越灵。' };
    return { title: '刚刚入坑的朋友', text: '没关系，这张星图就是为你准备的。从喜欢的封面开始听吧。' };
  }

  function initQuiz() {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.addEventListener('ended', () => {
      const wave = $('.quiz-wave', view);
      if (wave) wave.classList.add('is-paused');
    });
    state.quiz = {
      phase: 'idle', mode: 'family', total: 10, round: 0, score: 0, streak: 0, bestStreak: 0,
      questions: [], current: null, answered: false, selected: null, history: [], audio,
      stage: null,
    };
    state.cleanup = () => {
      const q = state.quiz;
      if (!q) return;
      try {
        q.audio.pause();
        q.audio.removeAttribute('src');
        q.audio.load();
      } catch (_) {}
      state.quiz = null;
    };
  }

  function renderQuizIdle() {
    const q = state.quiz;
    const best = readQuizBest();
    const bestF = best.family;
    const bestS = best.subgenre;
    return `
      <div class="quiz-idle">
        <div class="quiz-intro-grid">
          <div class="quiz-intro">
            <h1>闭上眼，<br><em>只用耳朵猜。</em></h1>
            <p class="quiz-lede">每道题会播放一段 30 秒的真实试听。在看不到歌名、看不到封面的情况下，判断它属于哪个声域——或者，它到底是哪种子风格。</p>
            <div class="quiz-modes" role="group" aria-label="选择难度">
              <button class="quiz-mode ${q.mode === 'family' ? 'is-active' : ''}" type="button" data-action="quiz-mode" data-mode="family">
                <span class="qm-top"><span class="qm-tag">入门 · 推荐</span>${bestF ? `<span class="qm-best">最佳 ${bestF.score}/${bestF.total}</span>` : ''}</span>
                <b>猜大类</b><em>从 ${META.familyCount} 个声域里选出正确答案。先听鼓点、音色与气质。</em>
              </button>
              <button class="quiz-mode ${q.mode === 'subgenre' ? 'is-active' : ''}" type="button" data-action="quiz-mode" data-mode="subgenre">
                <span class="qm-top"><span class="qm-tag">硬核</span>${bestS ? `<span class="qm-best">最佳 ${bestS.score}/${bestS.total}</span>` : ''}</span>
                <b>猜子风格</b><em>四种子风格只差一个名字。给已经逛完星图的你。</em>
              </button>
            </div>
            <div class="quiz-start-row">
              <button class="btn btn-lime btn-lg" type="button" data-action="quiz-start">开始 10 题挑战 ${ICON.arrow}</button>
              <span class="quiz-note">10 题 · 30 秒试听 · 即时解析 · 无需登录</span>
            </div>
          </div>
          <div class="quiz-visual" aria-hidden="true">
            <div class="qv-rings"></div>
            <div class="qv-disc"><div class="qv-label"><span>?</span><b>WHICH WORLD?</b><em>30 SEC PREVIEW</em></div></div>
            <div class="qv-wave">${Array.from({ length: 22 }, (_, i) => `<i style="--h:${18 + ((i * 41) % 76)}%;--d:${i * 0.08}s"></i>`).join('')}</div>
            <span class="qv-tag t1">A · 布鲁斯？</span>
            <span class="qv-tag t2">B · 电子？</span>
            <span class="qv-tag t3">C · 爵士？</span>
            <span class="qv-tag t4">D · 嘻哈？</span>
          </div>
        </div>
      </div>`;
  }

  function renderQuizPlay() {
    const q = state.quiz;
    const cur = q.current;
    const isCorrect = q.selected === cur.correctId;
    const optHtml = cur.options.map((o, i) => {
      let cls = '';
      let mark = '';
      if (q.answered) {
        if (o.id === cur.correctId) {
          cls = 'is-correct';
          mark = '✓';
        } else if (o.id === q.selected) {
          cls = 'is-wrong';
          mark = '✕';
        } else {
          cls = 'is-dim';
        }
      }
      return `<button class="quiz-opt ${cls}" type="button" data-action="quiz-answer" data-index="${i}" ${q.answered ? 'disabled' : ''}>
        <span class="qo-key">${'ABCD'[i]}</span>
        <span class="qo-text"><b>${esc(o.label)}</b><em>${esc(o.sub)}</em></span>
        <span class="qo-mark">${mark}</span>
      </button>`;
    }).join('');
    const dots = Array.from({ length: q.total }, (_, i) => {
      let cls = i < q.round ? 'is-done' : i === q.round ? 'is-now' : '';
      if (i < q.round) cls += q.history[i] && q.history[i].correct ? ' is-ok' : ' is-bad';
      return `<i class="${cls}"></i>`;
    }).join('');
    const waveBars = Array.from({ length: 26 }, (_, i) => `<i style="--h:${16 + ((i * 29) % 72)}%;--d:${(i * 0.06).toFixed(2)}s"></i>`).join('');
    const fb = q.answered ? `
      <div class="quiz-feedback ${isCorrect ? 'ok' : 'bad'}">
        <div class="qf-cover"><img src="${esc(cur.track.cover)}" alt="${esc(cur.track.title)} 封面"></div>
        <div class="qf-body">
          <p class="qf-label">${isCorrect ? '✓ 答对了' : `✕ 正确答案：${esc(cur.correctLabel)}`}</p>
          <h3>${esc(cur.track.title)}</h3>
          <p class="qf-meta">${esc(cur.track.artist)} · ${cur.track.year} · ${esc(cur.family.name)} / ${esc(cur.sub.name)}</p>
          <p class="qf-note">${esc(cur.track.note)}</p>
        </div>
        <div class="qf-actions">
          <button class="btn btn-solid" type="button" data-action="quiz-next">${q.round + 1 >= q.total ? '查看成绩' : '下一题'} ${ICON.arrow}</button>
        </div>
      </div>` : '';

    return `
      <div class="quiz-play">
        <div class="quiz-progress-row">
          <span>第 <b>${q.round + 1}</b> / ${q.total} 题</span>
          <div class="quiz-dots" aria-hidden="true">${dots}</div>
          <span class="quiz-streak${q.streak >= 2 ? ' is-hot' : ''}">连对 ${q.streak} · 得分 ${q.score}</span>
        </div>
        <div class="quiz-main">
          <div class="quiz-player ${q.answered ? 'is-revealed' : ''}">
            <div class="quiz-disc">
              <div class="quiz-cover">
                <img src="${esc(cur.track.cover)}" alt="神秘曲目封面" width="320" height="320">
                <span class="quiz-q">?</span>
              </div>
            </div>
            <div class="quiz-audio-info">
              <button class="quiz-replay" type="button" data-action="quiz-replay">${ICON.replay}<span>再听一次</span></button>
              <div class="quiz-wave ${q.answered ? 'is-paused' : ''}" aria-hidden="true">${waveBars}</div>
              <p>${q.answered ? '答案已揭晓，试听片段仍在播放' : '正在播放 30 秒试听片段…'}</p>
            </div>
          </div>
          <div class="quiz-question">
            <p class="eyebrow">${q.mode === 'family' ? 'WHICH WORLD? · 这属于哪个声域？' : 'WHICH SUBGENRE? · 这是哪种曲风？'}</p>
            <h2>${q.answered ? (isCorrect ? '答对了，耳朵很灵。' : '差一点，记住这个声音。') : '竖起耳朵，选出你的答案。'}</h2>
            <div class="quiz-options">${optHtml}</div>
            ${q.answered ? '' : '<p class="quiz-keyhint"><kbd>1</kbd>–<kbd>4</kbd> 快速作答 <i>·</i> <kbd>R</kbd> 再听一次</p>'}
            ${fb}
          </div>
        </div>
      </div>`;
  }

  function renderQuizResult() {
    const q = state.quiz;
    const rank = quizRank(q.score, q.total);
    const best = readQuizBest()[q.mode] || null;
    const review = q.history.map((h, i) => `
      <div class="qr-item ${h.correct ? 'ok' : 'bad'}">
        <button class="qr-cover" type="button" data-action="play" data-play-key="${esc(h.track.key)}" aria-label="播放 ${esc(h.track.title)}">${ICON.play}<img src="${esc(h.track.cover)}" alt="${esc(h.track.title)} 封面" loading="lazy"></button>
        <div class="qr-info"><span class="qr-num">Q${pad2(i + 1)}</span><b>${esc(h.track.title)}</b><em>${esc(h.track.artist)} · ${esc(h.family.name)} / ${esc(h.sub.name)}</em></div>
        <span class="qr-badge">${h.correct ? '✓ 答对' : `✕ 你选了 ${esc(h.yourLabel)}`}</span>
      </div>`).join('');
    return `
      <div class="quiz-result">
        <div class="qr-hero">
          <p class="eyebrow">RESULT · 本轮成绩 ${q.isNewBest ? `<span class="qr-newbest">${q.prevBest ? 'NEW BEST · 新纪录' : 'FIRST RUN · 首次成绩'}</span>` : ''}</p>
          <div class="qr-score"><strong>${q.score}</strong><span>/ ${q.total}</span></div>
          <h1>${esc(rank.title)}</h1>
          <p class="qr-text">${esc(rank.text)}</p>
          <div class="qr-stats">
            <div><b>${Math.round((q.score / q.total) * 100)}%</b><span>正确率</span></div>
            <div><b>${q.bestStreak}</b><span>最高连对</span></div>
            <div><b>${best ? `${best.score}/${best.total}` : '—'}</b><span>历史最佳</span></div>
            <div><b>${q.mode === 'family' ? '大类模式' : '子风格模式'}</b><span>本轮难度</span></div>
          </div>
          <div class="qr-actions">
            <button class="btn btn-lime btn-lg" type="button" data-action="quiz-again">${ICON.shuffle}<span>再来一局</span></button>
            <button class="btn btn-ghost-light btn-lg" type="button" data-action="quiz-idle">换个难度</button>
            <button class="btn btn-ghost-light btn-lg" type="button" data-action="quiz-share">复制成绩</button>
            <a class="btn btn-ghost-light btn-lg" href="#/atlas">去曲风罗盘补课 ${ICON.arrow}</a>
          </div>
        </div>
        <div class="qr-review-wrap">
          <h2>本轮曲目回顾 <em>TRACKS YOU HEARD</em></h2>
          <div class="qr-review">${review}</div>
        </div>
      </div>`;
  }

  function renderQuiz() {
    const q = state.quiz;
    if (!q) return;
    const stage = document.getElementById('quiz-stage');
    if (!stage) return;
    q.stage = stage;
    if (q.phase === 'idle') stage.innerHTML = renderQuizIdle();
    else if (q.phase === 'playing') stage.innerHTML = renderQuizPlay();
    else stage.innerHTML = renderQuizResult();
  }

  function buildQuizQuestions(mode) {
    const fams = shuffle(FAMS.filter((f) => f.subgenres.some((s) => s.track.audio || s.track.previewUrl))).slice(0, 10);
    return fams.map((f) => {
      const playable = f.subgenres.filter((s) => s.track.audio || s.track.previewUrl);
      const sub = randomItem(playable.length ? playable : f.subgenres);
      if (mode === 'family') {
        const distractors = shuffle(FAMS.filter((x) => x.id !== f.id)).slice(0, 3);
        const options = shuffle([f, ...distractors]).map((x) => ({ id: x.id, label: x.name, sub: x.en, familyId: x.id }));
        return { mode, family: f, sub, track: sub.track, options, correctId: f.id, correctLabel: `${f.name} · ${f.en}` };
      }
      const others = shuffle(f.subgenres.filter((s) => s.id !== sub.id)).slice(0, 3);
      const options = shuffle([sub, ...others]).map((s) => ({ id: s.id, label: s.name, sub: s.en, familyId: f.id }));
      return { mode, family: f, sub, track: sub.track, options, correctId: sub.id, correctLabel: `${sub.name} · ${sub.en}` };
    });
  }

  function loadQuizQuestion() {
    const q = state.quiz;
    if (!q) return;
    q.current = q.questions[q.round];
    q.answered = false;
    q.selected = null;
    try {
      q.audio.pause();
      q.audio.src = q.current.track.audio;
      q.audio.currentTime = 0;
      const p = q.audio.play();
      if (p && p.catch) p.catch(() => {});
    } catch (_) {}
    renderQuiz();
  }

  function quizStart() {
    const q = state.quiz;
    if (!q) return;
    Player.pause();
    q.questions = buildQuizQuestions(q.mode);
    q.round = 0;
    q.score = 0;
    q.streak = 0;
    q.bestStreak = 0;
    q.history = [];
    q.phase = 'playing';
    loadQuizQuestion();
    const stage = document.getElementById('quiz-stage');
    if (stage) stage.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  }

  function quizAnswer(index) {
    const q = state.quiz;
    if (!q || q.phase !== 'playing' || q.answered) return;
    const cur = q.current;
    const chosen = cur.options[index];
    if (!chosen) return;
    q.selected = chosen.id;
    q.answered = true;
    const correct = chosen.id === cur.correctId;
    if (correct) {
      q.score++;
      q.streak++;
      q.bestStreak = Math.max(q.bestStreak, q.streak);
    } else {
      q.streak = 0;
    }
    q.history.push({ track: cur.track, family: cur.family, sub: cur.sub, correct, yourLabel: chosen.label, correctLabel: cur.correctLabel });
    renderQuiz();
  }

  function quizNext() {
    const q = state.quiz;
    if (!q || !q.answered) return;
    if (q.round + 1 >= q.total) {
      const bests = readQuizBest();
      const prev = bests[q.mode] || null;
      const isNewBest = !prev || q.score > prev.score || (q.score === prev.score && q.bestStreak > (prev.bestStreak || 0));
      if (isNewBest) {
        bests[q.mode] = { score: q.score, total: q.total, bestStreak: q.bestStreak, date: new Date().toISOString().slice(0, 10) };
        writeQuizBest(bests);
      }
      q.isNewBest = isNewBest;
      q.prevBest = prev;
      q.phase = 'result';
      try {
        q.audio.pause();
      } catch (_) {}
      renderQuiz();
      const stage = document.getElementById('quiz-stage');
      if (stage) stage.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    q.round++;
    loadQuizQuestion();
  }

  function quizReplay() {
    const q = state.quiz;
    if (!q || !q.current) return;
    try {
      q.audio.currentTime = 0;
      const p = q.audio.play();
      if (p && p.catch) p.catch(() => {});
      const wave = $('.quiz-wave', view);
      if (wave) {
        wave.classList.remove('is-paused');
        wave.classList.add('is-pulse');
        setTimeout(() => wave.classList.remove('is-pulse'), 500);
      }
    } catch (_) {}
  }

  function renderQuizPage() {
    return `
      <div class="page page-quiz">
        <section class="quiz-stage-wrap">
          <div class="container">
            <div class="quiz-top">
              <p class="eyebrow">04 / 听歌识曲 · SOUND BLIND TEST</p>
              <div class="quiz-top-right"><span class="quiz-score">10 题 · 30 秒试听</span></div>
            </div>
            <div id="quiz-stage"></div>
          </div>
        </section>
        ${renderFooter()}
      </div>`;
  }

  function afterQuiz() {
    initQuiz();
    renderQuiz();
  }

  /* ------------------------------------------------------------------------
     ABOUT + GLOSSARY
     ------------------------------------------------------------------------ */
  const GLOSSARY_CATS = ['全部', '乐理', '节奏', '曲式', '制作', '技术', '文化'];

  function renderAbout(route) {
    const cats = GLOSSARY_CATS.map((c) => `<button class="filter-chip ${c === '全部' ? 'is-active' : ''}" type="button" data-action="glossary-cat" data-cat="${c}"><span>${c}</span><b>${c === '全部' ? GLOSSARY.length : GLOSSARY.filter((g) => g.category === c).length}</b></button>`).join('');
    const gloss = GLOSSARY.map((g) => `
      <article class="gloss-card reveal" data-cat="${esc(g.category)}" data-term="${esc(g.term)}">
        <div class="gloss-top"><span class="gloss-cat">${esc(g.category)}</span><span class="gloss-en">${esc(g.en)}</span></div>
        <h3 class="gloss-term">${esc(g.term)}</h3>
        <p class="gloss-text">${esc(g.text)}</p>
      </article>`).join('');
    const artList = FAMS.map((f) => `<a class="art-style-item" href="#/genre/${f.id}" data-world-link="${f.id}" style="--dot:${f.theme.primary};--dot-ink:${f.theme.chipInk}"><span class="as-num">${f.index}</span><span class="as-swatch" aria-hidden="true">${esc(f.theme.artCn)}</span><div><b>${esc(f.name)}</b><em>${esc(f.theme.art)}</em></div><span class="as-arrow">${ICON.arrow}</span></a>`).join('');

    return `
      <div class="page page-about">
        <header class="page-hero about-hero">
          <div class="page-hero-bg" aria-hidden="true"><div class="ph-glow a"></div><div class="ph-glow b"></div><div class="ph-grid"></div></div>
          <div class="container">
            <p class="eyebrow reveal">05 / 关于 · ABOUT MUSIVERSE</p>
            <h1 class="reveal">一张可以听的星图，<br><em>而不是一座落灰的博物馆。</em></h1>
            <div class="page-hero-row">
              <p class="page-lede reveal" style="--d:80ms">MUSIVERSE 声域是一个关于音乐风格、历史与聆听方式的互动百科。它想做的事很简单：把“曲风”从名词变成动词，把“历史”从年份变成可以听见的因果。</p>
            </div>
          </div>
        </header>

        <section class="about-section">
          <div class="container about-grid">
            <div class="about-main">
              <div class="about-block reveal">
                <p class="eyebrow">WHAT IS THIS · 这是什么</p>
                <h2>${cnNum(META.familyCount)}个世界，${META.subgenreCount} 种子风格，${META.trackCount} 首可以立刻听见的范例。</h2>
                <p>网站把流行音乐史拆成 ${META.familyCount} 个曲风大类：布鲁斯、爵士、灵魂与 R&amp;B、摇滚、嘻哈、电子、金属、民谣与乡村、拉丁与加勒比、古典、流行、东亚流行。每个大类拥有独立的艺术指导——字体、配色、纹理、装饰图形与版式都不同——因为爵士乐不该长成金属乐的样子，City Pop 也不该穿朋克小报的衣服。</p>
                <p>每个世界有 4–16 条分支、24–128 种子风格，以及 8–12 条延伸支流。每个子风格条目都包含：历史坐标、声音特征、代表音乐人、一段“为什么值得听”、一首可播放 30 秒的真实范例曲目、一段具体听点，以及两首延伸聆听曲目。</p>
              </div>
              <div class="about-block reveal">
                <p class="eyebrow">HOW TO USE · 怎么逛</p>
                <div class="about-steps">
                  <div><span>01</span><h3>在星图上挑一个世界</h3><p>首页的 ${META.familyCount} 颗星球对应 ${META.familyCount} 个声域。也可以点“随机降落”，把选择交给运气。</p></div>
                  <div><span>02</span><h3>先听，再读，或者反过来</h3><p>点击任意播放键就能听 30 秒。底部播放器会一直跟着你，可以切歌、拖动进度、调音量。</p></div>
                  <div><span>03</span><h3>用罗盘和时间线横向比较</h3><p>曲风罗盘把 ${META.subgenreCount} 种子风格按年代与能量放在同一张图上；历史时间线则告诉你技术、城市与青年文化如何彼此改写。</p></div>
                  <div><span>04</span><h3>最后，去听歌识曲检验耳朵</h3><p>10 道盲测题，两种难度。答错也没关系，每一题都会揭晓封面、曲目与听点。</p></div>
                </div>
              </div>
              <div class="about-block reveal">
                <p class="eyebrow">${META.familyCount} VISUAL LANGUAGES · ${cnNum(META.familyCount)}种视觉语言</p>
                <h2>每个声域，拒绝同一张脸。</h2>
                <p>视觉不是包装，而是理解的一部分。下面这 ${META.familyCount} 种艺术风格，全部由手写 CSS 与内联 SVG 实现，没有模板，也没有重复使用同一套配色。</p>
                <div class="art-styles-list">${artList}</div>
              </div>
              <div class="about-block reveal">
                <p class="eyebrow">METHOD &amp; DATA · 数据与方法</p>
                <h2>曲目是真的，试听是真的，坐标是编辑判断。</h2>
                <p>范例曲目、30 秒试听、专辑封面与 Apple Music 链接来自 Apple iTunes Search API 与 Apple Music 商店（美国、日本、英国、台湾、香港）。每首曲目都经过人工筛选，优先选择代表性录音或标志性专辑版本；部分曲目使用了不同地区的商店，以提供当地版权下的原版录音。</p>
                <p>曲风罗盘的横轴取子风格的起始年代，纵轴能量值（0—100）是编辑团队根据速度、响度、失真、节奏密度与聆听体感给出的相对值，用于横向比较，并非声学测量。历史时间线与词条由编辑撰写并交叉核对；如发现事实错误，欢迎指出。</p>
              </div>
              <div class="about-block reveal">
                <p class="eyebrow">COPYRIGHT &amp; DISCLAIMER · 版权与免责声明</p>
                <h2>关于音乐、封面与试听。</h2>
                <p>本站所有曲目的录音版权、词曲版权与专辑封面版权均归各自权利人所有。30 秒试听片段与封面仅用于曲风科普、评论与教育演示，本站不提供完整音乐下载，也不通过试听获取任何收益。请在 Apple Music 或你常用的流媒体平台支持正版音乐。</p>
                <p>本站为纯静态网站：没有账号、没有追踪脚本、没有广告。页面字体通过 Google Fonts 加载，若网络受限会自动回退到系统字体。</p>
              </div>
            </div>
            <aside class="about-aside">
              <div class="about-card reveal">
                <p class="eyebrow">AT A GLANCE · 速览</p>
                <dl class="about-stats">
                  <div><dt>${META.familyCount}</dt><dd>曲风大类</dd></div>
                  <div><dt>${META.subgenreCount}</dt><dd>完整子风格</dd></div>
                  <div><dt>${META.extraCount}</dt><dd>延伸分支</dd></div>
                  <div><dt>${META.trackCount}</dt><dd>范例试听</dd></div>
                  <div><dt>${META.eventCount}</dt><dd>历史转折点</dd></div>
                  <div><dt>${META.termCount}</dt><dd>声音词条</dd></div>
                </dl>
              </div>
              <div class="about-card reveal" style="--d:80ms">
                <p class="eyebrow">STACK · 技术说明</p>
                <ul class="about-list">
                  <li>零框架、零构建：原生 HTML / CSS / JavaScript</li>
                  <li>${META.familyCount} 套手写主题，内联 SVG 装饰，无图片素材模板</li>
                  <li>${META.trackCount} 段本地 30 秒试听 + ${META.trackCount} 张本地 600px 封面</li>
                  <li>支持键盘：⌘K / Ctrl+K 搜索，空格播放/暂停，Esc 关闭弹层</li>
                  <li>响应式布局，尊重 prefers-reduced-motion</li>
                </ul>
              </div>
              <div class="about-card about-card-accent reveal" style="--d:140ms">
                <p class="eyebrow">A NOTE · 写在最后</p>
                <p>分类是为了出发，不是为了抵达。当你发现某支乐队同时像三种曲风，恭喜你——你已经听见了那条不断改道的河。</p>
                <button class="btn btn-lime" type="button" data-action="random-world">${ICON.shuffle}<span>随机降落一个世界</span></button>
              </div>
            </aside>
          </div>
        </section>

        <section class="glossary-section" id="glossary">
          <div class="container">
            <header class="section-head reveal">
              <div class="sh-top"><span class="sh-index">G</span><span class="eyebrow">GLOSSARY · 声音词典</span></div>
              <div class="sh-row">
                <h2>${META.termCount} 个词，<br><em>听懂乐迷在说什么</em></h2>
                <p>从“蓝调音”到“侧链压缩”，从“反拍”到“算法推荐”。这些词不是考试范围，而是你和一张唱片之间更短的路径。</p>
              </div>
            </header>
            <div class="filter-chips glossary-chips reveal" id="glossary-chips" role="group" aria-label="按类别筛选词典">${cats}</div>
            <div class="glossary-grid" id="glossary-grid">${gloss}</div>
          </div>
        </section>
        ${renderFooter()}
      </div>`;
  }

  function applyGlossaryFilter() {
    const cat = state.about.cat;
    $$('.filter-chip', document.getElementById('glossary-chips')).forEach((c) => c.classList.toggle('is-active', c.getAttribute('data-cat') === cat));
    $$('.gloss-card', view).forEach((card) => {
      card.classList.toggle('is-hidden', cat !== '全部' && card.getAttribute('data-cat') !== cat);
    });
  }

  function afterAbout(route) {
    state.about.cat = '全部';
    state.about.term = null;
    applyGlossaryFilter();
    const term = route.query && route.query.term;
    if (term) {
      const card = $$('.gloss-card', view).find((c) => c.getAttribute('data-term') === term);
      if (card) {
        setTimeout(() => {
          card.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
          card.classList.add('is-highlight');
          setTimeout(() => card.classList.remove('is-highlight'), 2800);
        }, 220);
      }
    }
  }

  function renderNotFound() {
    return `
      <div class="page page-notfound">
        <div class="container notfound">
          <p class="eyebrow">404 · LOST IN THE SOUND</p>
          <h1>这段频率<br><em>不在星图上。</em></h1>
          <p>也许链接写错了，也许这个世界还没被发现。回到星图，重新选一颗星球吧。</p>
          <div class="notfound-actions"><a class="btn btn-lime btn-lg" href="#/">返回星图 ${ICON.arrow}</a><button class="btn btn-ghost-light btn-lg" type="button" data-action="random-world">${ICON.shuffle}<span>随机降落</span></button></div>
        </div>
        ${renderFooter()}
      </div>`;
  }

  /* ------------------------------------------------------------------------
     SEARCH
     ------------------------------------------------------------------------ */
  function buildSearchIndex() {
    const idx = [];
    FAMS.forEach((f) => {
      idx.push({
        type: '声域', typeClass: 'world', title: f.name, en: f.en, sub: `${f.en} · ${f.epithet}`, family: f.id, familyName: f.name, color: f.theme.primary, weight: 34,
        hay: [f.name, f.en, f.epithet, f.tagline, f.intro, f.era, f.origin, ...f.keywords, ...f.instruments, ...f.subgenres.map((s) => `${s.name} ${s.en}`)].join(' '),
      });
      f.subgenres.forEach((s) => {
        const tr = s.track || {};
        idx.push({
          type: '子风格', typeClass: 'sub', title: s.name, en: s.en, sub: `${s.en}${s.branch ? ` · ${s.branch}` : ''} · ${s.tagline}`, family: f.id, subId: s.id, familyName: f.name, color: f.theme.primary, weight: 24,
          hay: [s.name, s.en, s.branch || '', s.branchEn || '', s.era, s.origin, s.tagline, s.description, s.why, ...(s.traits || []), ...(s.artists || []), tr.title || '', tr.artist || '', tr.album || '', f.name, f.en].join(' '),
        });
        idx.push({
          type: '曲目', typeClass: 'track', title: tr.title || '', sub: `${tr.artist || ''} · ${tr.year || ''} · ${f.name} / ${s.name}`, family: f.id, subId: s.id, key: tr.key || '', familyName: f.name, color: f.theme.primary, weight: 8,
          hay: [tr.title || '', tr.artist || '', tr.performer || '', tr.album || '', tr.year || '', s.name, s.en, s.branch || '', f.name].join(' '),
        });
      });
      f.extras.forEach((ex, i) => {
        idx.push({
          type: '延伸分支', typeClass: 'extra', title: ex.name, en: ex.en, sub: `${ex.en} · ${f.name} 的边界地带`, family: f.id, extra: i, familyName: f.name, color: f.theme.primary, weight: 8,
          hay: [ex.name, ex.en, ex.desc, ex.track, f.name, f.en].join(' '),
        });
      });
    });
    GLOSSARY.forEach((g) => {
      idx.push({
        type: '词典', typeClass: 'term', title: g.term, en: g.en, sub: `${g.en} · ${g.category} · ${g.text.slice(0, 36)}…`, term: g.term, familyName: g.category, color: '#d8ff3f', weight: 14,
        hay: [g.term, g.en, g.category, g.text].join(' '),
      });
    });
    return idx;
  }

  function quickSearchItems() {
    const picks = [['eastasia', 'city-pop'], ['blues', 'delta-blues'], ['pop', 'hyperpop'], ['jazz', 'modal-jazz'], ['hiphop', 'trap'], ['eastasia', 'guofeng'], ['metal', 'black-metal'], ['electronic', 'house']];
    return picks.map(([fid, sid]) => {
      const f = FAM[fid];
      const s = f.subgenres.find((x) => x.id === sid);
      return {
        type: '子风格', typeClass: 'sub', title: s.name, sub: `${s.en} · ${s.tagline}`, family: fid, subId: sid, familyName: f.name, color: f.theme.primary, weight: 0, hay: '',
      };
    });
  }

  function searchAll(raw) {
    const query = String(raw || '').trim().toLowerCase();
    if (!query) return quickSearchItems();
    const tokens = query.split(/\s+/).filter(Boolean);
    const scored = [];
    state.search.index.forEach((item) => {
      const hay = item.hay.toLowerCase();
      for (const tok of tokens) {
        if (!hay.includes(tok)) return;
      }
      const title = item.title.toLowerCase();
      const en = (item.en || '').toLowerCase();
      let s = 10 + (item.weight || 0);
      if (title === query) s += 100;
      else if (title.startsWith(query)) s += 55;
      else if (title.includes(query)) s += 34;
      if (en) {
        if (en === query) s += 92;
        else if (en.startsWith(query)) s += 46;
        else if (en.includes(query)) s += 20;
      }
      if (item.sub && item.sub.toLowerCase().includes(query)) s += 8;
      scored.push({ item, score: s });
    });
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 18).map((x) => x.item);
  }

  function renderSearchResults() {
    const input = document.getElementById('search-input');
    const resultsEl = document.getElementById('search-results');
    const countEl = document.getElementById('search-count');
    if (!input || !resultsEl) return;
    const q = input.value;
    const results = searchAll(q);
    state.search.results = results;
    state.search.active = results.length ? 0 : -1;
    if (!results.length) {
      resultsEl.innerHTML = `<div class="search-empty"><b>没有找到“${esc(q)}”</b><span>换一个更短的关键词试试，比如“爵士”“Trap”“失真”或“City Pop”。</span></div>`;
      if (countEl) countEl.textContent = '';
      return;
    }
    resultsEl.innerHTML = (q.trim() ? '' : '<p class="sr-label">推荐探索 · START HERE</p>') + results.map((r, i) => `
      <button class="sr-item ${i === 0 ? 'is-active' : ''}" type="button" role="option" data-action="search-pick" data-index="${i}" aria-selected="${i === 0}">
        <span class="sr-type sr-type-${r.typeClass}">${r.type}</span>
        <span class="sr-main"><b>${esc(r.title)}</b><em>${esc(r.sub)}</em></span>
        <span class="sr-family" style="--dot:${r.color || '#d8ff3f'}"><i></i>${esc(r.familyName || '')}</span>
      </button>`).join('');
    if (countEl) countEl.textContent = q.trim() ? `找到 ${results.length} 条结果` : '推荐 8 个探索入口';
  }

  function setSearchActive(index) {
    const items = $$('.sr-item', document.getElementById('search-results'));
    if (!items.length) return;
    const i = ((index % items.length) + items.length) % items.length;
    state.search.active = i;
    items.forEach((el, j) => {
      el.classList.toggle('is-active', j === i);
      el.setAttribute('aria-selected', j === i ? 'true' : 'false');
    });
    items[i].scrollIntoView({ block: 'nearest' });
  }

  function openSearch() {
    const overlay = document.getElementById('search-overlay');
    if (!overlay) return;
    state.searchOpen = true;
    overlay.hidden = false;
    syncOverlayState();
    const input = document.getElementById('search-input');
    input.value = '';
    renderSearchResults();
    requestAnimationFrame(() => {
      overlay.classList.add('is-open');
      input.focus();
    });
  }

  function closeSearch(silent = false) {
    const overlay = document.getElementById('search-overlay');
    if (!overlay || !state.searchOpen) return;
    state.searchOpen = false;
    overlay.classList.remove('is-open');
    syncOverlayState();
    setTimeout(() => {
      if (!state.searchOpen) overlay.hidden = true;
    }, 200);
    if (!silent) {
      const trigger = document.getElementById('search-trigger');
      if (trigger) trigger.focus({ preventScroll: true });
    }
  }

  function pickSearchResult(index) {
    const r = state.search.results[index];
    if (!r) return;
    if (r.type === '声域') {
      closeSearch(true);
      navigateWithWipe(`#/genre/${r.family}`, r.family);
    } else if (r.type === '子风格') {
      closeSearch(true);
      if (state.route.name === 'world' && state.route.id === r.family) {
        openSubgenre(r.family, r.subId);
      } else {
        navigateWithWipe(`#/genre/${r.family}?sub=${encodeURIComponent(r.subId)}`, r.family);
      }
    } else if (r.type === '延伸分支') {
      closeSearch(true);
      navigateWithWipe(`#/genre/${r.family}?extra=${r.extra}`, r.family);
    } else if (r.type === '曲目') {
      closeSearch(true);
      Player.playKey(r.key);
      const tr = TRACK[r.key];
      if (tr) showToast(`正在播放：${tr.title} — ${tr.artist}`);
    } else if (r.type === '词典') {
      closeSearch(true);
      state.about.cat = '全部';
      state.about.term = r.term;
      const target = `#/about?term=${encodeURIComponent(r.term)}`;
      if (state.route.name === 'about') {
        applyGlossaryFilter();
        const card = $$('.gloss-card', view).find((c) => c.getAttribute('data-term') === r.term);
        if (card) {
          card.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
          card.classList.add('is-highlight');
          setTimeout(() => card.classList.remove('is-highlight'), 2800);
        }
      } else {
        location.hash = target;
      }
    }
  }

  function syncOverlayState() {
    document.body.classList.toggle('overlay-open', !!(state.searchOpen || state.modalOpen));
  }

  /* ------------------------------------------------------------------------
     ROUTER + WIPE TRANSITION
     ------------------------------------------------------------------------ */
  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '');
    const [pathPart, queryPart] = raw.split('?');
    const segs = pathPart.split('/').filter(Boolean);
    const query = {};
    if (queryPart) {
      new URLSearchParams(queryPart).forEach((v, k) => {
        query[k] = v;
      });
    }
    if (!segs.length) return { name: 'home', query };
    if (segs[0] === 'genre' && segs[1]) return { name: 'world', id: decodeURIComponent(segs[1]), query };
    if (['atlas', 'timeline', 'quiz', 'about'].includes(segs[0])) return { name: segs[0], query };
    return { name: 'notfound', query };
  }

  function finishWipe() {
    if (!state.wipeBusy) return;
    const wipe = document.getElementById('world-wipe');
    wipe.classList.remove('is-in');
    wipe.classList.add('is-out');
    setTimeout(() => {
      wipe.classList.remove('is-out');
      state.wipeBusy = false;
    }, 640);
  }

  function navigateWithWipe(hash, familyId) {
    const f = FAM[familyId];
    if (!f || prefersReduced) {
      if (location.hash === hash) handleRoute();
      else location.hash = hash;
      return;
    }
    if (state.wipeBusy) return;
    state.wipeBusy = true;
    const wipe = document.getElementById('world-wipe');
    wipe.style.background = f.theme.primary;
    wipe.style.color = f.theme.chipInk;
    $('.wipe-index', wipe).textContent = f.index;
    $('.wipe-name', wipe).textContent = f.name;
    $('.wipe-en', wipe).textContent = f.en;
    wipe.classList.remove('is-out');
    // force reflow so the slide-in always plays
    void wipe.offsetWidth;
    wipe.classList.add('is-in');
    setTimeout(() => {
      if (location.hash === hash) handleRoute();
      else location.hash = hash;
    }, 500);
  }

  function updateChrome(route, family) {
    document.body.dataset.world = family ? family.id : '';
    document.body.dataset.page = route.name;
    document.body.classList.remove('menu-open');
    const menuBtn = document.getElementById('menu-toggle');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    const header = document.getElementById('site-header');
    if (header) header.classList.toggle('is-world', !!family);
    const navKey = route.name === 'home' ? 'home' : ['atlas', 'timeline', 'quiz', 'about'].includes(route.name) ? route.name : '';
    $$('.main-nav a').forEach((a) => a.classList.toggle('is-active', a.getAttribute('data-nav') === navKey));
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', family ? family.theme.bg : '#07080c');
  }

  let revealObserver = null;
  function setupReveal() {
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
    const els = $$('.reveal', view);
    if (!els.length) return;
    if (prefersReduced) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          revealObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -5% 0px' });
    els.forEach((el) => revealObserver.observe(el));
  }

  function afterRender(route, family) {
    setupReveal();
    if (Player.sync) Player.sync();
    if (route.name === 'home') afterHome();
    else if (route.name === 'world') afterWorld(family, route);
    else if (route.name === 'atlas') afterAtlas();
    else if (route.name === 'quiz') afterQuiz();
    else if (route.name === 'about') afterAbout(route);
  }

  function handleRoute() {
    const route = parseHash();
    if (state.cleanup) {
      try {
        state.cleanup();
      } catch (_) {}
      state.cleanup = null;
    }
    closeSearch(true);
    closeModal(true);
    state.route = route;
    if (route.name === 'atlas') state.atlas.filter = 'all';
    if (route.name === 'timeline') state.timeline.filter = 'all';
    const family = route.name === 'world' ? FAM[route.id] : null;
    if (family) markVisited(family.id);
    updateChrome(route, family);
    window.scrollTo(0, 0);

    let html = '';
    let title = 'MUSIVERSE 声域 · 可聆听的音乐风格星图';
    if (route.name === 'home') {
      html = renderHome();
    } else if (route.name === 'world') {
      if (family) {
        html = renderWorld(family, route);
        title = `${family.name} ${family.en} · MUSIVERSE 声域`;
      } else {
        html = renderNotFound();
        title = '未找到声域 · MUSIVERSE';
      }
    } else if (route.name === 'atlas') {
      html = renderAtlas();
      title = '曲风罗盘 · MUSIVERSE 声域';
    } else if (route.name === 'timeline') {
      html = renderTimeline();
      title = '历史时间线 · MUSIVERSE 声域';
    } else if (route.name === 'quiz') {
      html = renderQuizPage();
      title = '听歌识曲 · MUSIVERSE 声域';
    } else if (route.name === 'about') {
      html = renderAbout(route);
      title = '关于与声音词典 · MUSIVERSE 声域';
    } else {
      html = renderNotFound();
      title = '未找到页面 · MUSIVERSE';
    }

    view.innerHTML = html;
    document.title = title;
    afterRender(route, family);
    finishWipe();
  }

  /* ------------------------------------------------------------------------
     GLOBAL EVENTS
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    // 1. World links → full-screen wipe transition
    const wl = target.closest('[data-world-link]');
    if (wl && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
      e.preventDefault();
      const fid = wl.getAttribute('data-world-link');
      const href = wl.getAttribute('href') || `#/genre/${fid}`;
      navigateWithWipe(href, fid);
      return;
    }

    // 2. Declarative actions
    const actionEl = target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.getAttribute('data-action');

    switch (action) {
      case 'play': {
        const key = actionEl.getAttribute('data-play-key');
        if (key) Player.playKey(key);
        break;
      }
      case 'random-world': {
        const others = FAMS.filter((f) => !state.route || state.route.id !== f.id);
        const f = randomItem(others.length ? others : FAMS);
        navigateWithWipe(`#/genre/${f.id}`, f.id);
        break;
      }
      case 'play-random': {
        const tr = randomItem(TRACKS);
        if (tr) {
          Player.playKey(tr.key);
          showToast(`随机播放：${tr.title} — ${tr.artist}`);
        }
        break;
      }
      case 'scroll-to': {
        const sel = actionEl.getAttribute('data-target');
        const el = sel ? $(sel, view) : null;
        if (el) {
          const railLink = actionEl.closest('.world-rail-link');
          if (railLink) $$('.world-rail-link', view).forEach((l) => l.classList.toggle('is-active', l === railLink));
          el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }
        break;
      }
      case 'open-sub': {
        openSubgenre(actionEl.getAttribute('data-family'), actionEl.getAttribute('data-sub'));
        break;
      }
      case 'sg-branch': {
        state.world.branch = actionEl.getAttribute('data-branch') || 'all';
        state.world.limit = 24;
        applyWorldFilter();
        break;
      }
      case 'sg-more': {
        state.world.limit += 24;
        applyWorldFilter();
        break;
      }
      case 'random-sub': {
        const fid = state.route.name === 'world' ? state.route.id : (state.world && state.world.familyId);
        const f = FAM[fid];
        if (!f) break;
        const grid = document.getElementById('sg-grid');
        const visible = grid ? $$('.sg-card:not(.is-hidden)', grid) : [];
        const pick = randomItem(visible.length ? visible : $$('.sg-card', view));
        if (!pick) break;
        const sg = f.subgenres.find((x) => x.id === pick.getAttribute('data-sub'));
        if (!sg) break;
        openSubgenre(f.id, sg.id);
        if (sg.track && sg.track.key) Player.playKey(sg.track.key);
        showToast(`随机抽中：${sg.name} · ${sg.en}`);
        break;
      }
      case 'continue-explore': {
        const visitedNow = readVisited();
        const next = FAMS.find((x) => !visitedNow.has(x.id));
        if (next) {
          navigateWithWipe(`#/genre/${next.id}`, next.id);
        } else {
          const f = randomItem(FAMS);
          showToast('二十个世界都走完了，再随机逛一个。');
          navigateWithWipe(`#/genre/${f.id}`, f.id);
        }
        break;
      }
      case 'reset-progress': {
        const keepY = window.scrollY;
        try { localStorage.removeItem(STORE_VISITED); } catch (_) {}
        showToast('探索进度已重置');
        if (state.route.name === 'home') {
          handleRoute();
          requestAnimationFrame(() => window.scrollTo(0, keepY));
        }
        break;
      }
      case 'atlas-open': {
        openSubgenre(actionEl.getAttribute('data-family'), actionEl.getAttribute('data-sub'));
        const key = actionEl.getAttribute('data-key');
        if (key) Player.playKey(key);
        break;
      }
      case 'close-modal': {
        closeModal();
        break;
      }
      case 'modal-goto-family': {
        const fid = actionEl.getAttribute('data-family');
        const f = FAM[fid];
        if (!f) break;
        closeModal(true);
        if (state.route.name === 'world' && state.route.id === fid) {
          try {
            history.replaceState(null, '', `#/genre/${fid}`);
          } catch (_) {}
        } else {
          navigateWithWipe(`#/genre/${fid}`, fid);
        }
        break;
      }
      case 'close-search': {
        closeSearch();
        break;
      }
      case 'search-fill': {
        const input = document.getElementById('search-input');
        if (input) {
          input.value = actionEl.getAttribute('data-search-fill') || '';
          renderSearchResults();
          input.focus();
        }
        break;
      }
      case 'search-pick': {
        pickSearchResult(parseInt(actionEl.getAttribute('data-index'), 10));
        break;
      }
      case 'atlas-filter': {
        state.atlas.filter = actionEl.getAttribute('data-family') || 'all';
        applyAtlasFilter();
        break;
      }
      case 'atlas-random': {
        const f = randomItem(FAMS);
        const s = randomItem(f.subgenres);
        openSubgenre(f.id, s.id);
        Player.playKey(s.track.key);
        showToast(`随机抽中：${f.name} / ${s.name}`);
        break;
      }
      case 'tl-filter': {
        state.timeline.filter = actionEl.getAttribute('data-family') || 'all';
        applyTimelineFilter();
        break;
      }
      case 'glossary-cat': {
        state.about.cat = actionEl.getAttribute('data-cat') || '全部';
        applyGlossaryFilter();
        break;
      }
      case 'quiz-mode': {
        if (!state.quiz) break;
        state.quiz.mode = actionEl.getAttribute('data-mode') || 'family';
        renderQuiz();
        break;
      }
      case 'quiz-start': {
        quizStart();
        break;
      }
      case 'quiz-answer': {
        quizAnswer(parseInt(actionEl.getAttribute('data-index'), 10));
        break;
      }
      case 'quiz-next': {
        quizNext();
        break;
      }
      case 'quiz-replay': {
        quizReplay();
        break;
      }
      case 'quiz-again': {
        quizStart();
        break;
      }
      case 'quiz-idle': {
        const q = state.quiz;
        if (!q) break;
        try {
          q.audio.pause();
        } catch (_) {}
        q.phase = 'idle';
        renderQuiz();
        break;
      }
      case 'quiz-share': {
        const q = state.quiz;
        if (!q) break;
        const rank = quizRank(q.score, q.total);
        const text = `我在 MUSIVERSE 声域「听歌识曲」${q.mode === 'family' ? '猜大类' : '猜子风格'}模式拿到 ${q.score}/${q.total}，称号「${rank.title}」！${location.href.split('#')[0]}`;
        const done = () => showToast('成绩已复制，去分享给朋友吧');
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(done).catch(() => showToast(text, 4000));
        } else {
          showToast(text, 4000);
        }
        break;
      }
      default:
        break;
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (e.target && e.target.isContentEditable);

    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing && !state.searchOpen)) {
      e.preventDefault();
      if (state.searchOpen) closeSearch();
      else openSearch();
      return;
    }
    if (e.key === 'Escape') {
      if (state.searchOpen) {
        e.preventDefault();
        closeSearch();
        return;
      }
      if (state.modalOpen) {
        e.preventDefault();
        closeModal();
        return;
      }
      if (document.body.classList.contains('menu-open')) {
        document.body.classList.remove('menu-open');
        const mb = document.getElementById('menu-toggle');
        if (mb) mb.setAttribute('aria-expanded', 'false');
      }
      return;
    }
    if (state.searchOpen) {
      if (e.key === 'Tab') {
        const panel = $('.search-panel');
        const focusables = panel ? $$('button, a[href], input, [tabindex]:not([tabindex="-1"])', panel).filter((el) => !el.disabled && el.offsetParent !== null) : [];
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
        return;
      }
      const results = state.search.results || [];
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSearchActive((state.search.active + 1) % Math.max(1, results.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSearchActive((state.search.active - 1 + Math.max(1, results.length)) % Math.max(1, results.length));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (state.search.active >= 0) pickSearchResult(state.search.active);
      }
      return;
    }
    // Focus trap inside modal
    if (state.modalOpen && e.key === 'Tab') {
      const root = document.getElementById('modal-root');
      const focusables = $$('button, a[href], input, [tabindex]:not([tabindex="-1"])', root).filter((el) => !el.disabled && el.offsetParent !== null);
      if (focusables.length) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
      return;
    }
    // Quiz number-key shortcuts
    if (state.route.name === 'quiz' && state.quiz && state.quiz.phase === 'playing' && !state.quiz.answered && !typing) {
      if (['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        quizAnswer(parseInt(e.key, 10) - 1);
      } else if (e.key === 'r' || e.key === 'R') {
        quizReplay();
      }
    }
  });

  // Search input
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', renderSearchResults);
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && state.search.active < 0) {
        e.preventDefault();
        if (state.search.results && state.search.results[0]) pickSearchResult(0);
      }
    });
  }

  // Header: search, random, mobile menu, scroll state
  const searchTrigger = document.getElementById('search-trigger');
  if (searchTrigger) searchTrigger.addEventListener('click', openSearch);
  const randomTrigger = document.getElementById('random-trigger');
  if (randomTrigger) {
    randomTrigger.addEventListener('click', () => {
      const f = randomItem(FAMS.filter((x) => !state.route || state.route.id !== x.id));
      if (f) navigateWithWipe(`#/genre/${f.id}`, f.id);
    });
  }
  const menuToggle = document.getElementById('menu-toggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  const header = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const toTopBtn = document.getElementById('to-top');
  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
    if (scrollProgress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
    if (toTopBtn) toTopBtn.classList.toggle('is-on', window.scrollY > 700);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
  if (toTopBtn) {
    toTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' }));
  }

  // Image fallback
  document.addEventListener('error', (e) => {
    const el = e.target;
    if (el && el.tagName === 'IMG') {
      el.classList.add('img-broken');
      const wrap = el.closest('.cw-item, .sg-cover, .sm-cover, .qf-cover, .qr-cover, .dock-cover');
      if (wrap) wrap.classList.add('has-broken-img');
      el.setAttribute('aria-hidden', 'true');
    }
  }, true);

  // Player events → modal / toast
  document.addEventListener('musiverse:error', (e) => {
    showToast((e.detail && e.detail.message) || '试听加载失败，请稍后再试。', 3200);
  });
  document.addEventListener('musiverse:playstate', syncModalPlayLabel);
  document.addEventListener('musiverse:trackchange', syncModalPlayLabel);

  // Router boot
  state.search.index = buildSearchIndex();
  window.addEventListener('hashchange', handleRoute);
  window.MusiverseApp = {
    openSubgenre,
    closeModal,
    navigateWithWipe,
    goHome() {
      if (location.hash === '#/' || location.hash === '') handleRoute();
      else location.hash = '#/';
    },
  };

  if (!location.hash) {
    try {
      history.replaceState(null, '', '#/');
    } catch (_) {}
  }
  handleRoute();
})();
