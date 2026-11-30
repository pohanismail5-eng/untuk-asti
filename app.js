/* ==========================================================================
   CONFIG & CLIENT-SIDE ENCRYPTION (AES-256 via CryptoJS)
   --------------------------------------------------------------------------
   Cara ganti isi rahasia milikmu sendiri sebelum deploy ke GitHub Pages:
   1. Buka index.html di browser -> klik kanan -> Inspect -> tab Console.
   2. Jalankan: generateEncryptedData() untuk melihat template & petunjuk lengkap,
      lalu panggil generateEncryptedData(dataKamu, "passcodeBaru", "jawabanVerifikasi").
   3. Copy hasil `verifyAnswerHash` & `encryptedPayload` ke bagian SECURITY di bawah.
   ========================================================================== */

const CONFIG = {
  // Pengaturan tampilan publik (aman dilihat sebelum vault dibuka)
  targetName: "Asti Dewi Amanda",
  senderName: "Ismail Qori Pohan",
  senderWhatsapp: "6285323085893",
  targetWhatsapp: "6285135287748",
  specialDate: "2026-11-28T09:00:00",
  uptimeLabel: "Durasi sejak pertemuan pertama (28 November 2026)",
  hint: "Clue: Tanggal pertama ketemu, nyetir traktor, dan malamnya nangis di bioskop karena inget orang tua (DDMMYYYY). Tempat nangisnya di mana?",
  youtubeUrl: "https://youtu.be/pYmnkZPQs3E?si=qPFbu65d49slEyMN",
  youtubeVideoId: "pYmnkZPQs3E",
  musicSrc: "./music.mp3", // Prioritas utama file audio lokal music.mp3 di folder proyek

  // Properti kompatibilitas UI lock screen
  vaultRecipientNickname: "Asti Dewi Amanda",
  passcodeHint: "Clue: Tanggal pertama ketemu, nyetir traktor, dan malamnya nangis di bioskop karena inget orang tua (DDMMYYYY).",
  verifyQuestion: "Tempat nangisnya di mana?",
  verifyHint: "Clue: Tanggal pertama ketemu, nyetir traktor, dan malamnya nangis di bioskop karena inget orang tua (DDMMYYYY). Tempat nangisnya di mana?",

  // Navigasi tenang: mode manual aktif secara default; jika mode Auto dinyalakan, ritmenya pelan (ms)
  sceneDurationsMs: [18000, 22000, 18000, 22000, 0],

  // 5 node bernomor untuk Scene 2 (teks pujian tersimpan terenkripsi di encryptedPayload)
  bubbleStyles: [
    { emoji: "01", label: "01", color: "#E2A596" },
    { emoji: "02", label: "02", color: "#D8B4A0" },
    { emoji: "03", label: "03", color: "#E2A596" },
    { emoji: "04", label: "04", color: "#D8B4A0" },
    { emoji: "05", label: "05", color: "#E2A596" }
  ]
};

// Hash jawaban verifikasi (SHA-256) & data rahasia terenkripsi AES-256.
const SECURITY = {
  verifyAnswerHash: "5af31aab28005370748a64c68a0e6cd48fe949b5fe0be80a1015e29ab5bb7e3a",
  encryptedPayload:
    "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"
};

/* ==========================================================================
   CONSOLE HELPER FOR CREATOR: generateEncryptedData()
   ========================================================================== */
