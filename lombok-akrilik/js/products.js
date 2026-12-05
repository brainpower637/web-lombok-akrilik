/**
 * DATA KATEGORI & PRODUK
 * -----------------------------------------------------------
 * Cara menambah produk:
 * 1. Taruh fotonya di folder images/produk/ (contoh: papan-baru.jpg)
 * 2. Tambah satu blok { ... } di bawah. Nama file foto HARUS
 *    sama dengan "slug" + ".jpg".
 * 3. "category" harus sama persis dengan salah satu isi CATEGORIES.
 */
window.CATEGORIES = [
  "Akrilik & Grafir",
  "Neon Box & Plank",
  "Huruf Timbul",
  "Plakat & Papan Nama",
  "Nomor & Nama Ruangan",
  "Logo & Gantungan Kunci",
  "Decal & Sticker",
  "Variasi Motor & Mobil",
];

window.PRODUCTS = [
  {
    slug: "huruf-timbul-led",
    name: "Huruf Timbul LED",
    category: "Huruf Timbul",
    description: "Huruf timbul menyala dengan lampu LED, terlihat jelas dari jauh untuk papan nama toko dan kantor.",
    specs: ["Bahan: akrilik + lampu LED", "Warna: bebas pilih", "Ukuran: custom"],
  },
  {
    slug: "huruf-timbul-stainless",
    name: "Huruf Timbul Stainless",
    category: "Huruf Timbul",
    description: "Huruf timbul stainless mengkilap yang tahan lama dan tampil elegan.",
    specs: ["Bahan: stainless", "Finishing: mirror / gold / hitam", "Ukuran: custom"],
  },
  {
    slug: "cutting-akrilik",
    name: "Cutting Akrilik",
    category: "Akrilik & Grafir",
    description: "Potong akrilik dengan laser sesuai desain untuk dekorasi, souvenir, dan display.",
    specs: ["Bahan: akrilik berbagai warna", "Ketebalan: sesuai kebutuhan", "Desain: kirim file atau referensi"],
  },
  {
    slug: "grafir-akrilik",
    name: "Grafir Akrilik (Lampu Tidur)",
    category: "Akrilik & Grafir",
    description: "Grafir gambar dan tulisan pada akrilik, cocok untuk lampu tidur, hadiah, dan dekorasi.",
    specs: ["Bahan: akrilik bening", "Hasil: grafir halus", "Tambahan: base kayu + lampu LED"],
  },
  {
    slug: "neon-box",
    name: "Neon Box",
    category: "Neon Box & Plank",
    description: "Neon box nama toko yang menyala terang, bisa satu atau dua sisi dengan berbagai bentuk.",
    specs: ["Bahan: rangka + akrilik susu", "Lampu: LED", "Bentuk: bulat / kotak / custom"],
  },
  {
    slug: "plakat-penghargaan",
    name: "Plakat Penghargaan",
    category: "Plakat & Papan Nama",
    description: "Plakat penghargaan untuk instansi, sekolah, dan perusahaan dengan tulisan serta logo custom.",
    specs: ["Bahan: akrilik + box beludru", "Cetak: full color", "Ukuran: pilihan"],
  },
  {
    slug: "papan-nama",
    name: "Papan Nama Meja Akrilik",
    category: "Plakat & Papan Nama",
    description: "Papan nama meja dan tempat brosur akrilik bening, rapi untuk meja resepsionis dan kasir.",
    specs: ["Bahan: akrilik bening", "Model: L / tent card", "Ukuran: custom"],
  },
  {
    slug: "nomor-rumah",
    name: "Nomor Rumah",
    category: "Nomor & Nama Ruangan",
    description: "Nomor rumah akrilik modern, bisa dibuat menyala dengan lampu LED di belakangnya.",
    specs: ["Bahan: akrilik hitam", "Opsi: backlight LED", "Ukuran: custom"],
  },
  {
    slug: "nama-ruangan",
    name: "Nama Ruangan",
    category: "Nomor & Nama Ruangan",
    description: "Sign nama ruangan lengkap dengan logo perusahaan untuk kantor, sekolah, dan klinik.",
    specs: ["Bahan: akrilik putih + cetak", "Ukuran: custom", "Pemasangan: tempel / gantung"],
  },
  {
    slug: "gantungan-kunci",
    name: "Gantungan Kunci",
    category: "Logo & Gantungan Kunci",
    description: "Gantungan kunci akrilik dengan desain atau logo sesuai pesanan, cocok untuk souvenir.",
    specs: ["Bahan: akrilik", "Bentuk: bulat / kotak / custom", "Cetak: full color"],
  },
  {
    slug: "logo-akrilik",
    name: "Logo Akrilik",
    category: "Logo & Gantungan Kunci",
    description: "Logo usaha dari akrilik hitam dan gold mirror untuk dinding, resepsionis, dan display.",
    specs: ["Bahan: akrilik hitam + gold mirror", "Ukuran: custom", "Desain: sesuai logo"],
  },
  {
    slug: "decal-motor",
    name: "Decal Motor",
    category: "Decal & Sticker",
    description: "Emblem dan decal motor timbul dengan finishing chrome atau warna, sesuai desain.",
    specs: ["Bahan: akrilik / vinyl", "Warna: gold / chrome / custom", "Desain: custom"],
  },
  {
    slug: "sticker-logo",
    name: "Sticker Logo",
    category: "Decal & Sticker",
    description: "Sticker dan sign logo untuk usaha, parkiran, kaca toko, dan kendaraan.",
    specs: ["Bahan: vinyl / akrilik", "Proses: print / cutting", "Ukuran: custom"],
  },
  {
    slug: "variasi-motor",
    name: "Variasi Motor",
    category: "Variasi Motor & Mobil",
    description: "Variasi motor, plat nomor custom, dan cutting sticker agar tampilan lebih personal.",
    specs: ["Bahan: akrilik / vinyl", "Proses: cutting / print", "Desain: custom"],
  },
  {
    slug: "variasi-mobil",
    name: "Variasi Mobil",
    category: "Variasi Motor & Mobil",
    description: "Variasi mobil dan plat nomor custom dengan huruf timbul, dari tulisan kecil sampai logo.",
    specs: ["Bahan: akrilik / vinyl", "Proses: cutting / print", "Desain: custom"],
  },
];
