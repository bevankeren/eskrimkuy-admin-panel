# EskrimKuy Admin Panel

Admin panel untuk manajemen toko es krim EskrimKuy. Dipakai oleh admin tiap cabang untuk pantau performa toko dan tanya-tanya ke chatbot AI soal data bisnis secara real-time.

## Tentang Proyek

EskrimKuy punya sistem loyalty program yang jalan di dua platform:

- **Bot Telegram** buat pelanggan — daftar member, kirim foto struk buat klaim token, tukar token sama hadiah. Semua diproses otomatis lewat workflow automation (n8n).
- **Admin Panel** (repo ini) — dashboard web buat admin cabang. Bisa lihat ringkasan data toko dan ngobrol sama chatbot AI yang jawab berdasarkan data asli dari database.

Website ini murni frontend. Semua logic backend ditangani n8n, dan semua data disimpan di Supabase (PostgreSQL).

## Fitur

- **Login per cabang** — tiap cabang punya akun admin sendiri (Jakarta, Bogor, Depok, Tangerang)
- **Dashboard real-time** — total pelanggan, transaksi hari ini, pendapatan bulan ini, token yang sudah diklaim
- **Grafik pendapatan** — line chart pendapatan 7 hari terakhir
- **Grafik transaksi** — bar chart perbandingan transaksi antar cabang
- **Tabel transaksi terbaru** — 5 transaksi terakhir lengkap dengan metode pembayaran
- **Chatbot AI** — tanya apa aja soal data toko, dijawab berdasarkan data aktual dari database
- **Responsive** — bisa diakses dari desktop maupun mobile

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend | Next.js 16, Tailwind CSS v4, Recharts |
| Backend | n8n (workflow automation via webhook) |
| Database | Supabase (PostgreSQL) |
| AI | Groq / OpenRouter via n8n AI Agent |
| Hosting | Vercel |
| Design | Google Stitch → implementasi manual |

## Arsitektur

```
┌─────────────┐     webhook      ┌──────────┐     query      ┌───────────┐
│   Browser   │ ───────────────► │   n8n    │ ─────────────► │ Supabase  │
│  (Next.js)  │ ◄─────────────── │ Workflow │ ◄───────────── │ (Postgres)│
└─────────────┘     response     └──────────┘     result     └───────────┘
```

Website tidak pernah akses database langsung. Semua request dikirim ke n8n webhook, n8n yang query Supabase dan return hasilnya. Chatbot pakai AI Agent di n8n yang bisa baca data dari berbagai tabel untuk jawab pertanyaan admin.

## Halaman

| Route | Fungsi |
|-------|--------|
| `/login` | Halaman login admin |
| `/dashboard` | Dashboard utama dengan statistik dan grafik |
| `/dashboard/chatbot` | Chat dengan AI assistant |

## Design

UI pakai gaya Neumorphism (Soft UI) dengan palet warna pink pastel khas EskrimKuy. Font yang dipakai Plus Jakarta Sans. Desain awal dibuat di Google Stitch, lalu diimplementasikan ke Next.js + Tailwind CSS secara manual.

## Setup

```bash
git clone https://github.com/username/eskrimkuy-admin.git
cd eskrimkuy-admin
npm install
```

Buat file `.env.local` di root project:

```
NEXT_PUBLIC_N8N_WEBHOOK_URL=https://your-n8n-instance.app.n8n.cloud/webhook
```

Jalankan:

```bash
npm run dev
```

Buka `http://localhost:3000`.

## Struktur Folder

```
src/
├── app/
│   ├── globals.css                 # Theme & design tokens
│   ├── layout.tsx                  # Root layout
│   ├── page.tsx                    # Redirect ke login
│   ├── login/
│   │   └── page.tsx                # Form login
│   └── dashboard/
│       ├── layout.tsx              # Sidebar + auth guard
│       ├── page.tsx                # Dashboard statistik
│       └── chatbot/
│           └── page.tsx            # Chat AI
├── components/
│   ├── Sidebar.tsx                 # Navigasi desktop
│   └── MobileHeader.tsx            # Header mobile
└── lib/
    ├── auth.ts                     # Login & session
    └── api.ts                      # API calls ke n8n
```

## Database

Database EskrimKuy terdiri dari 16 tabel di Supabase. File SQL untuk build dari nol ada di folder terpisah (`sql/`):

1. `01_tabel_utama.sql` — tabel master (cabang, menu, hadiah, admin, dll)
2. `02_tabel_operasional.sql` — pelanggan, kasir, transaksi, ulasan
3. `03_views_dan_functions.sql` — views untuk kompatibilitas bot Telegram
4. `04_seed_dan_dummy.sql` — data awal + dummy data (~300 rows)

## Ekosistem EskrimKuy

Proyek ini bagian dari sistem yang lebih besar:

| Komponen | Keterangan |
|----------|------------|
| Bot Telegram | Workflow n8n untuk pelanggan (daftar, klaim token, tukar hadiah) |
| Admin Panel | Website ini |
| Database | Supabase — 16 tabel + views |
| Workflow n8n | 2 workflow (1 bot pelanggan, 1 admin API) |