function normalizeAnswer(str) {
  return String(str || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function hashVerificationAnswer(answer) {
  return CryptoJS.SHA256("vault-verify::" + normalizeAnswer(answer)).toString();
}

window.generateEncryptedData = function generateEncryptedData(customData, passcode, verifyAnswer) {
  if (typeof CryptoJS === "undefined") {
    console.error("CryptoJS belum termuat. Pastikan koneksi internet aktif saat membuka halaman.");
    return null;
  }

  const templateData = {
    recipientName: CONFIG.targetName,
    senderName: CONFIG.senderName,
    whatsappNumber: CONFIG.senderWhatsapp,
    senderWhatsappNumber: CONFIG.senderWhatsapp,
    recipientWhatsappNumber: CONFIG.targetWhatsapp,
    specialDate: CONFIG.specialDate,
    introNote: "Akses berhasil dibuka...",
    compliments: [
      "Pujian 1...",
      "Pujian 2...",
      "Pujian 3...",
      "Pujian 4...",
      "Pujian 5..."
    ],
    vouchers: [
      {
        id: "voucher-1",
        icon: "01",
        title: "Judul Voucher 1",
        desc: "Deskripsi Voucher 1",
        tag: "PASS-01",
        waText: "Pesan WA klaim voucher 1"
      }
    ],
    secretLetter: "Isi surat rahasia...",
    finaleQuestion: "Pertanyaan penutup...",
    waReplyYesText: "Pesan balasan WhatsApp..."
  };

  if (!customData || !passcode || !verifyAnswer) {
    console.log("Gunakan: generateEncryptedData(dataObj, passcode, verifyAnswer)");
    return templateData;
  }

  const verifyAnswerHash = hashVerificationAnswer(verifyAnswer);
  const encryptedPayload = CryptoJS.AES.encrypt(
    JSON.stringify(customData),
    String(passcode)
  ).toString();

  const outputSnippet =
`const SECURITY = {
  verifyAnswerHash: "${verifyAnswerHash}",
  encryptedPayload: "${encryptedPayload}"
};`;

  console.log(outputSnippet);
  return { verifyAnswerHash, encryptedPayload, snippet: outputSnippet };
};

/* ==========================================================================
   WEB AUDIO ENGINE (Prioritas music.mp3 + Gentle Music-Box Fallback)
   ========================================================================== */
const SoundEngine = (() => {
  let ctx = null;
  let enabled = true;
  let synthLoopTimer = null;
  let usingMp3 = false;
  let localAudioFailed = false;
  let noteStep = 0;

  const bgMusicEl = document.getElementById("bgMusic");
  const audioStatusEl = document.getElementById("audioSourceStatus");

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
      if (enabled && state.unlockedData) {
        startMusicBoxFallback();
      }
    });
    bgMusicEl.addEventListener("canplay", () => {
      localAudioFailed = false;
    });
  }

  function updateAudioStatus(text) {
    if (audioStatusEl) audioStatusEl.textContent = text;
  }

  // Soft low-volume music-box progression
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

  function playTone(freq, duration = 0.14, type = "sine", gainVal = 0.045, delay = 0) {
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
    if (synthLoopTimer || !enabled || usingMp3) return;
    ensureContext();
    synthLoopTimer = setInterval(() => {
      if (!enabled || usingMp3) return;
      const hz = melodyHz[noteStep % melodyHz.length];
      playTone(hz, 0.7, "sine", 0.022);
      noteStep += 1;
    }, 680);
  }

  function stopMusicBoxFallback() {
    if (synthLoopTimer) {
      clearInterval(synthLoopTimer);
      synthLoopTimer = null;
    }
  }

  async function startMusic() {
    if (!enabled) return;
    if (bgMusicEl && !localAudioFailed && bgMusicEl.error === null) {
      try {
        await bgMusicEl.play();
        usingMp3 = true;
        stopMusicBoxFallback();
        updateAudioStatus("AUDIO // Memutar music.mp3");
        return;
      } catch {
        // Autoplay ditunda browser atau music.mp3 belum siap -> fallback lembut
      }
    }
    usingMp3 = false;
    updateAudioStatus("AUDIO // Synth lembut aktif (atau buka YouTube)");
    startMusicBoxFallback();
  }

  function pauseMusic() {
    if (bgMusicEl) bgMusicEl.pause();
    stopMusicBoxFallback();
  }

  function setEnabled(nextState) {
    enabled = nextState;
    if (enabled) {
      startMusic();
    } else {
      pauseMusic();
      updateAudioStatus("AUDIO // Suara dimatikan");
    }
    return enabled;
  }

  return {
    isEnabled: () => enabled,
    isPlayingMp3: () => usingMp3 && bgMusicEl && !bgMusicEl.paused,
    setEnabled,
    startMusic,
    pauseMusic,
    updateAudioStatus,
    playUnlock() {
      [440.0, 523.25, 659.25].forEach((f, i) => playTone(f, 0.25, "sine", 0.04, i * 0.09));
    },
    playPop() {
      playTone(587.33, 0.1, "sine", 0.035, 0);
    },
    playHeart() {
      playTone(523.25, 0.16, "sine", 0.04, 0);
      playTone(659.25, 0.2, "sine", 0.035, 0.08);
    },
    playCelebrate() {
      [440.0, 523.25, 659.25, 783.99].forEach((f, i) =>
        playTone(f, 0.3, "sine", 0.04, i * 0.1)
      );
    }
  };
})();

