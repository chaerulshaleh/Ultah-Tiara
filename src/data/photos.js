/**
 * =======================================================================
 * DAFTAR FOTO KENANGAN (PAGE 3)
 * =======================================================================
 * Untuk ganti / tambah foto:
 *  1. Taruh file foto di folder  public/photos/
 *  2. Tambah / ubah satu blok { ... } di bawah ini
 *     - image          : path foto, contoh "/photos/nama-file.jpg"
 *     - title          : judul di kartu
 *     - caption        : keterangan singkat (tampil di kartu carousel)
 *     - story          : cerita lengkap (tampil saat foto diklik)
 *     - objectPosition : opsional, mengatur bagian foto yang tampil di kartu
 */
export const photoGallery = [
  {
    id: 1,
    story: "Kamu bukan cuma hadir untuk singgah di satu bab cerita, tapi menjadi bagian yang diam diam menyatu dengan langkahku, menemani di setiap musim, menopang saat aku mulai goyah, dan mengubah seluruh perjalanan hidupku menjadi rumah untuk pulang ✨",
    image: "/photos/tiara-art.jpg", // Foto Tiara yang kamu unggah
    title: "Wanita Paling Cantik",
    caption: "Kamu bukan cuma hadir untuk singgah di satu bab cerita, tapi menjadi bagian yang diam diam menyatu dengan langkahku, menemani di setiap musim, menopang saat aku mulai goyah, dan mengubah seluruh perjalanan hidupku menjadi rumah untuk pulang ✨",
    category: "Foto Kamu"
  },
  {
    id: 2,
    story: "Terkadang aku suka balik lagi ke ingatan tentang foto pertama kita, awal mula yang tampak biasa, padahal di situlah momen pertama kita ketemu lagi setelah sekian lama ldr an sayangg.",
    image: "/photos/foto-pertama.jpg",
    title: "Kita Berdua",
    caption: "Terkadang aku suka balik lagi ke ingatan tentang foto pertama kita, awal mula yang tampak biasa, padahal di situlah momen pertama kita ketemu lagi setelah sekian lama ldr an sayangg.",
    category: "Foto Pertama Kita",
    objectPosition: "center 18%",
  },
  {
    id: 3,
    story: "Ini pas awal awal kita ke gramedia sayangg, kamu mau ngasih liat buku laut bercerita, sedangkan aku mau unjukin antara fajar dan senja, tapi bukunya kosong huhuh.",
    image: "/photos/kencan.jpg",
    title: "Kutu Buku",
    caption: "Ini pas awal awal kita ke gramedia sayangg, kamu mau ngasih liat buku laut bercerita, sedangkan aku mau unjukin antara fajar dan senja, tapi bukunya kosong huhuh.",
    category: "Kencan",
    objectPosition: "center 32%",
  },
  {
    id: 4,
    story: "Ini dia photobooth kita ayanggg, fotoo kitaa boooth....",
    image: "/photos/photobooth.jpg",
    title: "Foto couple kita",
    caption: "Ini dia photobooth kita ayanggg, fotoo kitaa boooth....",
    category: "Photobooth",
    objectPosition: "center 18%",
  },
  {
    id: 5,
    story: "Ini foto sebelum ayangg sulap hehe, foto ini juga ayangg ninggalin akuu, jadinyaa kitaa jauhh lagii, kok ayangg jahat sih? 🥺",
    image: "/photos/foto-berdua.jpg",
    title: "Setelah Seharian",
    caption: "Ini foto sebelum ayangg sulap hehe, foto ini juga ayangg ninggalin akuu, jadinyaa kitaa jauhh lagii, kok ayangg jahat sih? 🥺",
    category: "Momen Kita",
    objectPosition: "center 22%",
  },
];