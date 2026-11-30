/* ==========================================================================
   CONFIG — Untuk Asti Dewi Amanda (Dari Ismail Qori Pohan)
   ========================================================================== */
const CONFIG = {
  targetName: "Asti Dewi Amanda",
  senderName: "Ismail Qori Pohan",
  specialDate: "2026-11-28T09:00:00",
  uptimeLabel: "Waktu berjalan sejak 28 November 2026",
  musicSrc: "./music.mp3",
  youtubeUrl: "https://youtu.be/pYmnkZPQs3E?si=qPFbu65d49slEyMN",
  youtubeVideoId: "pYmnkZPQs3E",

  opening: {
    line1: "Untuk Asti Dewi Amanda",
    line2: "Dari Ismail Qori Pohan — pelan-pelan aja bacanya."
  },
  parts: [
    "Sejak kita mulai kenal tanggal 28 November 2026, ada satu hal yang nggak bisa aku pungkiri...",
    "...ngobrol sama kamu tuh gampang bikin suasana jadi tenang, dan jujur aja, aku ngerasa nyaman banget.",
    "Aku bukan tipe cowok yang pinter bikin kalimat manis atau banyak gaya. Tapi kalau kamu ngasih ruang, aku pengen jadi orang yang beneran jagain kamu dengan tulus.",
    "Nggak usah buru-buru dan nggak ada paksaan apa pun. Kalau bagian ini bikin kamu senyum dikit atau agak salting, cukup di-screenshot aja ya."
  ]
};

/* ==========================================================================
   AUDIO ENGINE (Prioritas music.mp3 + Fallback Synth Lembut)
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
    bgMusicEl.volume = 0.28;
    const configuredSrc = CONFIG.musicSrc || "./music.mp3";
    if (bgMusicEl.getAttribute("src") !== configuredSrc) {
      bgMusicEl.setAttribute("src", configuredSrc);
    }
    bgMusicEl.addEventListener("error", () => {
      localAudioFailed = true;
      usingMp3 = false;
      updateAudioStatus("AUDIO // Synth lembut aktif (atau buka YouTube)");
      if (enabled && !pausedByUser) {
        startMusicBoxFallback();
      }
      notifyChange();
    });
    bgMusicEl.addEventListener("canplay", () => {
      localAudioFailed = false;
    });
    bgMusicEl.addEventListener("play", () => {
      usingMp3 = true;
      stopMusicBoxFallback();
      updateAudioStatus("AUDIO // Memutar music.mp3");
      notifyChange();
    });
    bgMusicEl.addEventListener("pause", () => {
      notifyChange();
    });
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

  function playTone(freq, duration = 0.5, type = "sine", gainVal = 0.02) {
    if (!enabled || pausedByUser) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.03);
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
      playTone(hz, 0.72, "sine", 0.018);
      noteStep += 1;
    }, 700);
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
        updateAudioStatus("AUDIO // Memutar music.mp3");
        notifyChange();
        return true;
      } catch {
        // Browser menahan autoplay sebelum interaksi pertama; jangan jatuhkan ke synth jika file lokal masih valid
        updateAudioStatus("AUDIO // Sentuh layar untuk memutar music.mp3");
        notifyChange();
        return false;
      }
    }
    usingMp3 = false;
    updateAudioStatus("AUDIO // Synth lembut aktif (atau buka YouTube)");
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
      updateAudioStatus("AUDIO // Musik dijeda");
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
    updateAudioStatus("AUDIO // Suara dimatikan");
    notifyChange();
    return Promise.resolve(false);
  }

  return {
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
    updateAudioStatus
  };
})();

/* ==========================================================================
   STATE & DOM REFERENCES
   ========================================================================== */
const SCENE_LABELS = ["OPENING", "BAGIAN 01", "BAGIAN 02", "BAGIAN 03", "PENUTUP"];

