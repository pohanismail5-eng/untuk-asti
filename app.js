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
  vaultRecipientNickname: "Asti Dewi Amanda", // Tampil di: "Khusus Untuk [Nama Target]"
  senderName: "Ismail Qori Pohan",
  passcodeHint:
    "Clue: Tanggal pertama kali kita ketemu, belajar bawa traktor, dan malamnya nangis di bioskop karena inget orang tua (DDMMYYYY). Terus di mana tempatnya pas nangis?",
  verifyQuestion: "Terus di mana tempatnya pas nangis?",
  verifyHint: "Clue: Nama tempat kita nonton bareng malam itu (1 kata).",
  specialDate: "2026-11-28T09:00:00",
  uptimeLabel: "Waktu berlalu sejak pertama kali ketemu Asti Dewi Amanda (28 November 2026)",
  musicSrc: "./music.mp3", // Prioritas utama file audio lokal music.mp3 di folder yang sama
  youtubeUrl: "https://youtu.be/pYmnkZPQs3E?si=qPFbu65d49slEyMN",
  youtubeVideoId: "pYmnkZPQs3E",

  // Durasi auto-play tiap scene (ms). Scene 5 bernilai 0 agar berhenti menunggu jawaban!
  sceneDurationsMs: [10500, 15000, 11500, 15000, 0],

  // 5 placeholder warna gelembung untuk Scene 2 (teks pujiannya tersimpan aman di encryptedPayload)
  bubbleStyles: [
    { emoji: "🚜", label: "Tap 1", color: "#FFB5A7" },
    { emoji: "🎬", label: "Tap 2", color: "#FCD5CE" },
    { emoji: "🤍", label: "Tap 3", color: "#E2ECE9" },
    { emoji: "✨", label: "Tap 4", color: "#FFE5B4" },
    { emoji: "🌸", label: "Tap 5", color: "#F8AD9D" }
  ]
};