/* ==========================================================================
   APPLICATION STATE & DOM REFERENCES
   ========================================================================== */
const state = {
  unlockedData: null,
  currentScene: 0,
  isPlaying: false, // Default: mode baca manual yang tenang
  sceneElapsedMs: 0,
  lastTickTs: 0,
  rafId: null,
  uptimeIntervalId: null,
  poppedCount: 0,
  openedNoteIndexes: new Set(),
  kangenCount: 0,
  celebrated: false,
  selectedVoucher: null
};

const el = {
  vaultScreen: document.getElementById("vaultScreen"),
  storyScreen: document.getElementById("storyScreen"),
  vaultRecipientBadge: document.getElementById("vaultRecipientBadge"),
  vaultSenderBadge: document.getElementById("vaultSenderBadge"),
  passcodeHint: document.getElementById("passcodeHint"),
  verifyQuestionText: document.getElementById("verifyQuestionText"),
  verifyHint: document.getElementById("verifyHint"),
  vaultForm: document.getElementById("vaultForm"),
  vaultCard: document.querySelector(".vault-card"),
  passcodeInput: document.getElementById("passcodeInput"),
  verifyAnswerInput: document.getElementById("verifyAnswerInput"),
  togglePasscodeBtn: document.getElementById("togglePasscodeBtn"),
  vaultError: document.getElementById("vaultError"),
  vaultMascotBubble: document.getElementById("vaultMascotBubble"),

  progressSegs: Array.from(document.querySelectorAll(".progress-seg")),
  scenes: Array.from(document.querySelectorAll(".scene")),
  hudStoryTitle: document.getElementById("hudStoryTitle"),
  hudStatusText: document.getElementById("hudStatusText"),
  sceneCounter: document.getElementById("sceneCounter"),
  musicModeBtn: document.getElementById("musicModeBtn"),
  playPauseBtn: document.getElementById("playPauseBtn"),
  soundToggleBtn: document.getElementById("soundToggleBtn"),
  relockBtn: document.getElementById("relockBtn"),
  ytMusicPanel: document.getElementById("ytMusicPanel"),
  ytPlayerFrame: document.getElementById("ytPlayerFrame"),
  ytExternalLink: document.getElementById("ytExternalLink"),
  closeYtPanelBtn: document.getElementById("closeYtPanelBtn"),
  retryLocalAudioBtn: document.getElementById("retryLocalAudioBtn"),
  tapPrev: document.getElementById("tapPrev"),
  tapNext: document.getElementById("tapNext"),
  footerPrevBtn: document.getElementById("footerPrevBtn"),
  footerNextBtn: document.getElementById("footerNextBtn"),
  footerHint: document.getElementById("footerHint"),

  mochiMascot: document.getElementById("mochiMascot"),
  mascotBubble: document.getElementById("mascotBubble"),
  particleLayer: document.getElementById("particleLayer"),
  confettiCanvas: document.getElementById("confettiCanvas"),

  // Scene 1
  scene1Greeting: document.getElementById("scene1Greeting"),
  uptimeLabel: document.getElementById("uptimeLabel"),
  uptimeDays: document.getElementById("uptimeDays"),
  uptimeHours: document.getElementById("uptimeHours"),
  uptimeMinutes: document.getElementById("uptimeMinutes"),
  uptimeSeconds: document.getElementById("uptimeSeconds"),
  introNoteCard: document.getElementById("introNoteCard"),

  // Scene 2
  bubblesArena: document.getElementById("bubblesArena"),
  bubbleProgress: document.getElementById("bubbleProgress"),
  complimentReveal: document.getElementById("complimentReveal"),
  complimentText: document.getElementById("complimentText"),

  // Scene 3
  meterKangen: document.getElementById("meterKangen"),
  meterSanity: document.getElementById("meterSanity"),
  sendKangenBtn: document.getElementById("sendKangenBtn"),
  kangenCounter: document.getElementById("kangenCounter"),

  // Scene 4
  vouchersList: document.getElementById("vouchersList"),
  voucherClaimBox: document.getElementById("voucherClaimBox"),
  voucherPreviewText: document.getElementById("voucherPreviewText"),
  voucherWaBtn: document.getElementById("voucherWaBtn"),

  // Scene 5
  secretLetterText: document.getElementById("secretLetterText"),
  finaleQuestionText: document.getElementById("finaleQuestionText"),
  finaleArena: document.getElementById("finaleArena"),
  btnYes: document.getElementById("btnYes"),
  btnNo: document.getElementById("btnNo"),
  finaleCelebrated: document.getElementById("finaleCelebrated"),
  finaleBannerText: document.getElementById("finaleBannerText"),
  finaleWaBtn: document.getElementById("finaleWaBtn"),
  finaleWaLabel: document.getElementById("finaleWaLabel")
};

