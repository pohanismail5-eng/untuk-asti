/* ==========================================================================
   CONFIG — Untuk Asti Dewi Amanda (Dari Ismail Qori Pohan)
   ========================================================================== */
const CONFIG = {
  targetName: "Asti Dewi Amanda",
  senderName: "Ismail Qori Pohan",
  musicSrc: "./music.mp3",
  youtubeUrl: "https://youtu.be/pYmnkZPQs3E?si=qPFbu65d49slEyMN",
  youtubeVideoId: "pYmnkZPQs3E",

  opening: {
    line1: "Untuk Asti Dewi Amanda",
    line2: "Dari Ismail Qori Pohan — pelan-pelan aja bacanya."
  },
  parts: [
    "Sejak kita mulai kenal tanggal 28 November 2026, ada satu hal yang gak bisa aku pungkiri",
    "ngobrol sama kamu tuh gampang bikin suasana tenang, dan jujur aja aku ngerasa nyaman banget",
    "Aku bukan tipe cowok yang pinter bikin kalimat manis atau banyak gaya. Tapi kalau kamu ngasih ruang, aku pengen jadi orang yang beneran jagain kamu dengan tulus",
    "nggak usah buru-buru dan nggak ada paksaan apa pun. Kalau bagian ini bikin kamu senyum dikit atau agak salting, cukup di- screenshot aja ya."
  ]
};

/* ==========================================================================
   AUDIO ENGINE (Prioritas music.mp3 + Fallback Synth Lembut + Spotify Sync)
   ========================================================================== */
const SoundEngine = (() => {
  let ctx = null;
  let enabled = true;
  let pausedByUser = false;
  let synthLoopTimer = null;
  let usingMp3 = false;
  let localAudioFailed = false;
  let noteStep = 0;
  let stateChangeCb = null;

  const bgMusicEl = document.getElementById("bgMusic");
  const audioStatusEl = document.getElementById("audioSourceStatus");

  function notifyChange() {
    if (typeof stateChangeCb === "function") stateChangeCb();
  }

  if (bgMusicEl) {
    bgMusicEl.volume = 0.3;
    const configuredSrc = CONFIG.musicSrc || "./music.mp3";
    if (bgMusicEl.getAttribute("src") !== configuredSrc) {
      bgMusicEl.setAttribute("src", configuredSrc);
    }
    bgMusicEl.addEventListener("error", () => {
      localAudioFailed = true;
      usingMp3 = false;
      updateAudioStatus("Synth lembut aktif (atau buka YouTube)");
      if (enabled && !pausedByUser) {
        startMusicBoxFallback();
      }
      notifyChange();
    });
    bgMusicEl.addEventListener("canplay", () => {
      localAudioFailed = false;
      notifyChange();
    });
    bgMusicEl.addEventListener("play", () => {
      usingMp3 = true;
      stopMusicBoxFallback();
      updateAudioStatus("Memutar music.mp3");
      notifyChange();
    });
    bgMusicEl.addEventListener("pause", () => {
      notifyChange();
    });
    bgMusicEl.addEventListener("loadedmetadata", notifyChange);
    bgMusicEl.addEventListener("timeupdate", notifyChange);
  }

  function updateAudioStatus(text) {
    if (audioStatusEl) audioStatusEl.textContent = text;
  }

  const melodyHz = [
    440.0, 523.25, 659.25, 523.25,
    392.0, 493.88, 587.33, 493.88,
    349.23, 440.0, 523.25, 440.0,
    329.63, 392.0, 493.88, 392.0
  ];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration = 0.45, type = "sine", gainVal = 0.025, delay = 0) {
    if (!enabled) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function startMusicBoxFallback() {
    if (synthLoopTimer || !enabled || pausedByUser || usingMp3) return;
    ensureContext();
    synthLoopTimer = setInterval(() => {
      if (!enabled || pausedByUser || usingMp3) return;
      const hz = melodyHz[noteStep % melodyHz.length];
      playTone(hz, 0.7, "sine", 0.018);
      noteStep += 1;
    }, 680);
    notifyChange();
  }

  function stopMusicBoxFallback() {
    if (synthLoopTimer) {
      clearInterval(synthLoopTimer);
      synthLoopTimer = null;
    }
  }

  async function startMusic() {
    if (!enabled || pausedByUser) return false;
    if (bgMusicEl && !localAudioFailed && bgMusicEl.error === null) {
      try {
        await bgMusicEl.play();
        usingMp3 = true;
        stopMusicBoxFallback();
        updateAudioStatus("Memutar music.mp3");
        notifyChange();
        return true;
      } catch {
        // Autoplay ditahan sebelum interaksi pengguna
        updateAudioStatus("Sentuh layar untuk memutar music.mp3");
        notifyChange();
        return false;
      }
    }
    usingMp3 = false;
    updateAudioStatus("Synth lembut aktif (atau buka YouTube)");
    startMusicBoxFallback();
    return Boolean(synthLoopTimer);
  }

  function pauseMusic() {
    if (bgMusicEl && !bgMusicEl.paused) bgMusicEl.pause();
    stopMusicBoxFallback();
    notifyChange();
  }

  function setPausedByUser(nextPaused) {
    pausedByUser = nextPaused;
    if (pausedByUser) {
      pauseMusic();
      updateAudioStatus("Musik dijeda");
      notifyChange();
      return Promise.resolve(false);
    }
    if (enabled) {
      return startMusic();
    }
    return Promise.resolve(false);
  }

  function setEnabled(nextState) {
    enabled = nextState;
    if (enabled) {
      pausedByUser = false;
      return startMusic();
    }
    pauseMusic();
    updateAudioStatus("Suara dimatikan");
    notifyChange();
    return Promise.resolve(false);
  }

  return {
    el: bgMusicEl,
    isEnabled: () => enabled,
    isPaused: () => pausedByUser,
    isPlaying: () =>
      enabled &&
      !pausedByUser &&
      ((Boolean(bgMusicEl) && !bgMusicEl.paused) || Boolean(synthLoopTimer)),
    onStateChange: (cb) => {
      stateChangeCb = cb;
    },
    setEnabled,
    setPausedByUser,
    startMusic,
    pauseMusic,
    updateAudioStatus,
    playCelebrate() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        playTone(f, 0.3, "triangle", 0.04, i * 0.07)
      );
    }
  };
})();

