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

  // Properti UI lock screen
  vaultRecipientNickname: "Asti Dewi Amanda",
  passcodeHint: "Clue: Tanggal pertama ketemu, nyetir traktor, dan malamnya nangis di bioskop karena inget orang tua (DDMMYYYY).",
  verifyQuestion: "Tempat nangisnya di mana?",
  verifyHint: "Clue: Tanggal pertama ketemu, nyetir traktor, dan malamnya nangis di bioskop karena inget orang tua (DDMMYYYY). Tempat nangisnya di mana?",

  // Tidak ada auto-advance: setiap bagian menunggu interaksi sadar pengguna
  sceneDurationsMs: [0, 0, 0, 0, 0],

  // 5 node bernomor untuk Scene 2 (teks pujian tersimpan terenkripsi di encryptedPayload)
  bubbleStyles: [
    { emoji: "[01]", label: "01", color: "#E2A596" },
    { emoji: "[02]", label: "02", color: "#E2A596" },
    { emoji: "[03]", label: "03", color: "#E2A596" },
    { emoji: "[04]", label: "04", color: "#E2A596" },
    { emoji: "[05]", label: "05", color: "#E2A596" }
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
    finaleOptions: [
      "Makan malam di tempat rahasia",
      "Ngobrol santai berdua dulu",
      "Nanti kita atur waktunya"
    ],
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
  let musicPausedByUser = false;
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
      if (enabled && !musicPausedByUser && state.unlockedData) {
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

  function playTone(freq, duration = 0.14, type = "sine", gainVal = 0.04, delay = 0) {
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
    if (synthLoopTimer || !enabled || musicPausedByUser || usingMp3) return;
    ensureContext();
    synthLoopTimer = setInterval(() => {
      if (!enabled || musicPausedByUser || usingMp3) return;
      const hz = melodyHz[noteStep % melodyHz.length];
      playTone(hz, 0.7, "sine", 0.02);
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
    if (!enabled || musicPausedByUser) return;
    if (bgMusicEl && !localAudioFailed && bgMusicEl.error === null) {
      try {
        await bgMusicEl.play();
        usingMp3 = true;
        stopMusicBoxFallback();
        updateAudioStatus("AUDIO // Memutar music.mp3");
        return;
      } catch {
        // Autoplay tertunda atau music.mp3 belum siap -> fallback lembut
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

  function setMusicPausedByUser(paused) {
    musicPausedByUser = paused;
    if (musicPausedByUser) {
      pauseMusic();
      updateAudioStatus("AUDIO // Musik dijeda");
    } else if (enabled) {
      startMusic();
    }
    return !musicPausedByUser;
  }

  function setEnabled(nextState) {
    enabled = nextState;
    if (enabled) {
      musicPausedByUser = false;
      startMusic();
    } else {
      pauseMusic();
      updateAudioStatus("AUDIO // Suara dimatikan");
    }
    return enabled;
  }

  return {
    isEnabled: () => enabled,
    isMusicPaused: () => musicPausedByUser,
    isPlayingMp3: () => usingMp3 && bgMusicEl && !bgMusicEl.paused,
    setEnabled,
    setMusicPausedByUser,
    startMusic,
    pauseMusic,
    updateAudioStatus,
    playUnlock() {
      [440.0, 523.25, 659.25].forEach((f, i) => playTone(f, 0.25, "sine", 0.035, i * 0.09));
    },
    playPop() {
      playTone(587.33, 0.1, "sine", 0.03, 0);
    },
    playHeart() {
      playTone(523.25, 0.16, "sine", 0.035, 0);
      playTone(659.25, 0.2, "sine", 0.03, 0.08);
    },
    playCelebrate() {
      [440.0, 523.25, 659.25, 783.99].forEach((f, i) =>
        playTone(f, 0.28, "sine", 0.035, i * 0.1)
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
  uptimeIntervalId: null,
  poppedCount: 0,
  openedNoteIndexes: new Set(),
  kangenCount: 0,
  celebrated: false,
  selectedVoucher: null,
  selectedFinaleOption: null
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
  finaleOptions: document.getElementById("finaleOptions"),
  btnYes: document.getElementById("btnYes"),
  btnNo: document.getElementById("btnNo"),
  finaleCelebrated: document.getElementById("finaleCelebrated"),
  finaleBannerText: document.getElementById("finaleBannerText"),
  finaleWaPreview: document.getElementById("finaleWaPreview"),
  finaleWaBtn: document.getElementById("finaleWaBtn"),
  finaleWaLabel: document.getElementById("finaleWaLabel"),
  changeChoiceBtn: document.getElementById("changeChoiceBtn")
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
  SoundEngine.setMusicPausedByUser(false);
  SoundEngine.startMusic();

  if (el.ytExternalLink) el.ytExternalLink.href = CONFIG.youtubeUrl;
  closeYtMusicPanel(true);

  hydrateScenesWithSecretData(state.unlockedData);

  el.vaultScreen.classList.add("is-hidden");
  el.storyScreen.classList.remove("is-hidden");

  state.celebrated = false;
  state.kangenCount = 0;
  state.selectedVoucher = null;
  state.selectedFinaleOption = null;
  el.kangenCounter.textContent = "Sinyal tercatat: 0x";

  updateAudioButtons();
  goToScene(0);
}

function relockVault() {
  clearInterval(state.uptimeIntervalId);
  SoundEngine.pauseMusic();
  closeYtMusicPanel(true);

  state.unlockedData = null;
  state.selectedVoucher = null;
  state.selectedFinaleOption = null;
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

function composeFinaleMessage(data) {
  const senderLabel = data?.senderName || CONFIG.senderName;
  const targetLabel = data?.recipientName || CONFIG.targetName;
  const targetPhone = data?.recipientWhatsappNumber || CONFIG.targetWhatsapp;
  const chosen = state.selectedFinaleOption || "Makan malam di tempat rahasia";
  const voucherPart = state.selectedVoucher
    ? `\nVoucher dipilih: ${state.selectedVoucher.title} (${state.selectedVoucher.desc}).`
    : "";

  return `Halo ${senderLabel} (+62 853-2308-5893), ini ${targetLabel} (${targetPhone}). Soal pertanyaan setelah 28 November 2026 kemarin, jawabanku: "${chosen}".${voucherPart}`;
}

function updateFinaleWaLink(data) {
  if (!data || !el.finaleWaBtn) return;
  const message = composeFinaleMessage(data);
  el.finaleWaBtn.href = buildWhatsAppUrl(data.whatsappNumber || CONFIG.senderWhatsapp, message);
  if (el.finaleWaPreview) {
    el.finaleWaPreview.textContent = `Pratinjau pesan: "${message}"`;
  }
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

  // Scene 5: Secret letter & structured calm finale
  el.secretLetterText.textContent = data.secretLetter;
  el.finaleQuestionText.textContent = data.finaleQuestion;
  el.finaleWaLabel.textContent = `Kirim ke WhatsApp ${data.senderName || CONFIG.senderName}`;

  resetFinaleOptions();
  updateFinaleWaLink(data);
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
   4. MANUAL CALM NAVIGATION ENGINE (Zero Auto-Advance)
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
      setMascot("calm", "[01] Meninjau waktu sejak 28 November 2026.");
      break;
    case 1:
      setMascot("calm", "[02] Ketuk [01]–[05] untuk membaca catatan dengan tenang.");
      break;
    case 2:
      setMascot("calm", "[03] Indikator perhatian yang tenang dan konsisten.");
      el.meterKangen.style.width = "0%";
      el.meterSanity.style.width = "0%";
      setTimeout(() => {
        el.meterKangen.style.width = "99.9%";
        el.meterSanity.style.width = "88%";
      }, 120);
      break;
    case 3:
      setMascot("calm", "[04] Pilih voucher bila ingin digunakan kapan pun.");
      break;
    case 4:
      setMascot(
        "calm",
        state.celebrated
          ? "[05] Pesan siap dikirim saat kamu menekan tombol WhatsApp."
          : "[05] Baca pelan-pelan dan pilih jawabanmu tanpa terburu-buru."
      );
      break;
  }
}

function updateHudStatus() {
  const idx = state.currentScene;
  const stepStr = `${String(idx + 1).padStart(2, "0")}/05`;
  if (el.sceneCounter) el.sceneCounter.textContent = stepStr;
  el.hudStatusText.textContent = `Manual • ${stepStr}`;
  el.footerHint.textContent = `Halaman ${String(idx + 1).padStart(2, "0")} / 05`;
}

function updateAudioButtons() {
  const enabled = SoundEngine.isEnabled();
  const paused = SoundEngine.isMusicPaused();
  el.soundToggleBtn.textContent = enabled ? "Suara: On" : "Suara: Off";
  el.soundToggleBtn.classList.toggle("is-active", enabled);
  el.playPauseBtn.textContent = paused || !enabled ? "Putar" : "Jeda";
  el.playPauseBtn.classList.toggle("is-active", !paused && enabled);
}

// HUD & Footer Navigation Listeners
if (el.musicModeBtn) {
  el.musicModeBtn.addEventListener("click", () => {
    const isHidden = el.ytMusicPanel && el.ytMusicPanel.classList.contains("is-hidden");
    if (isHidden) {
      openYtMusicPanel();
    } else {
      closeYtMusicPanel(true);
      if (SoundEngine.isEnabled() && !SoundEngine.isMusicPaused()) SoundEngine.startMusic();
    }
  });
}
if (el.closeYtPanelBtn) {
  el.closeYtPanelBtn.addEventListener("click", () => {
    closeYtMusicPanel(true);
    if (SoundEngine.isEnabled() && !SoundEngine.isMusicPaused()) SoundEngine.startMusic();
  });
}
if (el.retryLocalAudioBtn) {
  el.retryLocalAudioBtn.addEventListener("click", () => {
    closeYtMusicPanel(true);
    SoundEngine.setEnabled(true);
    SoundEngine.setMusicPausedByUser(false);
    updateAudioButtons();
  });
}

el.playPauseBtn.addEventListener("click", () => {
  if (!SoundEngine.isEnabled()) {
    SoundEngine.setEnabled(true);
  } else {
    SoundEngine.setMusicPausedByUser(!SoundEngine.isMusicPaused());
  }
  updateAudioButtons();
});

el.soundToggleBtn.addEventListener("click", () => {
  SoundEngine.setEnabled(!SoundEngine.isEnabled());
  updateAudioButtons();
});

el.relockBtn.addEventListener("click", relockVault);

el.progressSegs.forEach((seg, idx) => {
  seg.addEventListener("click", () => goToScene(idx));
});
el.footerPrevBtn.addEventListener("click", () => goToScene(state.currentScene - 1));
el.footerNextBtn.addEventListener("click", () => goToScene(state.currentScene + 1));

// Mulai music.mp3 pada interaksi pertama bila autoplay tertunda
document.addEventListener("pointerdown", () => {
  if (
    state.unlockedData &&
    SoundEngine.isEnabled() &&
    !SoundEngine.isMusicPaused() &&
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

      SoundEngine.playPop();

      el.bubbleProgress.textContent = `${state.poppedCount} / ${total}`;
      el.complimentText.textContent = `"${text}"`;
      el.complimentReveal.classList.remove("pop-update");
      void el.complimentReveal.offsetWidth;
      el.complimentReveal.classList.add("pop-update");

      if (state.poppedCount >= total) {
        setMascot("calm", "[02] Semua lima catatan sudah terbuka.");
      } else {
        setMascot("calm", `[02] Catatan ${style.label} terbuka (${state.poppedCount}/${total}).`);
      }
    });

    el.bubblesArena.appendChild(btn);
  });
}

/* ==========================================================================
   7. SCENE 3: CALM SIGNAL FEEDBACK
   ========================================================================== */
el.sendKangenBtn.addEventListener("click", () => {
  state.kangenCount += 1;
  el.kangenCounter.textContent = `Sinyal tercatat: ${state.kangenCount}x`;

  SoundEngine.playHeart();

  const calmMsgs = [
    "[03] Sinyal tercatat dengan tenang.",
    "[03] Perhatian terjaga tanpa berlebihan.",
    "[03] Konsisten sejak 28 November 2026."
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
      state.selectedVoucher = v;

      SoundEngine.playPop();

      const messageText =
        v.waText ||
        `Halo ${data?.senderName || CONFIG.senderName} (+62 853-2308-5893), ini ${data?.recipientName || CONFIG.targetName} (${data?.recipientWhatsappNumber || CONFIG.targetWhatsapp}). Aku mau klaim ${v.title} (${v.desc}).`;
      el.voucherPreviewText.textContent = `Pratinjau pesan: "${messageText}"`;
      el.voucherWaBtn.href = buildWhatsAppUrl(waNumber, messageText);
      el.voucherClaimBox.classList.remove("is-hidden");

      updateFinaleWaLink(data || state.unlockedData);
      setMascot("calm", `[04] ${v.title} siap dikirim via WhatsApp.`);
    });

    el.vouchersList.appendChild(card);
  });
}

/* ==========================================================================
   9. SCENE 5: UNHURRIED STRUCTURED CLOSING RESPONSE
   ========================================================================== */
function resetFinaleOptions() {
  state.selectedFinaleOption = null;
  state.celebrated = false;

  if (el.finaleOptions) {
    el.finaleOptions.querySelectorAll(".finale-option-btn").forEach((btn) => {
      btn.classList.remove("is-selected");
      btn.setAttribute("aria-checked", "false");
    });
  }
  if (el.btnYes) {
    el.btnYes.disabled = true;
    el.btnYes.textContent = "Pilih salah satu jawaban di atas";
  }
  el.finaleArena.classList.remove("is-hidden");
  el.finaleCelebrated.classList.add("is-hidden");
}

if (el.finaleOptions) {
  el.finaleOptions.querySelectorAll(".finale-option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      el.finaleOptions.querySelectorAll(".finale-option-btn").forEach((b) => {
        b.classList.remove("is-selected");
        b.setAttribute("aria-checked", "false");
      });
      btn.classList.add("is-selected");
      btn.setAttribute("aria-checked", "true");

      state.selectedFinaleOption = btn.getAttribute("data-choice") || btn.textContent.trim();
      SoundEngine.playPop();

      if (el.btnYes) {
        el.btnYes.disabled = false;
        el.btnYes.textContent = "Siapkan Pesan WhatsApp";
      }
      setMascot("calm", `[05] Pilihan "${state.selectedFinaleOption}" dipilih.`);
    });
  });
}

el.btnYes.addEventListener("click", () => {
  if (!state.selectedFinaleOption) return;
  state.celebrated = true;
  SoundEngine.playCelebrate();

  updateFinaleWaLink(state.unlockedData);
  if (el.finaleBannerText) {
    el.finaleBannerText.textContent = `Pilihan tersimpan: "${state.selectedFinaleOption}". Tekan tombol di bawah jika siap mengirim ke WhatsApp.`;
  }

  el.finaleArena.classList.add("is-hidden");
  el.finaleCelebrated.classList.remove("is-hidden");
  setMascot("calm", "[05] Pesan siap dikirim saat kamu menekan tombol WhatsApp.");
});

if (el.changeChoiceBtn) {
  el.changeChoiceBtn.addEventListener("click", () => {
    state.celebrated = false;
    el.finaleCelebrated.classList.add("is-hidden");
    el.finaleArena.classList.remove("is-hidden");
    setMascot("calm", "[05] Silakan ubah atau pilih jawaban dengan tenang.");
  });
}

/* ==========================================================================
   BOOT
   ========================================================================== */
initVaultUI();