/* ==========================================================================
   1. INITIALIZE VAULT SCREEN
   ========================================================================== */
function initVaultUI() {
  el.vaultRecipientBadge.textContent = CONFIG.targetName || CONFIG.vaultRecipientNickname;
  if (el.vaultSenderBadge) el.vaultSenderBadge.textContent = CONFIG.senderName;
  el.passcodeHint.textContent = CONFIG.passcodeHint;
  el.verifyQuestionText.textContent = CONFIG.verifyQuestion;
  el.verifyHint.textContent = CONFIG.hint || CONFIG.verifyHint;
  if (el.uptimeLabel) el.uptimeLabel.textContent = CONFIG.uptimeLabel;
  if (el.ytExternalLink) el.ytExternalLink.href = CONFIG.youtubeUrl;
}

el.togglePasscodeBtn.addEventListener("click", () => {
  const isPass = el.passcodeInput.type === "password";
  el.passcodeInput.type = isPass ? "text" : "password";
  el.togglePasscodeBtn.textContent = isPass ? "Tutup" : "Lihat";
});

function triggerVaultError(msg, statusMsg) {
  el.vaultError.textContent = msg;
  el.vaultMascotBubble.textContent = statusMsg;
  el.vaultCard.classList.remove("shake");
  void el.vaultCard.offsetWidth;
  el.vaultCard.classList.add("shake");
}

el.vaultForm.addEventListener("submit", (e) => {
  e.preventDefault();
  el.vaultError.textContent = "";

  if (typeof CryptoJS === "undefined") {
    triggerVaultError("Library CryptoJS gagal dimuat. Cek koneksi internetmu.", "Koneksi belum tersedia.");
    return;
  }

  const passcode = el.passcodeInput.value.trim();
  const answer = el.verifyAnswerInput.value;

  if (hashVerificationAnswer(answer) !== SECURITY.verifyAnswerHash) {
    triggerVaultError(
      "Jawaban verifikasi belum sesuai. Coba ingat kembali malam itu.",
      "Verifikasi belum cocok."
    );
    return;
  }

  try {
    const bytes = CryptoJS.AES.decrypt(SECURITY.encryptedPayload, passcode);
    const decryptedText = bytes.toString(CryptoJS.enc.Utf8);
    if (!decryptedText) throw new Error("Empty decryption");

    const parsed = JSON.parse(decryptedText);
    if (!parsed || !parsed.recipientName) throw new Error("Invalid payload");

    state.unlockedData = parsed;
    openStoryDashboard();
  } catch {
    triggerVaultError(
      "Passcode belum sesuai. Arsip tetap terkunci aman.",
      "Passcode belum tepat."
    );
  }
});

/* ==========================================================================
   2. OPEN & HYDRATE STORY DASHBOARD
   ========================================================================== */
function openStoryDashboard() {
  SoundEngine.playUnlock();
  SoundEngine.startMusic();

  if (el.ytExternalLink) el.ytExternalLink.href = CONFIG.youtubeUrl;
  closeYtMusicPanel(true);

  hydrateScenesWithSecretData(state.unlockedData);

  el.vaultScreen.classList.add("is-hidden");
  el.storyScreen.classList.remove("is-hidden");

  state.isPlaying = false;
  state.celebrated = false;
  state.kangenCount = 0;
  state.selectedVoucher = null;
  el.kangenCounter.textContent = "Sinyal terkirim: 0x";

  goToScene(0);
  startStoryLoop();
}