/* ==========================================================================
   STATE & DOM REFERENCES
   ========================================================================== */
const SCENE_LABELS = [
  "Opening",
  "Pemutar Musik",
  "Bagian 1",
  "Bagian 2",
  "Bagian 3",
  "Bagian 4",
  "Penutup"
];

const state = {
  currentScene: 0,
  typewriterTimerId: null,
  openingRedirectTimerId: null,
  heartClicks: 0
};

const el = {
  progressSegs: Array.from(document.querySelectorAll(".progress-seg")),
  scenes: Array.from(document.querySelectorAll(".scene")),
  scenesViewport: document.getElementById("scenesViewport"),
  hudRecipient: document.getElementById("hudRecipient"),
  hudCounter: document.getElementById("hudCounter"),

  musicModeBtn: document.getElementById("musicModeBtn"),
  playPauseBtn: document.getElementById("playPauseBtn"),
  soundToggleBtn: document.getElementById("soundToggleBtn"),

  ytMusicPanel: document.getElementById("ytMusicPanel"),
  ytPlayerFrame: document.getElementById("ytPlayerFrame"),
  ytExternalLink: document.getElementById("ytExternalLink"),
  closeYtPanelBtn: document.getElementById("closeYtPanelBtn"),
  retryLocalAudioBtn: document.getElementById("retryLocalAudioBtn"),

  // Scene 0: Opening
  openingTypeLine1: document.getElementById("openingTypeLine1"),
  openingTypeLine2: document.getElementById("openingTypeLine2"),
  typewriterCursor: document.getElementById("typewriterCursor"),
  startStoryBtn: document.getElementById("startStoryBtn"),

  // Scene 1: Spotify Player
  spotifyAudioBadge: document.getElementById("spotifyAudioBadge"),
  spotifyVinyl: document.getElementById("spotifyVinyl"),
  spotifyProgressBar: document.getElementById("spotifyProgressBar"),
  spotifyProgressFill: document.getElementById("spotifyProgressFill"),
  spotifyCurrentTime: document.getElementById("spotifyCurrentTime"),
  spotifyDurationTime: document.getElementById("spotifyDurationTime"),
  spotifyPlayBtn: document.getElementById("spotifyPlayBtn"),
  spotifyPlayIcon: document.getElementById("spotifyPlayIcon"),
  spotifyOpenYtBtn: document.getElementById("spotifyOpenYtBtn"),
  spotifyNextSlideBtn: document.getElementById("spotifyNextSlideBtn"),
  spotifyAudioHint: document.getElementById("spotifyAudioHint"),

  // Scene 2..5
  quotePart1: document.getElementById("quotePart1"),
  kidPullCard: document.getElementById("kidPullCard"),
  kidCharacter: document.getElementById("kidCharacter"),
  quotePart2: document.getElementById("quotePart2"),
  quotePart3: document.getElementById("quotePart3"),
  paperSheet: document.getElementById("paperSheet"),
  quotePart4: document.getElementById("quotePart4"),

  // Scene 6: Big Heart Confetti
  bigHeartBtn: document.getElementById("bigHeartBtn"),
  finaleReactionText: document.getElementById("finaleReactionText"),
  replayBtn: document.getElementById("replayBtn"),
  confettiCanvas: document.getElementById("confettiCanvas"),

  footerPrevBtn: document.getElementById("footerPrevBtn"),
  footerNextBtn: document.getElementById("footerNextBtn"),
  footerHint: document.getElementById("footerHint")
};

