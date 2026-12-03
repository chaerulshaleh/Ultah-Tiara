/**
 * =======================================================================
 * WARNA TEMA & BACKGROUND
 * =======================================================================
 * - Warna utama website ada di tailwind.config.js (romantic / roseGold / champagne).
 * - Background utama halaman: public/bg-couple.jpg (ganti file-nya kalau mau).
 * - Warna di bawah ini mengatur latar surat di Page 4 (suasana sunset & lavender).
 */

export const theme = {
  mainBackground: "/bg-couple.jpg",

  letter: {
    // gradasi langit senja dari atas ke bawah
    sky: ["#3a3560", "#7b5a82", "#d9806a", "#f3b66f", "#8a5f86", "#33274f"],
    sun: "rgba(255, 196, 120, 0.55)",
    lavenderDark: "#4a3a78",
    lavenderLight: "#8d73b8",
    paper: "#fffaf1",
    paperInk: "#4a3b43",
    accent: "#a01650",
  },
};