function relockVault() {
  stopStoryLoop();
  clearInterval(state.uptimeIntervalId);
  SoundEngine.pauseMusic();
  closeYtMusicPanel(true);

  state.unlockedData = null;
  state.selectedVoucher = null;
  el.passcodeInput.value = "";
  el.verifyAnswerInput.value = "";
  el.vaultError.textContent = "";
  el.vaultMascotBubble.textContent = "Arsip kembali dikunci dengan aman.";

  el.storyScreen.classList.add("is-hidden");
  el.vaultScreen.classList.remove("is-hidden");
}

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
}

function closeYtMusicPanel(unloadIframe = false) {
  if (!el.ytMusicPanel) return;
  el.ytMusicPanel.classList.add("is-hidden");
  if (el.musicModeBtn) el.musicModeBtn.classList.remove("is-active");
  if (unloadIframe && el.ytPlayerFrame) {
    el.ytPlayerFrame.removeAttribute("src");
  }
}

function buildWhatsAppUrl(waNumber, messageText) {
  const cleanWa = sanitizeWaNumber(waNumber);
  return `https://wa.me/${cleanWa}?text=${encodeURIComponent(messageText)}`;
}

function updateFinaleWaLink(data, declined = false) {
  if (!data || !el.finaleWaBtn) return;
  const senderLabel = data.senderName || CONFIG.senderName;
  const targetLabel = data.recipientName || CONFIG.targetName;
  const targetPhone = data.recipientWhatsappNumber || CONFIG.targetWhatsapp;
  const voucherPart = state.selectedVoucher
    ? `\n\nVoucher yang aku pilih: ${state.selectedVoucher.title} (${state.selectedVoucher.desc}).`
    : "";

  const message = declined
    ? `Halo ${senderLabel} (+62 853-2308-5893), ini ${targetLabel} (${targetPhone}). Aku sudah baca pesannya, nanti aku kabari lagi kalau waktunya sudah pas.${voucherPart}`
    : `${data.waReplyYesText}${voucherPart}`;

  el.finaleWaBtn.href = buildWhatsAppUrl(data.whatsappNumber || CONFIG.senderWhatsapp, message);
}

function hydrateScenesWithSecretData(data) {
  el.hudStoryTitle.textContent = `Untuk ${data.recipientName}`;

  // Scene 1
  el.scene1Greeting.textContent = `Halo ${data.recipientName}, terima kasih sudah membuka halaman ini.`;
  el.introNoteCard.textContent = data.introNote;
  if (el.uptimeLabel) el.uptimeLabel.textContent = CONFIG.uptimeLabel;
  startLiveUptime(data.specialDate || CONFIG.specialDate);

  // Scene 2: 5 Field Notes
  renderBubbles(data.compliments || []);

  // Scene 4: 3 Private Passes
  renderVouchers(data.vouchers || [], data.whatsappNumber || CONFIG.senderWhatsapp, data);

  // Scene 5: Secret letter & calm finale
  el.secretLetterText.textContent = data.secretLetter;
  el.finaleQuestionText.textContent = data.finaleQuestion;
  el.finaleWaLabel.textContent = `Kirim Pesan ke WhatsApp ${data.senderName || CONFIG.senderName}`;

  updateFinaleWaLink(data, false);

  el.finaleArena.classList.remove("is-hidden");
  el.finaleCelebrated.classList.add("is-hidden");
  if (el.finaleBannerText) {
    el.finaleBannerText.textContent = "Terima kasih sudah membaca sampai akhir.";
  }
}

function sanitizeWaNumber(num) {
  let digits = String(num || "").replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "62" + digits.slice(1);
  return digits;
}

/* ==========================================================================
   3. CALM STATUS CONTROLLER
   ========================================================================== */
function setMascot(mood, message) {
  if (el.mochiMascot) el.mochiMascot.setAttribute("data-mood", mood);
  if (message && el.mascotBubble) {
    el.mascotBubble.textContent = message;
  }
}

/* ==========================================================================
   4. CALM STORY NAVIGATION ENGINE (Manual-First, Optional Auto Mode)
   ========================================================================== */