// Hash jawaban verifikasi (SHA-256) & data rahasia terenkripsi AES-256.
const SECURITY = {
  verifyAnswerHash: "5af31aab28005370748a64c68a0e6cd48fe949b5fe0be80a1015e29ab5bb7e3a",
  encryptedPayload:
    "U2FsdGVkX19JUY5s83eCN1DielSN1yYuSorrEkRrAF03W4h/dkq1FKDi1Tq+cZU/zv3bpcn18Zo5ZT6hJsUWFN2xvdQFTiqR4xa96QvANm5HitOqffb9jyrFHFCcwRxJpWnkIg26fd6WnEwVlfxm3B0mzGQ8x3iBal6M9DbLrpv4kEZESkPm4L3bZUBrikQWoRAPrEQAuF4WxzSFwNg/Cjxwwx9FQDpErf58/WfgS5IehwtuXJ1PHSrxXIUHhRHjlL3qaeh8fBZEKqhhVYQ5UxMK5M3JSA19YbASkZcbsXXRjSwlg27gT7/N8NSiDVzEyZq53O4jn5pVWqzE57T8Q+iz8YVk7WZRgc2oFcNZTWpNVmdRVqEHQlgZ1E8vzjwsGHOHXAMTXAgq7lW1gyxPTega7UL56iR3WGJl5RT0yxdhnq/PHEZQzRWunNGiA6kO6hI+s/gwBvWLUhoMM+4y2NEuMPI0aDNp5sfzGgwi/tH+bB7LP2Vqq3jZIofhWFZnfc00+KyrzpSFn9dx3j4Cszj3SnE5Pe0xvf16nq7p4tIeCG51sgglHFyMlA9w5Xf65OVDjRe4xdCz4hXHcjyjQbgddIDkRRz60fihcapio+yCDTHFlWcagDSzMq+vOuS8jYWY+Da3cir7GOmyVfGKuMbw46zEWm733EHVLWkuwM1wRGNqY8qA+bvzlqEHe8b9QJqSxtw3diVINStm3gvSXuQztbtR2LZ+PgY6J4+c75gHmxWxys/y4OT8geH5bKIocKtfJ2tMDpcllTqq4bKmPqXO5t3KiQ65DmMuiCLH8uOWBbgySNeHe2zhuj8Kxz/tBTD7oQJVrCuYE75aIKkfEapZcJnMTFdi39VFiD6QtguQXnLsxuKiBaRXNvgw+g2HTfsvHGS6y4/fOG2wZcF6HSs2X2IIVBJpSn9Biqyk/KH6NhbdCxe6xosG360gVtwLeKpD8LkqiT9KXGw49yMJ2sh6ngkc2N3VT8jkLeW79B45629G+CPEKgRykYk5ISMw+HXj9eoSg2kj07CikduHcAOLwmUm/dcH6uI+t553cb8CSdXGPzk1cuN2gpGEJOrjhMKKei6WAPR+LMulwlqDExjOnIiRsILUT3pVEpOVqyPamGZ8S8HrkUgu5LJD1G8Y4+v+920sV99ZHtvXGWVVsTAnubdMpADaDE2V0Rc26Gjo1CFV3XUFF6NTPZ5MX+HgV3a1sCSRUHjTCN336Azjo4u7Iaf7rF84XVxdfPPkJ4VJ+Qy9LEh08j4a91qOnCfbB1QtKxbWJPL93zUlnWhlZ8gllCK739oBiHrkzxI9NhwEl5NU92fjNZKAUsJyWjAiTu7hPx0nNKcgg/W2UpwutekBAbAJB6U3g8adV/d7zR1hOLT0YyyDsVppYJSAOrymHP2m+S/fqm/LdJyeJeBoE5IDYYz558WuWoJXnfQElgouJbM2JPspp0d4KxJYJlVwmVYHbygAW16t2KAyjiFYRm3UEPAs6jmXADWKKlZqBn6mxi3UHCtO2Sk5ipf8SfrAhoOgMT22Hm/6d0Fh3jS43T1PuMFdmT0UOYTjhaSyIC3/TO5pTBz485f/9Kp+G+3WnY886mCZpA80P8QBbi8RRy/tYeLvAD0JODLBLyVjLXvUFupwLC1vd0ESIHkqduAXSyglcQwfgobqTz/ZYmBmDyEGBXCyqV1slztphyVg9CQX1CJmOA4m0OWyDW+gYBL33+gpyou8dt/aTDjLtNUV4FcP3SUBOO0HxWFhI1MzPfEWEtMycJFOWDxDgknQOCHjeoARF6XpN9fDJM9u+NlfEZ2G3DE2IdaQOexPE5w8m5qkiq2nXPIvKE8JDD4D2OKVgR8NHvwzkm2x3XHUhzubTaZ6kdOW25A2msBRt/9uvh4HlkGtXJ0YS3BK+iN5tgSyK/ly27/7Z7VeDBxcEzBXl+PRBJ/nZGsKWeD6Yql/T86LZABeyVA5baMC4hgpF8uWl298T7zdssndlncqox+IdEwEyfZzczf9IhdkL1cQBl5J5poKnKNixXna71WpRePqbxS/MunvOSMCNuVZjTx2OcyGFuqsBPPKbAEgoGfjVcNik11qnWk8tnA4YbsB72xYT4hyoT6eSUn11Ftm0ed1/5bbAMWXLf90/Mt6gA0tHeuvFuvcHld0aLtHzzwy4GOj/4cyOV2SGv3cc7ZqYmiJtBS02gazjQQE1ITCYVGAmjyXkqIvyS4/T+EwZCg3YKB2at0iWbnWaqYXATn61SpR9OpE9Ek7hifFkp83u3VVL8kh9TwaS/Hv51Nmm/wjoTGGDtcQBrsQ++lyl1x9ZL6fiFyH86MwrRw6tlN0f0Ndv75Ni4FDy9lqrap21EA4U7A7Fvokb5e3O1krEcFFdYjOF/VXdV75FqkIuHEtQVecNIldsQAJTOyBYUjlrO6C1VtP/FeJjbyKffY+bwfyA41sTqHLpjLbG8v637tmcR58PymXcOoiunZYmJTa7t7DHPljPOQGGxzmS2w/F55/1F/HlJRmDNZGtRHmHd6p8RSje+9OUQTfBSEZmSKOR12JjQ1TZCgSOIj5RNFoLNS8LLc2OM6kAZLAVABiS2r0Imvp+QQnpo/lmfcWz4Mho1rbtCS7bJsLd/0DGUxUjt6mva6u93/flfd1lTgFCK69sXZFUx2q6ghT96IMBZJK9DeW4OUq7exRkxjxNW4XgNAoJCo4OmxVL71ungaooESk0BdBg12RZu1TeoZhJVoH/tsIP5A7Cl3L3LYEGTHowBrEkuqsvXaEjbq5wZjv+wb4t/T4UhvZRZ7/pMrrd3OSPtYYd1rBOJMEyXkg0VpPTX3AW7PjrUUIgPtOHMBCMJ7djmlE7q6GcBfoxBZw6tvF/Iap5M5Nmsm1p1KOkMMZSt38TF3fBYAnYbuZndw/TqDm/JpBlqB/8NM3032Di2bSX1j8vkuTWBHbfgcjiEsk/nxpzqggEUYCTDeK+4wDlxt7/bwazgmeegDPoG33FAIQ7sUnOhaW4Ig3eEe5fE0dYekwu+Q2f+x4r2EgOOQ2mcYCAoqpfpZ+zaMujH+/diSiQZHmUSpIt7sADbWGd+6CnYLIe7JhM/UyDSjmFgCRn+YussG9nkYNWb1k/7LsaRwBT9xvKkGo9DzwaSgmMrorvpvqmNBPzf8HKUnIhUSVW1OpX5GSZ3tjo/DNOmZ7sZ+AtPKtKKhjHBg93QJpT3yp2GkQ7VxFXP30eSkOUbSjEiiVvjlMgud1zuR2Os0Cv25a/2tzNI3LE7xQhSAEALSWcaxm0AfHl+Wlpza0XGHimElIwoTt1/8AwQqDNSloXt9mgnBIM3JdcBmVFLroBL4NfQWYO+b1FvA3oVeF0GSa7AZXD65rtXlRIwQbH9K05Q2Lchu3fx0w8vkcWYWB7GlENLfL0waGmjz5ZCvHdmVvRa5O3B3ZgyO3A4gonzNCeG+utPbfcAevoxg9zwMGk726P9iN0XWiAEW3lLqutjRY4EC5Orm4zo1vqGCD3l/KTzW8tth1TeRViOLVtZc9oWlmGMdjhnD79cv03sznbyYG1WB/osRPFILa7hfrjviSye9Dc1I/r+cezOV/mcLgMrT4PdnqsiHK0mLcbZENXvFZd2VaN3TgcWivXS4EhBRPzTx0Qi6WiqCfPI8Wla7LjjMwodBybEIwQ2bpDOs25yvc6DFSu2kdB0PrXXe9homrP/eVXgfmc37Ln8GJjW+zshFQOSwstaQnbkn+G14Ww2TBytE7vRhUXZ36X47XIjeSd6cw7CA+TaE7vfEKpCtWVBGRLtI7a9t6CY/QNxOAtifRzta1CBEfzNyQvz+VGWsF99BAGKp1fElStIg4Cxr2Wpn+0saRL6JRyu4ONe5q3qlXGSgXySRi0ZDG6cNJ7XIzL9JRkMcM+tt5qnKY/LSBRipNlRcYpu4oa59YPCOI/pyldQQ1tGdGQ3fQkRenvgsiPReRZj5HZnXPGUpas/Ld0FjTFwYhyze3Ol57EiwK0RwTzQ+mSo1s3TNyWHgwE4e+2kTf7SeVg3YCdGOZD9q2hIfGx+HGdaajisouy4sS54++uFoz1Z4OgCmS7fp5rlbjOCP7W2i1Tsp1YR3CLtcn/95FMN7ThWVNoi7rYG7s/fxbHYo9jTqI+/9RcAY/+3NrzBizd8qWd/8LJWE3mFN3PGmbH/9iAJxA8qLRuHNyvxFwHxHIcPKGxV5+YAI5pf8Pa1Q75kin13Edoc8Q0BQ7bpy/HLB0LMclAIeXZx4AtNZ3r1PMCkN+EyXoDVUKRRTXV7FtWAr+0z+DTvLBzk0LeodWys42BVyoaO9JYOcuUcIxSlN7EGVN4dKD/oso0S6PzaWW0l98ErUQsTpWqtF62ailuJ+chYBnY5ysRtEZ7JrSqFtbJ9g9lrVkO5xc42p2vdJYuZqI5g1lv/7Up1oUcBYKQWFK7LqtX39smH2fF3vAjR7hRaJYKiGgxlqIeZD97jPrWLdH0T2xmuZE1of8GaQxX6USa7RvNUx5N7rHQ7v+AlYHYKRmEHI="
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

/**
 * Jalankan di Console Browser sebelum deploy ke GitHub Pages:
 *   generateEncryptedData(secretDataObj, "PasscodeRahasia", "JawabanVerifikasi")
 * Atau panggil generateEncryptedData() tanpa argumen untuk melihat contoh template.
 */
window.generateEncryptedData = function generateEncryptedData(customData, passcode, verifyAnswer) {
  if (typeof CryptoJS === "undefined") {
    console.error("CryptoJS belum termuat. Pastikan koneksi internet aktif saat membuka halaman.");
    return null;
  }

  const templateData = {
    recipientName: "Nama Panggilan Dia",
    senderName: "Nama Kamu",
    whatsappNumber: "6281234567890",
    specialDate: "2026-10-15T19:00:00",
    introNote: "Akhirnya kebuka juga! Makasih ya udah inget detail kecil tentang kita~",
    compliments: [
      "Pujian spesifik 1 tentang hal kecil darinya...",
      "Pujian spesifik 2 tentang senyum atau tawanya...",
      "Pujian spesifik 3 tentang suaranya / perhatiannya...",
      "Pujian spesifik 4 tentang kebiasaan lucunya...",
      "Pujian spesifik 5 yang bikin dia salting..."
    ],
    vouchers: [
      {
        id: "jajan",
        icon: "🧋",
        title: "Voucher Jajan Enak Bebas Pilih",
        desc: "Boba, kopi, matcha, atau makan favorit — aku yang traktir!",
        tag: "VALID 1x • NO LIMIT RASA",
        waText: "Hai! Aku mau klaim Voucher Jajan Enak Bebas Pilih nihh 😋🧋"
      },
      {
        id: "cerita",
        icon: "🌙",
        title: "Voucher Ditemenin Cerita Sampai Ngantuk",
        desc: "Call atau chat nonstop tanpa skip buat dengerin semua ceritamu.",
        tag: "VALID KAPAN AJA • 24/7",
        waText: "Aku klaim Voucher Ditemenin Cerita Sampai Ngantuk yaa 🌙✨"
      },
      {
        id: "ngambek",
        icon: "🧸",
        title: "Voucher Bebas Ngambek",
        desc: "Kartu sakti anti-debat: langsung dibujuk & dimanja 100%.",
        tag: "SUPER RARE • AUTO BUJUK",
        waText: "Pake kartu sakti Voucher Bebas Ngambek nih 🧸😤"
      }
    ],
    secretLetter: "Tulis surat rahasia personalmu di sini...",
    finaleQuestion: "Jadi, boleh gak aku jadi orang favoritmu mulai hari ini?",
    waReplyYesText: "Iyaa, mau banget! ❤️ Mulai hari ini kamu resmi jadi orang favoritku yaa 🥰"
  };

  if (!customData || !passcode || !verifyAnswer) {
    console.log(
      "%c🔐 Generator Data Terenkripsi — Panduan Cepat",
      "font-size:14px;font-weight:bold;color:#F28482;"
    );
    console.log("Copy perintah di bawah ini, edit isinya, lalu tekan Enter di Console:\n");
    console.log(
      `generateEncryptedData(${JSON.stringify(templateData, null, 2)}, "151026", "mie ayam")`
    );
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

  console.log(
    "%c✅ BERHASIL! Copy blok SECURITY di bawah ini ke file app.js:",
    "font-size:13px;font-weight:bold;color:#128C7E;"
  );
  console.log(outputSnippet);

  return { verifyAnswerHash, encryptedPayload, snippet: outputSnippet };
};

/* ==========================================================================
   WEB AUDIO ENGINE (Cute Sound Effects + Gentle Pastel Music-Box Fallback)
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
    bgMusicEl.volume = 0.32;
    const configuredSrc = CONFIG.musicSrc || "./music.mp3";
    if (bgMusicEl.getAttribute("src") !== configuredSrc) {
      bgMusicEl.setAttribute("src", configuredSrc);
    }
    bgMusicEl.addEventListener("error", () => {
      localAudioFailed = true;
      usingMp3 = false;
      updateAudioStatus("🎹 Synth lembut aktif (atau buka YouTube)");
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

  // Soft music-box chord progression (C - G - Am - F arpeggio)
  const melodyHz = [
    523.25, 659.25, 783.99, 1046.5,
    392.0,  493.88, 587.33, 783.99,
    440.0,  523.25, 659.25, 880.0,
    349.23, 440.0,  523.25, 698.46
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

  function playTone(freq, duration = 0.14, type = "sine", gainVal = 0.08, delay = 0) {
    if (!enabled) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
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
      playTone(hz, 0.55, "triangle", 0.035);
      noteStep += 1;
    }, 480);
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
        updateAudioStatus("🎶 Memutar music.mp3");
        return;
      } catch {
        // File music.mp3 belum tersedia / gagal diputar -> fallback lembut ke synth & YouTube
      }
    }
    usingMp3 = false;
    updateAudioStatus("🎹 Synth lembut aktif (atau buka YouTube)");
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
      updateAudioStatus("🔇 Suara dimatikan");
    }
    return enabled;
  }

  return {
    isEnabled: () => enabled,
    isUsingMp3: () => usingMp3,
    hasLocalAudioFailed: () => localAudioFailed,
    setEnabled,
    startMusic,
    pauseMusic,
    updateAudioStatus,
    playUnlock() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, 0.24, "triangle", 0.09, i * 0.07));
    },
    playPop() {
      playTone(620, 0.09, "sine", 0.11, 0);
      playTone(940, 0.11, "sine", 0.08, 0.04);
    },
    playHeart() {
      playTone(659.25, 0.14, "triangle", 0.08, 0);
      playTone(880.0, 0.18, "triangle", 0.08, 0.06);
    },
    playBoing() {
      playTone(340, 0.09, "sine", 0.08, 0);
      playTone(470, 0.09, "sine", 0.06, 0.05);
    },
    playCelebrate() {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
        playTone(f, 0.34, "triangle", 0.1, i * 0.08)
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
  isPlaying: true,
  sceneElapsedMs: 0,
  lastTickTs: 0,
  rafId: null,
  uptimeIntervalId: null,
  poppedCount: 0,
  kangenCount: 0,
  dodgeCount: 0,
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
  finaleWaBtn: document.getElementById("finaleWaBtn"),
  finaleWaLabel: document.getElementById("finaleWaLabel")
};

/* ==========================================================================
   1. INITIALIZE VAULT SCREEN
   ========================================================================== */
function initVaultUI() {
  el.vaultRecipientBadge.textContent = CONFIG.vaultRecipientNickname;
  if (el.vaultSenderBadge) el.vaultSenderBadge.textContent = CONFIG.senderName;
  el.passcodeHint.textContent = CONFIG.passcodeHint;
  el.verifyQuestionText.textContent = CONFIG.verifyQuestion;
  el.verifyHint.textContent = CONFIG.verifyHint;
  if (el.uptimeLabel) el.uptimeLabel.textContent = `⏱️ ${CONFIG.uptimeLabel}`;
  if (el.ytExternalLink) el.ytExternalLink.href = CONFIG.youtubeUrl;
}

el.togglePasscodeBtn.addEventListener("click", () => {
  const isPass = el.passcodeInput.type === "password";
  el.passcodeInput.type = isPass ? "text" : "password";
  el.togglePasscodeBtn.textContent = isPass ? "🙈" : "👁️";
});

function triggerVaultError(msg, mascotMsg) {
  el.vaultError.textContent = msg;
  el.vaultMascotBubble.textContent = mascotMsg;
  el.vaultCard.classList.remove("shake");
  void el.vaultCard.offsetWidth; // Reflow to retrigger animation
  el.vaultCard.classList.add("shake");
}

el.vaultForm.addEventListener("submit", (e) => {
  e.preventDefault();
  el.vaultError.textContent = "";

  if (typeof CryptoJS === "undefined") {
    triggerVaultError("Library CryptoJS gagal dimuat. Cek koneksi internetmu.", "Waduh sinyal ngambek~");
    return;
  }

  const passcode = el.passcodeInput.value.trim();
  const answer = el.verifyAnswerInput.value;

  // 1. Cek hash jawaban pertanyaan verifikasi lucu
  if (hashVerificationAnswer(answer) !== SECURITY.verifyAnswerHash) {
    triggerVaultError(
      "Jawaban verifikasi belum pas nih! Coba inget lagi~",
      "Eits, masa lupa tempat kita nonton malam itu? 🙈"
    );
    return;
  }

  // 2. Dekripsi payload AES menggunakan passcode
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
      "Passcode salah! Vault tetap terkunci rapat 🔒",
      "Hayo siapa nih? Passcode-nya belum bener~ 🐾"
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
  closeYtMusicPanel();

  hydrateScenesWithSecretData(state.unlockedData);

  el.vaultScreen.classList.add("is-hidden");
  el.storyScreen.classList.remove("is-hidden");

  state.isPlaying = true;
  state.celebrated = false;
  state.dodgeCount = 0;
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
  el.vaultMascotBubble.textContent = "Vault dikunci lagi dengan aman! 🔒";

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
  // Pause background audio when user opens YouTube embed so audio does not overlap
  SoundEngine.pauseMusic();
  SoundEngine.updateAudioStatus("▶️ Pemutar YouTube siap diputar");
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

function updateFinaleWaLink(data) {
  if (!data || !el.finaleWaBtn) return;
  const senderContactNote = data.recipientWhatsappNumber ? ` (${data.recipientWhatsappNumber})` : "";
  const voucherPart = state.selectedVoucher
    ? `\n\nSekalian aku pilih voucher: ${state.selectedVoucher.title} (${state.selectedVoucher.desc}).`
    : "";
  const baseReply =
    data.waReplyYesText ||
    `Halo ${data.senderName || "Ismail Qori Pohan"}, ini ${data.recipientName || "Asti Dewi Amanda"}${senderContactNote}. Aku jawab Mau Banget! ❤️`;
  el.finaleWaBtn.href = buildWhatsAppUrl(data.whatsappNumber, `${baseReply}${voucherPart}`);
}

function hydrateScenesWithSecretData(data) {
  el.hudStoryTitle.textContent = `Untuk ${data.recipientName}`;

  // Scene 1
  el.scene1Greeting.textContent = `Hai ${data.recipientName}, akhirnya kebuka juga...`;
  el.introNoteCard.textContent = data.introNote;
  if (el.uptimeLabel) el.uptimeLabel.textContent = `⏱️ ${CONFIG.uptimeLabel}`;
  startLiveUptime(data.specialDate || CONFIG.specialDate);

  // Scene 2: Render 5 floating bubbles
  renderBubbles(data.compliments || []);

  // Scene 4: Render 3 interactive voucher tickets
  renderVouchers(data.vouchers || [], data.whatsappNumber, data);

  // Scene 5: Secret letter & finale
  el.secretLetterText.textContent = data.secretLetter;
  el.finaleQuestionText.textContent = data.finaleQuestion;
  el.finaleWaLabel.textContent = `Kirim Jawaban ke WhatsApp ${data.senderName || "Aku"}`;

  updateFinaleWaLink(data);

  // Reset Scene 5 runaway arena state
  el.finaleArena.classList.remove("is-hidden");
  el.finaleCelebrated.classList.add("is-hidden");
  el.btnYes.style.setProperty("--yes-scale", "1");
  el.btnNo.style.left = "";
  el.btnNo.style.right = "16px";
  el.btnNo.style.top = "50%";
  el.btnNo.style.transform = "translateY(-50%)";
}

function sanitizeWaNumber(num) {
  let digits = String(num || "").replace(/\D/g, "");
  if (digits.startsWith("0")) digits = "62" + digits.slice(1);
  return digits;
}

/* ==========================================================================
   3. MASCOT REACTION CONTROLLER
   ========================================================================== */
function setMascot(mood, message) {
  el.mochiMascot.setAttribute("data-mood", mood);
  if (message) {
    el.mascotBubble.textContent = message;
    el.mascotBubble.style.animation = "none";
    void el.mascotBubble.offsetWidth;
    el.mascotBubble.style.animation = "popIn 0.32s cubic-bezier(0.34, 1.56, 0.64, 1)";
  }
}

/* ==========================================================================
   4. STORY TIMELINE ENGINE (Auto-Play, Progress Bar, Tap & Pause)
   ========================================================================== */
function goToScene(index) {
  const total = el.scenes.length;
  const clamped = Math.max(0, Math.min(total - 1, index));
  state.currentScene = clamped;
  state.sceneElapsedMs = 0;

  el.scenes.forEach((sc, idx) => {
    sc.classList.toggle("is-active", idx === clamped);
  });

  // Update progress segments
  el.progressSegs.forEach((seg, idx) => {
    const fill = seg.querySelector(".progress-fill");
    seg.classList.toggle("is-done", idx < clamped);
    if (idx >= clamped) {
      fill.style.width = "0%";
    }
  });

  // Update footer buttons
  el.footerPrevBtn.disabled = clamped === 0;
  el.footerNextBtn.disabled = clamped === total - 1;

  // Trigger scene-specific animations & mascot reactions
  onEnterScene(clamped);
  updateHudStatus();
}

function onEnterScene(idx) {
  const name = state.unlockedData?.recipientName || "Kamu";
  switch (idx) {
    case 0:
      setMascot("wave", `Hai ${name}~ Akhirnya bisa cerita ke kamu! 👋`);
      break;
    case 1:
      setMascot("happy", "Coba pecahin semua gelembungnya yaa 🫧");
      break;
    case 2:
      setMascot("blush", "Eh kok detak jantungku ngebut gini... 💓");
      // Animate meter bars from 0 after short frame
      el.meterKangen.style.width = "0%";
      el.meterSanity.style.width = "0%";
      setTimeout(() => {
        el.meterKangen.style.width = "99.9%";
        el.meterSanity.style.width = "18%";
      }, 140);
      break;
    case 3:
      setMascot("hearts", "Pilih voucher manja favorit kamu, gratis! 🎟️");
      break;
    case 4:
      if (state.celebrated) {
        setMascot("celebrate", "YEAY! Makasih udah bikin hariku sempurna! 🥰🎉");
      } else {
        setMascot("shy", "Deg-degan nih... jawab jujur yaa 🥺👉👈");
      }
      break;
  }
}

function updateHudStatus() {
  const idx = state.currentScene;
  const duration = CONFIG.sceneDurationsMs[idx];
  const label = duration === 0 ? "Menunggu Jawaban" : state.isPlaying ? "Playing" : "Paused";
  el.hudStatusText.textContent = `${label} • ${idx + 1}/5`;
  el.playPauseBtn.textContent = state.isPlaying ? "⏸️" : "▶️";
  el.footerHint.textContent =
    duration === 0
      ? "Pilih jawabanmu di atas yaa~"
      : state.isPlaying
      ? "Ketuk tepi atau tahan untuk jeda"
      : "Cerita dijeda • Tekan ▶️ untuk lanjut";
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

      if (state.sceneElapsedMs >= duration) {
        if (state.currentScene < el.scenes.length - 1) {
          goToScene(state.currentScene + 1);
        }
      }
    } else if (duration === 0 && activeFill) {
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

// Side tap zones + hold-to-pause behavior
function attachTapZone(zoneEl, direction) {
  let holdTimer = null;
  let wasHold = false;

  zoneEl.addEventListener("pointerdown", () => {
    wasHold = false;
    holdTimer = setTimeout(() => {
      wasHold = true;
      if (state.isPlaying) togglePlayPause(false);
    }, 220);
  });

  zoneEl.addEventListener("pointerup", () => {
    clearTimeout(holdTimer);
    if (wasHold) {
      togglePlayPause(true);
    } else {
      goToScene(state.currentScene + direction);
    }
  });

  zoneEl.addEventListener("pointercancel", () => clearTimeout(holdTimer));
}

attachTapZone(el.tapPrev, -1);
attachTapZone(el.tapNext, 1);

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
   6. SCENE 2: POPPABLE COMPLIMENT BUBBLES
   ========================================================================== */
function renderBubbles(compliments) {
  state.poppedCount = 0;
  const total = Math.min(5, compliments.length);
  el.bubbleProgress.textContent = `0 / ${total}`;
  el.complimentText.textContent = "Pilih salah satu gelembung di atas ya~";
  el.bubblesArena.innerHTML = "";

  compliments.slice(0, 5).forEach((text, i) => {
    const style = CONFIG.bubbleStyles[i % CONFIG.bubbleStyles.length];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "love-bubble";
    btn.style.setProperty("--bubble-color", style.color);
    btn.style.setProperty("--delay", `${(i * 0.4).toFixed(1)}s`);
    btn.innerHTML = `${style.emoji}<span>${style.label}</span>`;
    btn.setAttribute("aria-label", `Pecahkan gelembung ${i + 1}`);

    btn.addEventListener("click", () => {
      if (btn.classList.contains("is-popped")) return;
      btn.classList.add("is-popped");
      state.poppedCount += 1;
      state.sceneElapsedMs = Math.max(0, state.sceneElapsedMs - 2200); // Beri waktu ekstra baca pujian

      SoundEngine.playPop();
      spawnParticles(["✨", "🫧", "💗", style.emoji], 6);

      el.bubbleProgress.textContent = `${state.poppedCount} / ${total}`;
      el.complimentText.textContent = `"${text}"`;
      el.complimentReveal.classList.remove("pop-update");
      void el.complimentReveal.offsetWidth;
      el.complimentReveal.classList.add("pop-update");

      if (state.poppedCount >= total) {
        setMascot("hearts", "Semua udah dipecahin! Jangan senyum-senyum sendiri yaa~ 🥰");
      } else {
        setMascot("happy", `Tuh kan manis banget! Masih ada ${total - state.poppedCount} lagi~ ✨`);
      }
    });

    el.bubblesArena.appendChild(btn);
  });
}

/* ==========================================================================
   7. SCENE 3: HEART RAIN & SALTING REACTION
   ========================================================================== */
function spawnParticles(emojis, count = 14) {
  for (let i = 0; i < count; i += 1) {
    const span = document.createElement("span");
    span.className = "floating-particle";
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.left = `${8 + Math.random() * 84}%`;
    span.style.setProperty("--dur", `${(1.8 + Math.random() * 1.4).toFixed(2)}s`);
    span.style.setProperty("--drift", `${((Math.random() - 0.5) * 80).toFixed(0)}px`);
    span.style.setProperty("--spin", `${((Math.random() - 0.5) * 60).toFixed(0)}deg`);
    span.style.animationDelay = `${(Math.random() * 0.25).toFixed(2)}s`;

    el.particleLayer.appendChild(span);
    span.addEventListener("animationend", () => span.remove());
  }
}

el.sendKangenBtn.addEventListener("click", () => {
  state.kangenCount += 1;
  state.sceneElapsedMs = Math.max(0, state.sceneElapsedMs - 1500);
  el.kangenCounter.textContent = `Sinyal terkirim: ${state.kangenCount}x`;

  SoundEngine.playHeart();
  spawnParticles(["❤️", "💖", "✨", "⭐", "💘", "🌸"], 18);

  const blushMsgs = [
    "Aaaa diterima!! Pipiku langsung merah nih >///<",
    "Sinyal kangen masuk 1000%! Salting parah!! 💓",
    "Udah kangen balik dari tadi tauuu~ 🙈✨"
  ];
  setMascot("blush", blushMsgs[(state.kangenCount - 1) % blushMsgs.length]);
});

/* ==========================================================================
   8. SCENE 4: INTERACTIVE VOUCHER TICKETS
   ========================================================================== */
function renderVouchers(vouchers, waNumber, data) {
  el.vouchersList.innerHTML = "";
  el.voucherClaimBox.classList.add("is-hidden");

  vouchers.forEach((v, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "voucher-card";
    card.style.setProperty("--delay", `${(idx * 0.5).toFixed(1)}s`);
    card.innerHTML = `
      <div class="voucher-icon">${v.icon}</div>
      <div class="voucher-info">
        <div class="voucher-title">${v.title}</div>
        <div class="voucher-desc">${v.desc}</div>
        <span class="voucher-tag">${v.tag}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      document.querySelectorAll(".voucher-card").forEach((c) => c.classList.remove("is-selected"));
      card.classList.add("is-selected");
      state.sceneElapsedMs = 0; // Pause-like buffer agar sempat klik WhatsApp
      state.selectedVoucher = v;

      SoundEngine.playPop();
      spawnParticles([v.icon, "✨", "🎟️"], 8);

      const messageText =
        v.waText ||
        `Halo ${data?.senderName || "Ismail Qori Pohan"}, ini ${data?.recipientName || "Asti Dewi Amanda"}. Aku mau klaim ${v.title} (${v.desc})!`;
      el.voucherPreviewText.textContent = `Pesan siap kirim: "${messageText}"`;
      el.voucherWaBtn.href = buildWhatsAppUrl(waNumber, messageText);
      el.voucherClaimBox.classList.remove("is-hidden");

      updateFinaleWaLink(data || state.unlockedData);
      setMascot("happy", `Yeay! ${v.title} siap diklaim~ 🥳`);
    });

    el.vouchersList.appendChild(card);
  });
}

/* ==========================================================================
   9. SCENE 5: RUNAWAY BUTTON & CONFETTI CELEBRATION
   ========================================================================== */
const runawayQuotes = [
  "Eits, tombolnya licin! 😜",
  "Gak bisa diklik, udah disetting takdir! ✨",
  "Udah klik yang kiri ajaa~ ❤️",
  "Wleee gak kena! Jempolmu kepeleset tuh~",
  "Tombol ini lagi cuti, pilih yang 'Mau Banget' aja 🥰"
];

function dodgeRunawayButton(e) {
  if (state.celebrated) return;
  if (e && e.type === "touchstart") e.preventDefault();

  state.dodgeCount += 1;
  SoundEngine.playBoing();

  const arenaRect = el.finaleArena.getBoundingClientRect();
  const btnRect = el.btnNo.getBoundingClientRect();
  const pad = 10;

  const maxLeft = Math.max(pad, arenaRect.width - btnRect.width - pad);
  const maxTop = Math.max(pad, arenaRect.height - btnRect.height - pad);

  // Cari posisi baru yang cukup jauh dari posisi sebelumnya
  const currentLeft = el.btnNo.offsetLeft;
  const currentTop = el.btnNo.offsetTop;
  let nextLeft = pad + Math.random() * (maxLeft - pad);
  let nextTop = pad + Math.random() * (maxTop - pad);

  if (Math.abs(nextLeft - currentLeft) < 48) {
    nextLeft = currentLeft > maxLeft / 2 ? pad + 8 : maxLeft - 8;
  }
  if (Math.abs(nextTop - currentTop) < 28) {
    nextTop = currentTop > maxTop / 2 ? pad + 6 : maxTop - 6;
  }

  el.btnNo.style.right = "auto";
  el.btnNo.style.transform = "none";
  el.btnNo.style.left = `${Math.round(nextLeft)}px`;
  el.btnNo.style.top = `${Math.round(nextTop)}px`;

  // Tombol "Mau Banget" membesar pelan tiap kali tombol "Gak Dulu" kabur
  const nextScale = Math.min(1.24, 1 + state.dodgeCount * 0.05);
  el.btnYes.style.setProperty("--yes-scale", nextScale.toFixed(2));

  const quote = runawayQuotes[(state.dodgeCount - 1) % runawayQuotes.length];
  setMascot("oops", quote);
}

el.btnNo.addEventListener("pointerenter", dodgeRunawayButton);
el.btnNo.addEventListener("touchstart", dodgeRunawayButton, { passive: false });
el.btnNo.addEventListener("click", dodgeRunawayButton);

el.btnYes.addEventListener("click", () => {
  state.celebrated = true;
  SoundEngine.playCelebrate();
  launchConfetti();
  spawnParticles(["❤️", "🎉", "🌸", "✨", "💖"], 24);

  el.finaleArena.classList.add("is-hidden");
  el.finaleCelebrated.classList.remove("is-hidden");

  setMascot("celebrate", "YEAY!! Resmi salting brutal se-galaksi!! 🥰🎉");
});

/* ==========================================================================
   CONFETTI CANVAS ENGINE
   ========================================================================== */
function launchConfetti() {
  const canvas = el.confettiCanvas;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#FFB5A7", "#F28482", "#E2ECE9", "#FFD166", "#FF8FAB", "#A8DADC"];
  const pieces = Array.from({ length: 130 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.4,
    w: 7 + Math.random() * 7,
    h: 5 + Math.random() * 9,
    vx: (Math.random() - 0.5) * 5,
    vy: 3 + Math.random() * 5,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.22,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frames = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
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
   BOOT
   ========================================================================== */
initVaultUI();
console.info(
  "%c💌 Vault Ready! Jalankan generateEncryptedData() di console ini untuk mengenkripsi data milikmu sendiri.",
  "color:#F28482;font-weight:bold;font-size:12px;"
);
