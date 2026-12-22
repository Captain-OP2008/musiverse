/* MUSIVERSE persistent audio dock + playback engine */
(function () {
  const DATA = window.MUSIVERSE;
  if (!DATA) return;

  const tracks = (DATA.tracks || []).filter((t) => t.audio || t.previewUrl);
  const trackByKey = new Map(tracks.map((t, i) => [t.key, { track: t, index: i }]));
  const audio = document.getElementById('global-audio');
  const dock = document.getElementById('player-dock');
  const $ = (id) => document.getElementById(id);

  const state = {
    index: -1,
    current: null,
    playing: false,
    fallbackTried: false,
    volume: 0.85,
    muted: false,
    visible: false,
  };

  try {
    const saved = parseFloat(localStorage.getItem('musiverse-volume'));
    if (Number.isFinite(saved)) state.volume = Math.min(1, Math.max(0, saved));
  } catch (_) {}

  audio.volume = state.volume;
  audio.preload = 'metadata';

  function fmt(sec) {
    if (!Number.isFinite(sec) || sec < 0) sec = 0;
    const s = Math.floor(sec);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent(`musiverse:${name}`, { detail }));
  }

  function syncPlayingClasses() {
    document.querySelectorAll('[data-play-key]').forEach((el) => {
      const key = el.getAttribute('data-play-key');
      const isCurrent = state.current && key === state.current.key;
      el.classList.toggle('is-current', !!isCurrent);
      el.classList.toggle('is-playing', !!(isCurrent && state.playing));
    });
    document.querySelectorAll('[data-current-key]').forEach((el) => {
      el.classList.toggle('is-playing', !!(state.current && state.playing));
    });
  }

  function updateDock() {
    const t = state.current;
    if (!t) return;
    $('dock-cover').src = t.cover;
    $('dock-cover').alt = `${t.title} 封面`;
    $('dock-family').textContent = `${t.familyName} · ${t.subName}`;
    $('dock-title').textContent = t.title;
    $('dock-artist').textContent = t.performer ? `${t.artist} · ${t.performer}` : t.artist;
    $('dock-apple').href = t.trackViewUrl || '#';
    dock.classList.toggle('is-playing', state.playing);
    dock.classList.toggle('is-visible', state.visible);
    dock.setAttribute('aria-hidden', state.visible ? 'false' : 'true');
    $('dock-play').setAttribute('aria-label', state.playing ? '暂停' : '播放');
    syncPlayingClasses();
  }

  function updateProgress() {
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 30;
    const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    const pct = Math.min(100, Math.max(0, (cur / dur) * 100));
    $('dock-progress').style.width = `${pct}%`;
    $('dock-progress-mobile').style.width = `${pct}%`;
    $('dock-cur').textContent = fmt(cur);
    $('dock-dur').textContent = fmt(dur);
    const bar = $('dock-bar');
    bar.setAttribute('aria-valuemax', String(Math.round(dur)));
    bar.setAttribute('aria-valuenow', String(Math.round(cur)));
  }

  function applyVolume() {
    audio.volume = state.volume;
    audio.muted = state.muted;
    const vol = $('dock-volume');
    if (vol) vol.value = String(state.volume);
    $('dock-volume-btn').classList.toggle('is-muted', state.muted || state.volume === 0);
  }

  function playIndex(index, opts = {}) {
    if (!tracks.length) return;
    const i = ((index % tracks.length) + tracks.length) % tracks.length;
    const t = tracks[i];
    state.index = i;
    state.current = t;
    state.visible = true;
    state.fallbackTried = false;
    audio.src = t.audio || t.previewUrl;
    audio.load();
    updateDock();
    updateProgress();
    emit('trackchange', { track: t });
    const p = audio.play();
    if (p && p.catch) {
      p.catch((err) => {
        if (err && err.name === 'AbortError') return;
        handlePlayError(err);
      });
    }
    if (opts.autoplay !== false) {
      state.playing = true;
    }
    syncPlayingClasses();
  }

  function handlePlayError(err) {
    const t = state.current;
    if (!t) return;
    if (!state.fallbackTried && t.previewUrl && audio.src !== t.previewUrl) {
      state.fallbackTried = true;
      audio.src = t.previewUrl;
      audio.load();
      audio.play().catch(() => {
        state.playing = false;
        updateDock();
        emit('error', { message: '试听加载失败，请检查网络连接。' });
      });
      return;
    }
    state.playing = false;
    updateDock();
    emit('error', { message: '试听加载失败，请检查网络连接。' });
  }

  function playKey(key) {
    const found = trackByKey.get(key);
    if (!found) return;
    if (state.current && state.current.key === key) {
      toggle();
      return;
    }
    playIndex(found.index);
  }

  function toggle() {
    if (!state.current) return;
    if (audio.paused) {
      audio.play().then(() => {}).catch(handlePlayError);
    } else {
      audio.pause();
    }
  }

  function next() {
    if (!state.current) return;
    playIndex(state.index + 1);
  }

  function prev() {
    if (!state.current) return;
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    playIndex(state.index - 1);
  }

  function seekRatio(ratio) {
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 30;
    audio.currentTime = Math.min(dur - 0.05, Math.max(0, ratio * dur));
    updateProgress();
  }

  function close() {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    state.playing = false;
    state.visible = false;
    state.current = null;
    state.index = -1;
    dock.classList.remove('is-visible', 'is-playing');
    dock.setAttribute('aria-hidden', 'true');
    syncPlayingClasses();
    emit('trackchange', { track: null });
  }

  // Audio events
  audio.addEventListener('play', () => {
    state.playing = true;
    updateDock();
    emit('playstate', { playing: true, track: state.current });
  });
  audio.addEventListener('pause', () => {
    state.playing = false;
    updateDock();
    emit('playstate', { playing: false, track: state.current });
  });
  audio.addEventListener('timeupdate', updateProgress);
  audio.addEventListener('loadedmetadata', updateProgress);
  audio.addEventListener('durationchange', updateProgress);
  audio.addEventListener('ended', () => {
    next();
  });
  audio.addEventListener('error', () => {
    if (audio.getAttribute('src')) handlePlayError();
  });

  // Dock events
  $('dock-play').addEventListener('click', toggle);
  $('dock-next').addEventListener('click', next);
  $('dock-prev').addEventListener('click', prev);
  $('dock-close').addEventListener('click', close);
  $('dock-cover-btn').addEventListener('click', () => {
    if (state.current && window.MusiverseApp && window.MusiverseApp.openSubgenre) {
      window.MusiverseApp.openSubgenre(state.current.familyId, state.current.subId);
    }
  });
  $('dock-volume-btn').addEventListener('click', () => {
    state.muted = !state.muted;
    applyVolume();
  });
  $('dock-volume').addEventListener('input', (e) => {
    state.volume = parseFloat(e.target.value);
    state.muted = state.volume === 0;
    applyVolume();
    try {
      localStorage.setItem('musiverse-volume', String(state.volume));
    } catch (_) {}
  });

  const bar = $('dock-bar');
  function barRatio(e) {
    const rect = bar.getBoundingClientRect();
    return Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  }
  let dragging = false;
  bar.addEventListener('pointerdown', (e) => {
    dragging = true;
    bar.setPointerCapture?.(e.pointerId);
    seekRatio(barRatio(e));
  });
  bar.addEventListener('pointermove', (e) => {
    if (dragging) seekRatio(barRatio(e));
  });
  bar.addEventListener('pointerup', () => {
    dragging = false;
  });
  bar.addEventListener('keydown', (e) => {
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 30;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      seekRatio((audio.currentTime + 5) / dur);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      seekRatio((audio.currentTime - 5) / dur);
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      toggle();
    }
  });

  // Space toggles playback when not typing / interacting with controls
  document.addEventListener('keydown', (e) => {
    if (e.code !== 'Space') return;
    if (document.body.classList.contains('overlay-open')) return;
    const t = e.target;
    if (t && t.closest && t.closest('input, textarea, select, button, a, [contenteditable="true"], [role="slider"]')) return;
    if (!state.current) return;
    e.preventDefault();
    toggle();
  });

  applyVolume();

  window.MusiversePlayer = {
    playKey,
    playIndex,
    playTrack(track) {
      playKey(track.key);
    },
    toggle,
    next,
    prev,
    close,
    sync: syncPlayingClasses,
    pause() {
      audio.pause();
    },
    get current() {
      return state.current;
    },
    get playing() {
      return state.playing;
    },
    get audio() {
      return audio;
    },
    formatTime: fmt,
  };
})();