function goToScene(index) {
  const total = el.scenes.length;
  const clamped = Math.max(0, Math.min(total - 1, index));
  state.currentScene = clamped;
  state.sceneElapsedMs = 0;

  el.scenes.forEach((sc, idx) => {
    sc.classList.toggle("is-active", idx === clamped);
  });

  el.progressSegs.forEach((seg, idx) => {
    const fill = seg.querySelector(".progress-fill");
    seg.classList.toggle("is-done", idx < clamped);
    seg.classList.toggle("is-current", idx === clamped);
    if (fill) {
      fill.style.width = idx <= clamped ? "100%" : "0%";
    }
  });

  el.footerPrevBtn.disabled = clamped === 0;
  el.footerNextBtn.disabled = clamped === total - 1;

  onEnterScene(clamped);
  updateHudStatus();
}

function onEnterScene(idx) {
  switch (idx) {
    case 0:
      setMascot("calm", "01 • Meninjau waktu sejak 28 November 2026.");
      break;
    case 1:
      setMascot("calm", "02 • Ketuk nomor 01–05 untuk membaca setiap catatan.");
      break;
    case 2:
      setMascot("calm", "03 • Indikator perhatian yang tenang dan konsisten.");
      el.meterKangen.style.width = "0%";
      el.meterSanity.style.width = "0%";
      setTimeout(() => {
        el.meterKangen.style.width = "99.9%";
        el.meterSanity.style.width = "88%";
      }, 120);
      break;
    case 3:
      setMascot("calm", "04 • Pilih satu voucher kapan pun kamu mau.");
      break;
    case 4:
      setMascot(
        "calm",
        state.celebrated
          ? "05 • Terima kasih sudah meluangkan waktu membaca."
          : "05 • Tidak perlu terburu-buru, jawab dengan tenang."
      );
      break;
  }
}

function updateHudStatus() {
  const idx = state.currentScene;
  const stepStr = `${String(idx + 1).padStart(2, "0")}/05`;
  const duration = CONFIG.sceneDurationsMs[idx];
  const modeLabel = state.isPlaying && duration > 0 ? "Auto Pelan" : "Mode Tenang";

  if (el.sceneCounter) el.sceneCounter.textContent = stepStr;
  el.hudStatusText.textContent = `${modeLabel} • ${stepStr}`;
  el.playPauseBtn.textContent = state.isPlaying ? "Auto" : "Manual";
  el.playPauseBtn.classList.toggle("is-active", state.isPlaying);
  el.footerHint.textContent = `Navigasi santai • ${String(idx + 1).padStart(2, "0")} / 05`;
}

function startStoryLoop() {
  stopStoryLoop();
  state.lastTickTs = performance.now();

  const frame = (now) => {
    const dt = now - state.lastTickTs;
    state.lastTickTs = now;

    const duration = CONFIG.sceneDurationsMs[state.currentScene];
    const activeFill = el.progressSegs[state.currentScene]?.querySelector(".progress-fill");

    if (state.isPlaying && duration > 0) {
      state.sceneElapsedMs += dt;
      const ratio = Math.min(1, state.sceneElapsedMs / duration);
      if (activeFill) activeFill.style.width = `${(ratio * 100).toFixed(2)}%`;

      if (state.sceneElapsedMs >= duration && state.currentScene < el.scenes.length - 1) {
        goToScene(state.currentScene + 1);
      }
    } else if (activeFill) {
      activeFill.style.width = "100%";
    }

    state.rafId = requestAnimationFrame(frame);
  };

  state.rafId = requestAnimationFrame(frame);
}

function stopStoryLoop() {
  if (state.rafId) {
    cancelAnimationFrame(state.rafId);
    state.rafId = null;
  }
}

function togglePlayPause(forceState) {
  state.isPlaying = typeof forceState === "boolean" ? forceState : !state.isPlaying;
  state.sceneElapsedMs = 0;
  updateHudStatus();
}

