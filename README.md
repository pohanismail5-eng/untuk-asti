# 🔐 Interactive Kinetic Video-Story Dashboard

Aplikasi web satu halaman (**HTML + CSS + Vanilla JS**) bernuansa pastel hangat dengan konsep **Interactive Kinetic Video-Story** yang dioptimalkan untuk **GitHub Pages** (100% statis, tanpa backend, aman dari pengintip karena konten personal dienkripsi dengan **CryptoJS AES-256**).

---

## 🚀 Demo Default (Langsung Coba)
Buka `index.html` atau URL GitHub Pages kamu, lalu masukkan data demo berikut:
- **Passcode Rahasia:** `151026`
- **Pertanyaan Verifikasi:** *Apa makanan yang selalu kamu pesan kalau kita jalan?*
- **Jawaban Verifikasi:** `mie ayam`

---

## 🛠️ Cara Mengisi Konten Rahasiamu Sebelum Deploy ke GitHub

Agar surat cinta, pujian, nomor WhatsApp, dan momen spesialmu **tidak terbaca di source code publik GitHub**:

1. Buka `index.html` di browser (Chrome/Edge/Firefox).
2. Tekan `F12` (atau Klik Kanan -> **Inspect**) dan buka tab **Console**.
3. Ketik `generateEncryptedData()` lalu tekan **Enter** untuk melihat template lengkapnya.
4. Edit template tersebut dengan isi punyamu (nama panggilan, nomor WA format `628...`, tanggal spesial format `YYYY-MM-DDTHH:MM:SS`, 5 pujian, 3 voucher, surat rahasia, serta passcode & jawaban verifikasi pilihanmu), lalu jalankan di Console:
   ```js
   generateEncryptedData({
     recipientName: "Nama Dia",
     senderName: "Nama Kamu",
     whatsappNumber: "6281234567890",
     specialDate: "2026-10-15T19:00:00",
     introNote: "Pesan pembuka...",
     compliments: ["Pujian 1", "Pujian 2", "Pujian 3", "Pujian 4", "Pujian 5"],
     vouchers: [ /* ...3 voucher... */ ],
     secretLetter: "Surat rahasia...",
     finaleQuestion: "Boleh gak aku jadi orang favoritmu mulai hari ini?",
     waReplyYesText: "Iyaa, mau banget! ❤️"
   }, "PASSCODE_BARU", "jawaban verifikasi")
   ```
5. Salin hasil `const SECURITY = { ... }` yang muncul di Console, lalu tempelkan untuk menggantikan bagian `SECURITY` di file `app.js`.
6. Sesuaikan juga teks publik di bagian `CONFIG` paling atas di `app.js` (`vaultRecipientNickname`, `passcodeHint`, `verifyQuestion`, `verifyHint`).

---

## 🎵 Menambahkan Musik Latar (`music.mp3`)
- Taruh file audio instrumental lembut dengan nama `music.mp3` di folder yang sama dengan `index.html`.
- Jika `music.mp3` belum ada, aplikasi secara otomatis memutar melodi *music-box* pastel lembut menggunakan **Web Audio API** saat vault berhasil dibuka.

---

## 🌐 Cara Deploy Gratis 24/7 ke GitHub Pages
1. Buat repository baru di GitHub (misal: `for-you`).
2. Upload seluruh isi folder ini (`index.html`, `styles.css`, `app.js`, dan opsional `music.mp3`) ke branch `main`.
3. Masuk ke **Settings** -> **Pages** -> **Build and deployment** -> pilih **Deploy from a branch** -> **main / (root)** -> **Save**.
4. Tunggu ~1 menit, link eksklusifmu siap dibagikan!
