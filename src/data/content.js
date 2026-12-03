/**
 * =======================================================================
 * TEKS SETIAP HALAMAN
 * =======================================================================
 * Semua ucapan / label di 5 halaman ada di sini. Ubah teks di dalam
 * tanda kutip sesuai keinginanmu, tidak perlu menyentuh file komponen.
 */

export const pages = {
  // ─── PAGE 1 : Birthday Welcome ───
  welcome: {
    headlineTop: "Happy 23rd birthday,",
    // nama diambil dari siteConfig.girlfriendName
    subtitle:
      "Hari ini dunia pernah menghadiahkan satu bagian terbaiknya, dan kebetulan, bagian itu menjadi alasan paling hangat di setiap hariku.",
    sliderLabel: "Tahan hatinya sampai penuh",
    sliderHint: "tekan dan tahan, jangan dilepas dulu ya 💗",
  },

  // ─── PAGE 2 : Make a Wish ───
  wish: {
    tag: "Make a Wish (Halaman 2 / 5)",
    title: "Tiup 23 Lilinnya Yaa Sayang 🎂",
    description:
      "Tutup mata sebentar, simpan satu doa paling tulus yang mau kamu bawa untuk hari hari ke depannya, lalu ketuk lilinnya satu per satu.",
    counterSuffix: "Lilin Yang Padam",
    turnOffAll: "Padamkan Semua Lilin",
    lightAll: "Nyalakan Semua Lilin",
    lockedHint: "Tiup dulu semua lilin nya ya, baru kadonya ikut kebuka. Aku di sini ikut nge aamiinin ✨",
    doneTitle: "Make your best wish, then let it slowly become a reality.",
    doneText:
      "Semoga di usia ke-23 ini, semua doa dan impianmu pelan-pelan dikabulkan Allah dengan cara yang paling indah. Aamiin ❤️",
    nextLabel: "Lanjut ke Kenangan Kita 📸",
    nextSublabel: "Semua lilin sudah padam, lanjut yuk",
    prevLabel: "Kembali ke Awal",
  },

  // ─── PAGE 3 : Our Memories ───
  memories: {
    tag: "Our Memories (Halaman 3 / 5)",
    title: "Kenangan Kita 📸",
    hint: "Geser ke samping, ketuk foto buat baca ceritanya",
    modalFooter: "Kenangan Manis Kita",
    nextLabel: "Lanjut ke Kado Terakhir 🎁",
    nextSublabel: "Masih ada satu kejutan lagi",
    prevLabel: "Kembali ke Lilin",
  },

  // ─── PAGE 4 : The Last Gift ───
  gift: {
    tag: "The Last Gift (Halaman 4 / 5)",
    title: "Satu Kado Terakhir 🎁",
    hintClosed: "Ketuk kadonya sayang",
    hintOpened: "Ada surat di dalamnya. Ketuk amplopnya ya 💌",
    hintRead: "Ketuk amplop kalau mau baca lagi",
    letterDateLabel: "03 Januari 2027",
    closeLetter: "Tutup Surat",
    sendHearts: "Kirim Hati Lagi 💕",
    nextLabel: "Lanjut ke Penutup ✨",
    nextSublabel: "Tombol aktif setelah suratnya kamu buka",
    prevLabel: "Kembali ke Kenangan",
  },

  // ─── PAGE 5 : Final Moment ───
  finale: {
    tag: "Final Moment (Halaman 5 / 5)",
    title: "Terima Kasih Sayang 💖",
    lines: [
      "Terima kasih sudah menemani tiap halaman kecil ini sampai habis.",
      "Di antara sekian banyak hari yang berlalu, hari ulang tahunmu selalu punya tempat spesial, bukan cuma buat kamu, tapi juga buat aku yang diam diam selalu bersyukur bisa hadir di ceritamu.",
    ],
    closingLine: "Selamat ulang tahun ke-23. Aku sayang kamu, hari ini, esok dan seterusnya.",
    moreHearts: "Hujan Hati Lagi 💕",
    restartLabel: "Ulangi dari Awal",
    restartSublabel: "Mulai perjalanan kejutan dari halaman pertama",
    prevLabel: "Kembali ke Kado",
  },
};
