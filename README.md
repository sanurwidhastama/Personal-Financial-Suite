# SAN SOLUTIONS — Personal Financial Suite (PFS)

**SAN SOLUTIONS — Personal Financial Suite (PFS)** adalah aplikasi web progresif (PWA) yang dirancang untuk membantu pengguna merencanakan anggaran bulanan, mencatat pengeluaran harian, dan memantau perkembangan tabungan dalam satu dasbor yang praktis dan responsif.

**Akses Langsung:** [sanurwidhastama.github.io/Personal-Financial-Suite](https://sanurwidhastama.github.io/Personal-Financial-Suite/)

## Tujuan Proyek

Proyek ini dibuat untuk memberikan solusi pencatatan keuangan pribadi yang ringan, mudah diakses di berbagai perangkat (desktop maupun ponsel), dan fokus pada pengendalian arus kas harian. Dengan memisahkan perencanaan anggaran, pencatatan transaksi, dan analisis performa, pengguna dapat menjaga pengeluaran tetap berada di batas aman setiap harinya.

## Fitur Utama

* **Perencanaan Anggaran (Spending):** Mengatur alokasi anggaran bulanan berdasarkan kategori, lengkap dengan kalkulator proyeksi dan batas aman pengeluaran harian.
* **Pencatatan Harian (Expenditure):** Mencatat pengeluaran sehari-hari dengan dukungan **Mode Cepat** dan **Mode Rincian**, filter transaksi (termasuk filter catatan), kalender indikator kategori, serta panel catatan harian.
* **Dasbor & Analisis (Dashboard):** Menampilkan ringkasan mingguan, grafik alokasi anggaran, tren tabungan, perbandingan performa antarbulan, serta riwayat surplus bulanan.
* **Peringatan Batas Aman:** Notifikasi otomatis di bagian atas layar ketika pengeluaran harian mendekati atau melewati batas aman yang telah ditetapkan.
* **Dukungan PWA & Tema:** Dapat dipasang di layar utama perangkat layaknya aplikasi bawaan, mendukung mode terang dan gelap (Light/Dark Mode), serta tetap menjaga sesi pengguna hingga keluar secara manual.

## Teknologi yang Digunakan

* **Frontend:** HTML, CSS, JavaScript (Vanilla & Responsive Layout)
* **Penyimpanan & Sinkronisasi:** Dukungan penyimpanan lokal browser (`localStorage`) dan skema basis data **Supabase** (`supabase_schema.sql`)
* **Progressive Web App (PWA):** `manifest.json` dan Service Worker (`sw.js`) untuk akses cepat dan ikon aplikasi kustom

## Struktur File Utama

* `index.html` — Halaman utama aplikasi web
* `config.js` — Konfigurasi koneksi layanan/aplikasi
* `supabase_schema.sql` — Skema tabel database untuk Supabase
* `manifest.json` & `sw.js` — Konfigurasi instalasi dan caching PWA
* `favicon.svg`, `icon-192.png`, `icon-512.png` — Aset ikon aplikasi
* `Pre Launch/` — Arsip versi pengembangan awal sebelum rilis utama

## Cara Menggunakan & Menjalankan secara Lokal

Aplikasi ini dapat langsung digunakan tanpa instalasi melalui [Live Demo di GitHub Pages](https://sanurwidhastama.github.io/Personal-Financial-Suite/). Jika ingin menjalankannya secara lokal:

1. **Unduh atau clone repositori:**
   ```bash
   git clone [https://github.com/sanurwidhastama/personal-financial-suite.git](https://github.com/sanurwidhastama/personal-financial-suite.git)
   ```
2. **Buka folder proyek** dan sesuaikan pengaturan pada file `config.js` apabila ingin menghubungkannya ke proyek Supabase milikmu (jalankan `supabase_schema.sql` di SQL Editor Supabase jika menggunakan database cloud).
3. **Jalankan melalui Live Server** (misalnya ekstensi Live Server di Visual Studio Code) agar fitur PWA dan Service Worker dapat berjalan dengan baik.

## Riwayat Pembaruan (Changelog)

### v1.0.0 — Desember 2026
* Rilis publik pertama **SAN SOLUTIONS — Personal Financial Suite (PFS)** melalui GitHub Pages.
* Dukungan PWA (`manifest.json` dan `sw.js`) agar bisa dipasang di layar utama perangkat.
* Fitur lengkap tab **Spending**, **Expenditure** (Mode Cepat & Mode Rincian), dan **Dashboard**.
* Integrasi skema database **Supabase** (`supabase_schema.sql`) serta dukungan `localStorage`.

---

## Pengembang

Dikembangkan oleh **Sanur Widhastama** — [Instagram (@sanurkang)](https://instagram.com/sanurkang)