/* ==========================================================================
   CONTENT HYDRATION
   ========================================================================== */
function hydrateContent() {
  if (el.hudRecipient) el.hudRecipient.textContent = CONFIG.targetName;
  if (el.quotePart1) el.quotePart1.textContent = CONFIG.parts[0];
  if (el.quotePart2) el.quotePart2.textContent = CONFIG.parts[1];
  if (el.quotePart3) el.quotePart3.textContent = CONFIG.parts[2];
  if (el.quotePart4) el.quotePart4.textContent = CONFIG.parts[3];
  if (el.ytExternalLink) el.ytExternalLink.href = CONFIG.youtubeUrl;
}

/* ==========================================================================
   OPENING TYPEWRITER & TRANSITION KE SLIDE PEMUTAR MUSIK
   ========================================================================== */
function stopOpeningTimers() {
  if (state.typewriterTimerId) {
    clearTimeout(state.typewriterTimerId);
    state.typewriterTimerId = null;
  }
  if (state.openingRedirectTimerId) {
    clearTimeout(state.openingRedirectTimerId);
    state.openingRedirectTimerId = null;
  }
}

function runOpeningTypewriter() {
  stopOpeningTimers();
  if (!el.openingTypeLine1 || !el.openingTypeLine2) return;

  const text1 = CONFIG.opening.line1;
  const text2 = CONFIG.opening.line2;
  el.openingTypeLine1.textContent = "";
  el.openingTypeLine2.textContent = "";
  if (el.typewriterCursor) el.typewriterCursor.classList.remove("is-hidden");

  let idx1 = 0;
  let idx2 = 0;

  const typeLine2 = () => {
    if (state.currentScene !== 0) return;
    if (idx2 < text2.length) {
      el.openingTypeLine2.textContent += text2.charAt(idx2);
      idx2 += 1;
      state.typewriterTimerId = setTimeout(typeLine2, 46);
    } else {
      if (el.typewriterCursor) el.typewriterCursor.classList.add("is-hidden");
      // Setelah opening selesai diketik, alihkan secara halus ke slide pemutar musik (Slide 1)
      state.openingRedirectTimerId = setTimeout(() => {
        if (state.currentScene === 0) {
          goToScene(1);
        }
      }, 1450);
    }
  };

  const typeLine1 = () => {
    if (state.currentScene !== 0) return;
    if (idx1 < text1.length) {
      el.openingTypeLine1.textContent += text1.charAt(idx1);
      idx1 += 1;
      state.typewriterTimerId = setTimeout(typeLine1, 64);
    } else {
      state.typewriterTimerId = setTimeout(typeLine2, 360);
    }
  };

  state.typewriterTimerId = setTimeout(typeLine1, 320);
}