// HUD & Footer Navigation Listeners
if (el.musicModeBtn) {
  el.musicModeBtn.addEventListener("click", () => {
    const isHidden = el.ytMusicPanel && el.ytMusicPanel.classList.contains("is-hidden");
    if (isHidden) {
      openYtMusicPanel();
    } else {
      closeYtMusicPanel(true);
      if (SoundEngine.isEnabled()) SoundEngine.startMusic();
    }
  });
}
if (el.closeYtPanelBtn) {
  el.closeYtPanelBtn.addEventListener("click", () => {
    closeYtMusicPanel(true);
    if (SoundEngine.isEnabled()) SoundEngine.startMusic();
  });
}
if (el.retryLocalAudioBtn) {
  el.retryLocalAudioBtn.addEventListener("click", () => {
    closeYtMusicPanel(true);
    if (!SoundEngine.isEnabled()) {
      SoundEngine.setEnabled(true);
      el.soundToggleBtn.textContent = "🔊";
    } else {
      SoundEngine.startMusic();
    }
  });
}

el.playPauseBtn.addEventListener("click", () => togglePlayPause());
el.soundToggleBtn.addEventListener("click", () => {
  const next = SoundEngine.setEnabled(!SoundEngine.isEnabled());
  el.soundToggleBtn.textContent = next ? "🔊" : "🔇";
});
el.relockBtn.addEventListener("click", relockVault);

el.progressSegs.forEach((seg, idx) => {
  seg.addEventListener("click", () => goToScene(idx));
});
el.footerPrevBtn.addEventListener("click", () => goToScene(state.currentScene - 1));
el.footerNextBtn.addEventListener("click", () => goToScene(state.currentScene + 1));

// Pastikan music.mp3 mulai saat interaksi pertama jika autoplay tertahan
document.addEventListener("pointerdown", () => {
  if (
    state.unlockedData &&
    SoundEngine.isEnabled() &&
    !SoundEngine.isPlayingMp3() &&
    el.ytMusicPanel &&
    el.ytMusicPanel.classList.contains("is-hidden")
  ) {
    SoundEngine.startMusic();
  }
});

/* ==========================================================================
   5. SCENE 1: LIVE UPTIME COUNTER
   ========================================================================== */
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

    el.uptimeDays.textContent = String(days).padStart(2, "0");
    el.uptimeHours.textContent = String(hours).padStart(2, "0");
    el.uptimeMinutes.textContent = String(minutes).padStart(2, "0");
    el.uptimeSeconds.textContent = String(seconds).padStart(2, "0");
  };

  update();
  state.uptimeIntervalId = setInterval(update, 1000);
}

/* ==========================================================================
   6. SCENE 2: 5 FIELD NOTES (Calm Selectable Compliment Nodes)
   ========================================================================== */
function renderBubbles(compliments) {
  state.poppedCount = 0;
  state.openedNoteIndexes = new Set();
  const total = Math.min(5, compliments.length);
  el.bubbleProgress.textContent = `0 / ${total}`;
  el.complimentText.textContent = "Pilih salah satu catatan di atas.";
  el.bubblesArena.innerHTML = "";

  compliments.slice(0, 5).forEach((text, i) => {
    const style = CONFIG.bubbleStyles[i % CONFIG.bubbleStyles.length];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "love-bubble";
    btn.innerHTML = `${style.emoji}<span>${style.label}</span>`;
    btn.setAttribute("aria-label", `Baca catatan ${i + 1}`);

    btn.addEventListener("click", () => {
      if (!state.openedNoteIndexes.has(i)) {
        state.openedNoteIndexes.add(i);
        state.poppedCount = state.openedNoteIndexes.size;
      }
      btn.classList.add("is-popped");
      state.sceneElapsedMs = 0;

      SoundEngine.playPop();

      el.bubbleProgress.textContent = `${state.poppedCount} / ${total}`;
      el.complimentText.textContent = `"${text}"`;
      el.complimentReveal.classList.remove("pop-update");
      void el.complimentReveal.offsetWidth;
      el.complimentReveal.classList.add("pop-update");

      if (state.poppedCount >= total) {
        setMascot("calm", "02 • Semua lima catatan sudah terbuka.");
      } else {
        setMascot("calm", `02 • Catatan ${style.label} terbuka (${state.poppedCount}/${total}).`);
      }
    });

    el.bubblesArena.appendChild(btn);
  });
}

/* ==========================================================================
   7. SCENE 3: CALM SIGNAL FEEDBACK
   ========================================================================== */
