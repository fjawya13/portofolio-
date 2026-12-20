# Interactive Logo Design Portfolio

Website portofolio desain logo interaktif bertema *dark mode* modern dengan efek partikel latar belakang, kartu logo melayang (*floating & 3D tilt*), filter kategori, modal detail *glassmorphism* lengkap dengan filosofi & peruntukan logo, serta fitur salin kode warna HEX.

## Struktur Folder
```text
portfolio-logo/
├── index.html          # Halaman utama portofolio
├── assets/
│   ├── style.css       # Styling kustom, efek glassmorphism & animasi melayang
│   └── script.js       # Data logo, interaksi modal, filter & efek 3D tilt
└── README.md           # Panduan penggunaan & deploy GitHub Pages
```

## Cara Upload ke GitHub & Aktifkan GitHub Pages
1. Buat repository baru di GitHub (misalnya: `portfolio-logo`).
2. Ekstrak file `.zip` ini, lalu upload seluruh isi foldernya (`index.html`, folder `assets/`, dan `README.md`) ke repository tersebut.
3. Buka menu **Settings** > **Pages** di repository GitHub Anda.
4. Pada bagian **Build and deployment** -> **Source**, pilih **Deploy from a branch**.
5. Pilih branch **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
6. Tunggu beberapa saat hingga tautan website aktif (biasanya `https://username.github.io/portfolio-logo/`).

## Cara Mengganti / Menambah Logo Permanen
Buka file `assets/script.js` dan edit array `logos`. Anda bisa mengganti properti `svg` dengan gambar asli menggunakan `imageUrl: "assets/nama-logo.png"`.
