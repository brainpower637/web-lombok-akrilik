# Lombok Akrilik – Website

Website statis (HTML, CSS, JavaScript) tanpa framework. Cukup buka di browser atau upload ke hosting.

## Menjalankan di VS Code
1. Buka folder ini: **File → Open Folder**.
2. Install ekstensi yang disarankan (VS Code akan menawarkan otomatis): **Live Server** dan **Prettier**.
3. Klik kanan `index.html` → **Open with Live Server**.

## Struktur folder
```
lombok-akrilik/
├── index.html        Beranda
├── produk.html       Semua produk, filter kategori, pencarian
├── detail.html       Detail produk (?p=slug-produk)
├── css/style.css     Semua gaya (warna ada di bagian :root)
├── js/
│   ├── config.js     Kontak & pengaturan umum  ← edit di sini
│   ├── products.js   Daftar kategori & produk  ← edit di sini
│   ├── utils.js      Fungsi bantu
│   ├── layout.js     Header & footer (satu kali tulis)
│   ├── home.js       Skrip beranda
│   ├── catalog.js    Skrip halaman produk
│   └── detail.js     Skrip halaman detail
└── images/
    ├── logo.png, favicon.png, toko.jpg
    ├── banner/       Gambar slider beranda
    └── produk/       Foto produk (nama file = slug + .jpg)
```

## Yang paling sering diedit
- **Nomor WA, sosmed, email, maps** → `js/config.js`
- **Tambah/ubah produk** → `js/products.js` (foto ke `images/produk/<slug>.jpg`)
- **Warna tema** → `css/style.css`, bagian `:root`
- **Isi header/footer** → `js/layout.js`