const state = {
  currentScene: 0,
  audioActivated: false,
  uptimeIntervalId: null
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

  openingLine1: document.getElementById("openingLine1"),
  openingLine2: document.getElementById("openingLine2"),
  startStoryBtn: document.getElementById("startStoryBtn"),
  quotePart1: document.getElementById("quotePart1"),
  quotePart2: document.getElementById("quotePart2"),
  quotePart3: document.getElementById("quotePart3"),
  quotePart4: document.getElementById("quotePart4"),
  replayBtn: document.getElementById("replayBtn"),

  uptimeLabel: document.getElementById("uptimeLabel"),
  uptimeDays: document.getElementById("uptimeDays"),
  uptimeHours: document.getElementById("uptimeHours"),
  uptimeMinutes: document.getElementById("uptimeMinutes"),
  uptimeSeconds: document.getElementById("uptimeSeconds"),

  footerPrevBtn: document.getElementById("footerPrevBtn"),
  footerNextBtn: document.getElementById("footerNextBtn"),
  footerHint: document.getElementById("footerHint")
};

/* ==========================================================================
   CONTENT HYDRATION & LIVE DURATION
   ========================================================================== */
function hydrateContent() {
  if (el.hudRecipient) el.hudRecipient.textContent = CONFIG.targetName;
  if (el.openingLine1) el.openingLine1.textContent = CONFIG.opening.line1;
  if (el.openingLine2) el.openingLine2.textContent = CONFIG.opening.line2;

  if (el.quotePart1) el.quotePart1.textContent = CONFIG.parts[0];
  if (el.quotePart2) el.quotePart2.textContent = CONFIG.parts[1];
  if (el.quotePart3) el.quotePart3.textContent = CONFIG.parts[2];
  if (el.quotePart4) el.quotePart4.textContent = CONFIG.parts[3];

  if (el.uptimeLabel) el.uptimeLabel.textContent = CONFIG.uptimeLabel;
  if (el.ytExternalLink) el.ytExternalLink.href = CONFIG.youtubeUrl;

  startLiveUptime(CONFIG.specialDate);
}

function startLiveUptime(dateIsoString) {
  clearInterval(state.uptimeIntervalId);
  const targetMs = new Date(dateIsoString).getTime();

  const update = () => {
    const nowMs = Date.now();
    const diffMs = Math.max(0, Math.abs(nowMs - (Number.isNaN(targetMs) ? nowMs : targetMs)));
    const totalSec = Math.floor(diffMs / 1000);

    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    if (el.uptimeDays) el.uptimeDays.textContent = String(days).padStart(2, "0");
    if (el.uptimeHours) el.uptimeHours.textContent = String(hours).padStart(2, "0");
    if (el.uptimeMinutes) el.uptimeMinutes.textContent = String(minutes).padStart(2, "0");
    if (el.uptimeSeconds) el.uptimeSeconds.textContent = String(seconds).padStart(2, "0");
  };

  update();
  state.uptimeIntervalId = setInterval(update, 1000);
}

/* ==========================================================================
   MANUAL CALM NAVIGATION (Zero Auto-Advance)
   ========================================================================== */
