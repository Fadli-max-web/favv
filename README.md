# Someone Special — Personal Website

Halaman digital minimalis, elegan, dan personal untuk mengapresiasi seseorang yang berharga. Dibangun murni dengan HTML, CSS, dan JavaScript vanilla — tanpa framework, tanpa backend.

## Cara Menjalankan

Cukup buka `index.html` di browser. Untuk hasil terbaik (agar musik & lazy-load bekerja normal), jalankan lewat local server, misalnya:

```bash
# Python
python3 -m http.server 8080

# lalu buka
http://localhost:8080
```

## Cara Mengganti Konten

### 1. Foto
Ganti file di `assets/images/` dengan foto asli, gunakan nama file yang sama persis:

| File | Digunakan di |
|---|---|
| `foto-utama.jpg` | Hero section (foto besar pertama) |
| `foto-1.jpg` – `foto-6.jpg` | Section "About" & "Favorite Frames" (bento gallery) |
| `photobox-1.jpg` – `photobox-4.jpg` | Section "A Few Frames Together" (photobox) |
| `foto-terakhir.jpg` | Section penutup "For You." |

> Saat ini folder `assets/images/` berisi **placeholder gradient** bertuliskan nama filenya (dibuat otomatis) — silakan ganti dengan foto asli kapan pun. Jika sebuah file foto tidak ditemukan, website akan otomatis menampilkan kotak gradient sebagai fallback (tidak akan pecah/broken image).

### 2. Musik
Tambahkan file audio ke:
```
assets/audio/music.mp3
```
Musik **tidak autoplay** — akan muncul tombol "Play the Music" di kanan bawah dan pengunjung memilih sendiri untuk memutar. Jika file belum ada, tombol musik akan otomatis tersembunyi.

### 3. Teks
Semua teks (heading, subheading, caption, pesan) ada langsung di `index.html`, tinggal cari dan edit sesuai kebutuhan. Beberapa bagian penting:
- Hero: `<h1 class="hero-title">` dan `<p class="hero-sub">`
- About: `<p class="lede">` dan 4 highlight kecil
- Little Things: 4 card (`.lt-card`)
- A Small Message: `#letter-text`
- Random Memory: daftar caption ada di `assets/js/script.js` (variabel `memoryPhotos`)

### 4. Warna
Semua warna didefinisikan sebagai CSS variable di bagian atas `assets/css/style.css` (`:root`), jadi tinggal ubah nilai hex di sana untuk mengubah keseluruhan tema:

```css
--midnight: #0b1424;
--navy: #101d33;
--dark-blue: #16273f;
--soft-blue: #4c6d97;
--lavender: #c7c0e6;
```

## Fitur

- Hero cinematic dengan fade-in
- Section "Someone Special" (about)
- Galeri "Favorite Frames" — bento grid + lightbox fullscreen (klik foto, panah kiri/kanan, Escape untuk tutup)
- "Little Things" — 4 card minimalis dengan hover
- "A Few Frames Together" — photobox bergaya polaroid + modal galeri penuh
- "A Small Message" — reveal teks kata-per-kata saat discroll
- "One Random Memory" — tombol yang menampilkan foto & caption acak
- Music controller mengambang, tidak memaksa autoplay
- Scroll progress bar, back-to-top, smooth scroll, scroll reveal, lazy loading, subtle parallax, mobile nav, page loading animation

## Struktur Folder

```
romance-website/
├── index.html
├── assets/
│   ├── css/style.css
│   ├── js/script.js
│   ├── images/ (12 foto)
│   └── audio/music.mp3   ← tambahkan file musikmu di sini
└── README.md
```

Dibuat dengan sedikit pemikiran dan banyak apresiasi.
