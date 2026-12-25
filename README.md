# SAN SOLUTIONS — Personal Financial Suite

Aplikasi web manajemen keuangan untuk memantau budget bulanan, membuat proyeksi pengeluaran, mencatat realisasi harian, dan melacak tabungan secara real-time di desktop maupun ponsel.

## Struktur File

- `index.html` — Entry point untuk **GitHub Pages** (sinkron dengan file HTML utama)
- `San Solutions Personal Financial Suite.html` — File frontend utama (HTML + Tailwind CSS + JavaScript)
- `config.js` — Tempat mengisi `SUPABASE_URL` dan `SUPABASE_ANON_KEY`
- `supabase_schema.sql` — Skema PostgreSQL + **Row Level Security (RLS)** untuk Supabase
- `server.py` & `schema.sql` — *(Opsional)* Alternatif backend self-hosted (Python 3 stdlib + SQLite)

---

## Panduan Deploy Gratis (Supabase + GitHub Pages)

Anda **tidak perlu install Python** di komputer untuk cara ini.

### Langkah 1 — Siapkan Supabase
1. Buat akun & project baru gratis di [supabase.com](https://supabase.com).
2. Buka menu **SQL Editor → New query**, paste seluruh isi [supabase_schema.sql](supabase_schema.sql), lalu klik **Run**.
3. Buka **Project Settings → API**, lalu salin:
   - **Project URL** (contoh: `https://xxxxx.supabase.co`)
   - **anon / publishable key** *(JANGAN pernah pakai `service_role` key di frontend!)*
4. *(Opsional untuk testing cepat)* Di **Authentication → Providers → Email**, Anda bisa mematikan sementara **Confirm email** agar user baru bisa langsung login tanpa verifikasi email.

### Langkah 2 — Isi `config.js`
Buka file `config.js` lalu isi nilai yang tadi disalin:

```js
window.SAN_CONFIG = {
  SUPABASE_URL: 'https://xxxxx.supabase.co',
  SUPABASE_ANON_KEY: 'eyJ...atau_sb_publishable_...'
};
```

> **Catatan keamanan:** `anon` / `publishable` key memang aman digunakan di browser/GitHub Pages **selama Row Level Security (RLS) aktif** (sudah diatur di `supabase_schema.sql`). Jangan pernah membagikan `service_role` key.

### Langkah 3 — Upload ke GitHub & Aktifkan GitHub Pages
1. Buat repository baru di [github.com](https://github.com) lalu upload semua file utama (`index.html`, `config.js`, `supabase_schema.sql`, `README.md`, `.gitignore`).
2. Di repository GitHub, buka **Settings → Pages**.
3. Pada **Source**, pilih **Deploy from a branch** → Branch **`main`**, folder **`/ (root)`** → **Save**.
4. Tunggu 1–2 menit; website Anda akan online gratis dengan HTTPS di:
   `https://<username>.github.io/<nama-repo>/`

### Langkah 4 — Hubungkan URL GitHub Pages ke Supabase
1. Kembali ke dashboard Supabase → **Authentication → URL Configuration**.
2. Isi **Site URL** dengan URL GitHub Pages Anda:
   `https://<username>.github.io/<nama-repo>/`
3. Tambahkan URL yang sama ke **Redirect URLs** → **Save**.

Sekarang website bisa dibuka dari HP, laptop, dan digunakan oleh siapa saja dengan akun & data masing-masing yang terisolasi aman.

---

## Alternatif Opsional: Backend Lokal (`server.py`)
Jika suatu saat ingin menjalankan backend sendiri tanpa Supabase (membutuhkan Python 3):
```bash
python server.py
```
File `data/san_solutions.db` sudah otomatis di-ignore di `.gitignore` agar data pengguna tidak ikut terunggah ke repository publik.