/* ==========================================================================
   NAVIGATION (Manual untuk semua slide cerita setelah Opening)
   ========================================================================== */
function replayAnimation(node) {
  if (!node) return;
  const prevAnim = node.style.animation;
  node.style.animation = "none";
  void node.offsetWidth;
  node.style.animation = prevAnim;
}

function goToScene(index) {
  const total = el.scenes.length;
  const clamped = Math.max(0, Math.min(total - 1, index));
  if (clamped !== 0) {
    stopOpeningTimers();
  }
  state.currentScene = clamped;

  el.scenes.forEach((sc, idx) => {
    sc.classList.toggle("is-active", idx === clamped);
  });

  if (el.scenesViewport) {
    el.scenesViewport.scrollTop = 0;
  }

  el.progressSegs.forEach((seg, idx) => {
    seg.classList.toggle("is-done", idx < clamped);
    seg.classList.toggle("is-current", idx === clamped);
  });

  if (el.footerPrevBtn) el.footerPrevBtn.disabled = clamped === 0;
  if (el.footerNextBtn) el.footerNextBtn.disabled = clamped === total - 1;

  const stepStr = `${clamped + 1} / ${total}`;
  const label = SCENE_LABELS[clamped] || "Cerita";
  if (el.hudCounter) el.hudCounter.textContent = `${label} • ${stepStr}`;
  if (el.footerHint) el.footerHint.textContent = stepStr;

  if (clamped === 0) {
    runOpeningTypewriter();
  } else if (clamped === 1) {
    // Upayakan music.mp3 diputar saat memasuki slide pemutar musik
    SoundEngine.startMusic().finally(syncAudioUI);
  } else if (clamped === 2) {
    replayAnimation(el.kidPullCard);
    replayAnimation(el.kidCharacter);
  } else if (clamped === 4) {
    replayAnimation(el.paperSheet);
  }
}

/* ==========================================================================
   SPOTIFY PLAYER & AUDIO UI SYNC
   ========================================================================== */
function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function syncAudioUI() {
  const enabled = SoundEngine.isEnabled();
  const playing = SoundEngine.isPlaying();
  const audioEl = SoundEngine.el;

  if (el.soundToggleBtn) {
    el.soundToggleBtn.textContent = enabled ? "Suara On" : "Suara Off";
    el.soundToggleBtn.classList.toggle("is-active", enabled);
  }

  if (el.playPauseBtn) {
    el.playPauseBtn.textContent = playing ? "Jeda" : "Putar";
    el.playPauseBtn.classList.toggle("is-active", playing);
  }

  if (el.spotifyPlayIcon) {
    el.spotifyPlayIcon.textContent = playing ? "❚❚" : "▶";
  }

  if (el.spotifyVinyl) {
    el.spotifyVinyl.classList.toggle("is-spinning", playing);
  }

  if (el.spotifyAudioBadge) {
    el.spotifyAudioBadge.textContent = !enabled
      ? "Dimatikan"
      : playing
      ? "Sedang Diputar"
      : "Siap Diputar";
  }

  if (el.spotifyAudioHint) {
    el.spotifyAudioHint.textContent = playing
      ? "Memutar music.mp3 — geser atau klik bar untuk atur posisi"
      : "Sentuh di mana saja atau tekan tombol ▶ untuk memutar music.mp3";
  }

  if (audioEl && el.spotifyProgressFill && el.spotifyCurrentTime && el.spotifyDurationTime) {
    const dur = audioEl.duration;
    const cur = audioEl.currentTime || 0;
    el.spotifyCurrentTime.textContent = formatTime(cur);
    el.spotifyDurationTime.textContent = Number.isFinite(dur) && dur > 0 ? formatTime(dur) : "--:--";
    const pct = Number.isFinite(dur) && dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
    el.spotifyProgressFill.style.width = `${pct.toFixed(1)}%`;
    if (el.spotifyProgressBar) {
      el.spotifyProgressBar.setAttribute("aria-valuenow", String(Math.round(pct)));
    }
  }
}