function spawnParticles(symbols, count = 4) {
  const safeCount = Math.min(4, count);
  for (let i = 0; i < safeCount; i += 1) {
    const span = document.createElement("span");
    span.className = "floating-particle";
    span.textContent = symbols[i % symbols.length];
    span.style.left = `${24 + Math.random() * 52}%`;
    span.style.setProperty("--dur", `${(1.8 + Math.random() * 0.6).toFixed(2)}s`);
    span.style.animationDelay = `${(i * 0.12).toFixed(2)}s`;

    el.particleLayer.appendChild(span);
    span.addEventListener("animationend", () => span.remove());
  }
}

el.sendKangenBtn.addEventListener("click", () => {
  state.kangenCount += 1;
  state.sceneElapsedMs = 0;
  el.kangenCounter.textContent = `Sinyal terkirim: ${state.kangenCount}x`;

  SoundEngine.playHeart();
  spawnParticles(["✦", "·", "✧"], 3);

  const calmMsgs = [
    "03 • Sinyal diterima dengan tenang.",
    "03 • Perhatian tercatat tanpa berlebihan.",
    "03 • Konsisten sejak 28 November 2026."
  ];
  setMascot("calm", calmMsgs[(state.kangenCount - 1) % calmMsgs.length]);
});

/* ==========================================================================
   8. SCENE 4: PRIVATE PASSES / VOUCHERS
   ========================================================================== */
function renderVouchers(vouchers, waNumber, data) {
  el.vouchersList.innerHTML = "";
  el.voucherClaimBox.classList.add("is-hidden");

  vouchers.forEach((v, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "voucher-card";
    card.innerHTML = `
      <div class="voucher-icon">${v.icon || String(idx + 1).padStart(2, "0")}</div>
      <div class="voucher-info">
        <div class="voucher-title">${v.title}</div>
        <div class="voucher-desc">${v.desc}</div>
        <span class="voucher-tag">${v.tag}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      document.querySelectorAll(".voucher-card").forEach((c) => c.classList.remove("is-selected"));
      card.classList.add("is-selected");
      state.sceneElapsedMs = 0;
      state.selectedVoucher = v;

      SoundEngine.playPop();

      const messageText =
        v.waText ||
        `Halo ${data?.senderName || CONFIG.senderName} (+62 853-2308-5893), ini ${data?.recipientName || CONFIG.targetName}. Aku mau klaim ${v.title} (${v.desc}).`;
      el.voucherPreviewText.textContent = `Pratinjau pesan: "${messageText}"`;
      el.voucherWaBtn.href = buildWhatsAppUrl(waNumber, messageText);
      el.voucherClaimBox.classList.remove("is-hidden");

      updateFinaleWaLink(data || state.unlockedData, false);
      setMascot("calm", `04 • ${v.title} siap dikirim via WhatsApp.`);
    });

    el.vouchersList.appendChild(card);
  });
}

/* ==========================================================================
   9. SCENE 5: CALM FINALE RESPONSE
   ========================================================================== */
el.btnNo.addEventListener("click", () => {
  state.celebrated = true;
  SoundEngine.playPop();

  updateFinaleWaLink(state.unlockedData, true);
  if (el.finaleBannerText) {
    el.finaleBannerText.textContent =
      "Nggak apa-apa, pelan-pelan aja. Kabari Ismail kapan pun waktunya sudah pas.";
  }

  el.finaleArena.classList.add("is-hidden");
  el.finaleCelebrated.classList.remove("is-hidden");
  setMascot("calm", "05 • Tidak ada paksaan—kabari kapan pun kamu siap.");
});

el.btnYes.addEventListener("click", () => {
  state.celebrated = true;
  SoundEngine.playCelebrate();
  spawnParticles(["✦", "✧"], 3);

  updateFinaleWaLink(state.unlockedData, false);
  if (el.finaleBannerText) {
    el.finaleBannerText.textContent =
      "Terima kasih, Asti Dewi Amanda. Silakan lanjutkan via WhatsApp ke Ismail Qori Pohan.";
  }

  el.finaleArena.classList.add("is-hidden");
  el.finaleCelebrated.classList.remove("is-hidden");
  setMascot("calm", "05 • Terima kasih sudah membaca dengan tenang.");
});

/* ==========================================================================
   BOOT
   ========================================================================== */
initVaultUI();
