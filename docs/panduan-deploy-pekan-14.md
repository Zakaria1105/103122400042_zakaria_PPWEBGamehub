# Panduan Deployment Full-Stack Production — GAMEHUB (Pekan 14)

Panduan singkat ini menyiapkan deployment penuh aplikasi **GAMEHUB** menggunakan arsitektur tiga komponen gratis yang umum dipakai di production:

1. **Database Terkelola (PostgreSQL Production)**: **Neon** (`neon.tech`) atau **Supabase** (`supabase.com`)
2. **Backend API (NestJS + Prisma + JWT + AI)**: **Render** (`render.com`, didukung `render.yaml`) atau **Railway**
3. **Frontend Storefront (React 19 + Vite)**: **Vercel** (`vercel.com`, didukung `vercel.json`)

---

## 1. Setup Database Production (Neon / Supabase PostgreSQL)

1. Buat project baru di **Neon** atau **Supabase** dan salin **PostgreSQL Connection String** (pastikan menyertakan `?sslmode=require` untuk koneksi TLS aman):
   ```text
   postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require
   ```
2. **Perbedaan Migrasi Lokal vs Production**:
   - **Di lokal (`development`)**: memakai `npx prisma migrate dev --name ...` karena command ini membuat file migrasi baru di `backend/prisma/migrations/` dan dapat melakukan *reset database* bila terjadi *schema drift*.
   - **Di production**: **WAJIB** memakai `npx prisma migrate deploy` (tidak pernah `migrate dev` atau `db push`). Command ini hanya mengeksekusi file SQL migrasi yang sudah terversi di `backend/prisma/migrations/` secara deterministik tanpa menghapus data production.
3. **Seeding Data Awal (Opsional, 1x setelah migrasi pertama)**:
   Jalankan dari terminal lokal dengan `DATABASE_URL` diarahkan sementara ke DB production (atau melalui Shell Render):
   ```bash
   cd backend
   npx prisma migrate deploy
   npm run prisma:seed
   ```
   Script `prisma/seed.ts` memakai `upsert` sehingga aman dijalankan ulang dan langsung mengisi 16 game awal + akun awal ter-hash `bcrypt`.

---

## 2. Deploy Backend di Render (atau Railway)

1. Hubungkan repository GitHub ke **Render → New → Web Service** (atau gunakan **Blueprint** dari `render.yaml`).
2. Gunakan konfigurasi berikut:
   - **Root Directory**: `backend`
   - **Build Command**: `npm ci && npm run build` *(otomatis menjalankan `prisma generate && nest build`)*
   - **Start Command**: `npx prisma migrate deploy && npm run start:prod` *(menjalankan migrasi production lalu `node dist/main` yang bind ke `0.0.0.0:$PORT`)*
   - **Health Check Path**: `/health`
3. Isi seluruh **Environment Variables** pada tab *Environment* di Render:
   | Key | Contoh Nilai Production |
   | --- | --- |
   | `NODE_ENV` | `production` |
   | `HOST` | `0.0.0.0` |
   | `DATABASE_URL` | `postgresql://...@ep-xxx.aws.neon.tech/neondb?sslmode=require` |
   | `CORS_ORIGIN` | `https://<domain-vercel-anda>.vercel.app` *(update setelah Vercel aktif)* |
   | `APP_PUBLIC_URL` | `https://<domain-vercel-anda>.vercel.app` |
   | `JWT_SECRET` | *(generate secret acak kuat min. 32 karakter, JANGAN pakai contoh placeholder)* |
   | `JWT_EXPIRES_IN` | `1d` |
   | `AI_PROVIDER` | `gemini` *(atau `groq` / `openrouter`)* |
   | `AI_API_KEY` | *(API key asli provider AI Anda)* |
   | `AI_MODEL` | `gemini-2.5-flash` *(atau `llama-3.3-70b-versatile` untuk Groq)* |
   | `AI_TIMEOUT_MS` | `15000` |
4. Verifikasi backend aktif dengan membuka `https://<nama-service>.onrender.com/health` → harus merespons `200 OK`:
   ```json
   { "status": "ok", "service": "gamehub-api", "timestamp": "..." }
   ```

---

## 3. Deploy Frontend di Vercel

1. Hubungkan repository GitHub ke **Vercel → Add New → Project**.
2. Gunakan konfigurasi berikut:
   - **Root Directory**: `.` (root repository)
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - File `vercel.json` sudah otomatis menangani SPA rewrite agar refresh halaman tidak pernah 404.
3. Tambahkan **Environment Variable** di Vercel:
   - `VITE_API_BASE_URL` = `https://<nama-service>.onrender.com` *(tanpa trailing slash)*
4. Klik **Deploy**, salin URL publik Vercel (`https://<domain-anda>.vercel.app`), lalu pastikan `CORS_ORIGIN` pada Render sudah sama persis (termasuk `https://`, tanpa trailing slash) dan lakukan *redeploy* backend bila baru diubah.

---

## 4. Verifikasi Pasca-Deploy (Untuk Bukti Laporan Pekan 14)

1. **Katalog & Aset WebP**: Buka domain Vercel publik → pastikan 16 game dan seluruh gambar `.webp` tampil mulus tanpa error console.
2. **Bukti CORS (Tab Network)**: Buka DevTools → Network, login & buka katalog → verifikasi request lintas origin ke domain Render mengembalikan header `Access-Control-Allow-Origin: https://<domain-anda>.vercel.app` dan `200 OK` tanpa CORS error.
3. **Bukti Auth & Fitur AI di Production**: Login → klik **Tambah Game** → gunakan **Asisten AI Pengisi Draf** (`Buat Draf Otomatis`) → verifikasi draf terisi dari backend production (tanpa auto-save), lalu simpan perubahan ke PostgreSQL production.