SoundEngine.onStateChange(syncAudioUI);

/* ==========================================================================
   YOUTUBE DRAWER & ONE-TIME FIRST-INTERACTION AUDIO UNLOCK
   ========================================================================== */
function openYtMusicPanel() {
  if (!el.ytMusicPanel) return;
  if (el.ytPlayerFrame && !el.ytPlayerFrame.getAttribute("src") && CONFIG.youtubeVideoId) {
    el.ytPlayerFrame.setAttribute(
      "src",
      `https://www.youtube.com/embed/${encodeURIComponent(CONFIG.youtubeVideoId)}?rel=0`
    );
  }
  el.ytMusicPanel.classList.remove("is-hidden");
  if (el.musicModeBtn) el.musicModeBtn.classList.add("is-active");
  SoundEngine.pauseMusic();
  SoundEngine.updateAudioStatus("Pemutar YouTube dibuka");
  syncAudioUI();
}

function closeYtMusicPanel(unloadIframe = false) {
  if (!el.ytMusicPanel) return;
  el.ytMusicPanel.classList.add("is-hidden");
  if (el.musicModeBtn) el.musicModeBtn.classList.remove("is-active");
  if (unloadIframe && el.ytPlayerFrame) {
    el.ytPlayerFrame.removeAttribute("src");
  }
}

let firstInteractionCleanup = null;

function removeFirstInteractionListeners() {
  if (firstInteractionCleanup) {
    firstInteractionCleanup();
    firstInteractionCleanup = null;
  }
}

function attachFirstInteractionAudioUnlock() {
  if (firstInteractionCleanup || SoundEngine.isPlaying()) return;

  const onFirstInteraction = (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (target && target.closest("#soundToggleBtn, #musicModeBtn, #playPauseBtn, #spotifyPlayBtn, #spotifyOpenYtBtn")) {
      removeFirstInteractionListeners();
      return;
    }
    removeFirstInteractionListeners();
    if (!SoundEngine.isEnabled() || SoundEngine.isPaused()) return;
    if (el.ytMusicPanel && !el.ytMusicPanel.classList.contains("is-hidden")) return;

    SoundEngine.setPausedByUser(false).finally(syncAudioUI);
  };

  const events = ["pointerdown", "click", "keydown"];
  events.forEach((evt) => document.addEventListener(evt, onFirstInteraction, { passive: true }));

  firstInteractionCleanup = () => {
    events.forEach((evt) => document.removeEventListener(evt, onFirstInteraction));
  };
}

function handlePlayPauseToggle() {
  removeFirstInteractionListeners();
  if (!SoundEngine.isEnabled()) {
    SoundEngine.setEnabled(true).finally(syncAudioUI);
  } else if (SoundEngine.isPlaying()) {
    SoundEngine.setPausedByUser(true).finally(syncAudioUI);
  } else {
    SoundEngine.setPausedByUser(false).finally(syncAudioUI);
  }
}

/* ==========================================================================
   CONFETTI CANVAS ENGINE (Saat Hati Besar di Slide Akhir Diklik)
   ========================================================================== */
function launchConfetti() {
  const canvas = el.confettiCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#F48C72", "#E06D53", "#FFB88C", "#FFD166", "#FF8FAB", "#FFF3E6"];
  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.35,
    w: 7 + Math.random() * 7,
    h: 5 + Math.random() * 8,
    vx: (Math.random() - 0.5) * 4.5,
    vy: 2.8 + Math.random() * 4.5,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.2,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frames = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.07;
      p.rot += p.vRot;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    frames += 1;
    if (frames < 210) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(draw);
}