function goToScene(index) {
  const total = el.scenes.length;
  const clamped = Math.max(0, Math.min(total - 1, index));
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

  const stepStr = `${String(clamped + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  const label = SCENE_LABELS[clamped] || "CATATAN";
  if (el.hudCounter) el.hudCounter.textContent = `${label} • ${stepStr}`;
  if (el.footerHint) el.footerHint.textContent = stepStr;
}

/* ==========================================================================
   YOUTUBE DRAWER & AUDIO CONTROLS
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
  SoundEngine.updateAudioStatus("AUDIO // Pemutar YouTube dibuka");
  updateAudioButtons();
}

function closeYtMusicPanel(unloadIframe = false) {
  if (!el.ytMusicPanel) return;
  el.ytMusicPanel.classList.add("is-hidden");
  if (el.musicModeBtn) el.musicModeBtn.classList.remove("is-active");
  if (unloadIframe && el.ytPlayerFrame) {
    el.ytPlayerFrame.removeAttribute("src");
  }
}

function updateAudioButtons() {
  const enabled = SoundEngine.isEnabled();
  const playing = SoundEngine.isPlaying();
  if (el.soundToggleBtn) {
    el.soundToggleBtn.textContent = enabled ? "Suara: On" : "Suara: Off";
    el.soundToggleBtn.classList.toggle("is-active", enabled);
  }
  if (el.playPauseBtn) {
    el.playPauseBtn.textContent = playing ? "Jeda" : "Putar";
    el.playPauseBtn.classList.toggle("is-active", playing);
  }
}

SoundEngine.onStateChange(updateAudioButtons);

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
    if (target && target.closest("#soundToggleBtn, #musicModeBtn, #playPauseBtn")) {
      removeFirstInteractionListeners();
      return;
    }
    removeFirstInteractionListeners();
    if (!SoundEngine.isEnabled() || SoundEngine.isPaused()) return;
    if (el.ytMusicPanel && !el.ytMusicPanel.classList.contains("is-hidden")) return;

    state.audioActivated = true;
    SoundEngine.setPausedByUser(false).finally(updateAudioButtons);
  };

  const events = ["pointerdown", "click", "keydown"];
  events.forEach((evt) => document.addEventListener(evt, onFirstInteraction, { passive: true }));

  firstInteractionCleanup = () => {
    events.forEach((evt) => document.removeEventListener(evt, onFirstInteraction));
  };
}

/* ==========================================================================
   EVENT LISTENERS
   ========================================================================== */
if (el.startStoryBtn) {
  el.startStoryBtn.addEventListener("click", () => {
    goToScene(1);
  });
}

if (el.replayBtn) {
  el.replayBtn.addEventListener("click", () => {
    goToScene(0);
  });
}

el.progressSegs.forEach((seg, idx) => {
  seg.addEventListener("click", () => {
    goToScene(idx);
  });
});

if (el.footerPrevBtn) {
  el.footerPrevBtn.addEventListener("click", () => goToScene(state.currentScene - 1));
}

if (el.footerNextBtn) {
  el.footerNextBtn.addEventListener("click", () => {
    goToScene(state.currentScene + 1);
  });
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
        state.audioActivated = true;
        SoundEngine.startMusic().finally(updateAudioButtons);
      }
    }
  });
}

if (el.closeYtPanelBtn) {
  el.closeYtPanelBtn.addEventListener("click", () => {
    closeYtMusicPanel(true);
    if (SoundEngine.isEnabled() && !SoundEngine.isPaused()) {
      state.audioActivated = true;
      SoundEngine.startMusic().finally(updateAudioButtons);
    }
  });
}

if (el.retryLocalAudioBtn) {
  el.retryLocalAudioBtn.addEventListener("click", () => {
    removeFirstInteractionListeners();
    closeYtMusicPanel(true);
    state.audioActivated = true;
    SoundEngine.setEnabled(true).finally(updateAudioButtons);
  });
}

if (el.playPauseBtn) {
  el.playPauseBtn.addEventListener("click", () => {
    removeFirstInteractionListeners();
    state.audioActivated = true;
    if (!SoundEngine.isEnabled()) {
      SoundEngine.setEnabled(true).finally(updateAudioButtons);
    } else if (SoundEngine.isPlaying()) {
      SoundEngine.setPausedByUser(true).finally(updateAudioButtons);
    } else {
      SoundEngine.setPausedByUser(false).finally(updateAudioButtons);
    }
  });
}

if (el.soundToggleBtn) {
  el.soundToggleBtn.addEventListener("click", () => {
    removeFirstInteractionListeners();
    state.audioActivated = true;
    SoundEngine.setEnabled(!SoundEngine.isEnabled()).finally(updateAudioButtons);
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
  updateAudioButtons();

  const started = await SoundEngine.startMusic();
  if (started || SoundEngine.isPlaying()) {
    state.audioActivated = true;
    updateAudioButtons();
  } else {
    attachFirstInteractionAudioUnlock();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootApp, { once: true });
} else {
  bootApp();
}