/* ==========================================================================
   EVENT LISTENERS
   ========================================================================== */
if (el.startStoryBtn) {
  el.startStoryBtn.addEventListener("click", () => {
    goToScene(1);
  });
}

if (el.spotifyPlayBtn) {
  el.spotifyPlayBtn.addEventListener("click", handlePlayPauseToggle);
}

if (el.spotifyProgressBar) {
  el.spotifyProgressBar.addEventListener("click", (e) => {
    const audioEl = SoundEngine.el;
    if (!audioEl || !Number.isFinite(audioEl.duration) || audioEl.duration <= 0) return;
    const rect = el.spotifyProgressBar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audioEl.currentTime = ratio * audioEl.duration;
    syncAudioUI();
  });
}

if (el.spotifyOpenYtBtn) {
  el.spotifyOpenYtBtn.addEventListener("click", () => {
    removeFirstInteractionListeners();
    openYtMusicPanel();
  });
}

if (el.spotifyNextSlideBtn) {
  el.spotifyNextSlideBtn.addEventListener("click", () => {
    goToScene(2);
  });
}

if (el.bigHeartBtn) {
  el.bigHeartBtn.addEventListener("click", () => {
    state.heartClicks += 1;
    SoundEngine.playCelebrate();
    launchConfetti();
    if (el.finaleReactionText) {
      el.finaleReactionText.textContent =
        "Makasih sudah baca sampai akhir, Asti Dewi Amanda ♥";
    }
  });
}

if (el.replayBtn) {
  el.replayBtn.addEventListener("click", () => {
    goToScene(0);
  });
}

el.progressSegs.forEach((seg, idx) => {
  seg.addEventListener("click", () => goToScene(idx));
});

if (el.footerPrevBtn) {
  el.footerPrevBtn.addEventListener("click", () => goToScene(state.currentScene - 1));
}

if (el.footerNextBtn) {
  el.footerNextBtn.addEventListener("click", () => goToScene(state.currentScene + 1));
}

if (el.musicModeBtn) {
  el.musicModeBtn.addEventListener("click", () => {
    removeFirstInteractionListeners();
    const isHidden = el.ytMusicPanel && el.ytMusicPanel.classList.contains("is-hidden");
    if (isHidden) {
      openYtMusicPanel();
    } else {
      closeYtMusicPanel(true);
      if (SoundEngine.isEnabled() && !SoundEngine.isPaused()) {
        SoundEngine.startMusic().finally(syncAudioUI);
      }
    }
  });
}

if (el.closeYtPanelBtn) {
  el.closeYtPanelBtn.addEventListener("click", () => {
    closeYtMusicPanel(true);
    if (SoundEngine.isEnabled() && !SoundEngine.isPaused()) {
      SoundEngine.startMusic().finally(syncAudioUI);
    }
  });
}

if (el.retryLocalAudioBtn) {
  el.retryLocalAudioBtn.addEventListener("click", () => {
    removeFirstInteractionListeners();
    closeYtMusicPanel(true);
    SoundEngine.setEnabled(true).finally(syncAudioUI);
  });
}

if (el.playPauseBtn) {
  el.playPauseBtn.addEventListener("click", handlePlayPauseToggle);
}

if (el.soundToggleBtn) {
  el.soundToggleBtn.addEventListener("click", () => {
    removeFirstInteractionListeners();
    SoundEngine.setEnabled(!SoundEngine.isEnabled()).finally(syncAudioUI);
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    goToScene(state.currentScene + 1);
  } else if (e.key === "ArrowLeft") {
    goToScene(state.currentScene - 1);
  }
});

/* ==========================================================================
   BOOT
   ========================================================================== */
async function bootApp() {
  hydrateContent();
  goToScene(0);
  syncAudioUI();

  const started = await SoundEngine.startMusic();
  if (!started && !SoundEngine.isPlaying()) {
    attachFirstInteractionAudioUnlock();
  }
  syncAudioUI();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootApp, { once: true });
} else {
  bootApp();
}
