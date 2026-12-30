# GAMEHUB Backend — NestJS REST API + PostgreSQL + Prisma ORM + JWT Auth

Backend REST API untuk aplikasi katalog game PC **GAMEHUB** (Tugas Pekan 11 — lanjutan Bab 10), dibangun dengan **NestJS 11 + TypeScript + PostgreSQL + Prisma ORM 6 + Passport JWT + bcrypt + Helmet + `@nestjs/throttler`**.

## Prasyarat

- **Node.js 24 LTS** (atau >= 20 LTS) dan npm
- **PostgreSQL** lokal berjalan di `localhost:5432` dengan database `gamehub_db`

## Konfigurasi & Setup Awal

1. Salin `.env.example` menjadi `.env` dan isi kredensial PostgreSQL lokal serta `JWT_SECRET`:
   ```bash
   cp .env.example .env
   ```
   ```env
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/gamehub_db?schema=public"
   PORT=3001
   CORS_ORIGIN="http://localhost:5173,http://127.0.0.1:5173"
   JWT_SECRET="CHANGE_ME_TO_A_STRONG_RANDOM_SECRET_AT_LEAST_32_CHARS"
   JWT_EXPIRES_IN="1d"
   ```
2. Pasang dependency, jalankan migrasi, dan isi data awal (16 game + 1 akun seed `admin@gamehub.local` dengan password ter-hash `bcrypt`):
   ```bash
   npm install
   npx prisma migrate dev --name add_users_auth
   npx prisma db seed
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run start:dev
   ```

Server berjalan di `http://localhost:3001` dengan **Helmet security headers**, **CORS allowlist** (`Authorization`, `Content-Type`, `Accept`), **rate limiting (`@nestjs/throttler`)**, dan **global `ValidationPipe`**.

## Daftar Endpoint

### Autentikasi (`/auth`)
- `POST /auth/register` — Registrasi akun baru (`bcrypt` 10 salt rounds, rate limit 5 req/menit, `409 Conflict` jika email duplikat)
- `POST /auth/login` — Verifikasi kredensial via `bcrypt.compare` & penerbitan JWT `accessToken` (`200 OK`, rate limit 5 req/menit → `429 Too Many Requests`, `401 Unauthorized` jika salah)
- `GET /auth/me` (alias `GET /auth/profile`) — **Privat (`JwtAuthGuard`)** — Mengambil profil pengguna aktif via `Authorization: Bearer <token>` (`401` tanpa/invalid token)

### Katalog Game (`/games`)
- `GET /games` — Publik — Ambil seluruh katalog game dari PostgreSQL (terurut `popularity DESC`, `title ASC`)
- `GET /games/stats` — Publik — Statistik katalog menggunakan Prisma `count`, `aggregate`, dan `where`
- `GET /games/:id` — Publik — Ambil detail game berdasarkan ID (`404 NotFoundException` jika `P2025`)
- `POST /games` — **Privat (`JwtAuthGuard`)** — Tambah game baru ke PostgreSQL (`401`, `400`, `409`)
- `PATCH /games/:id` — **Privat (`JwtAuthGuard`)** — Perbarui informasi game secara parsial (`401`, `404`, `409`)
- `DELETE /games/:id` — **Privat (`JwtAuthGuard`)** — Hapus game secara permanen dari PostgreSQL (`401`, `404`)

## Skrip NPM

- `npm run start:dev` — Jalankan server NestJS dalam mode watch
- `npm run build` — Kompilasi TypeScript ke `dist/main.js`
- `npm run start:prod` — Jalankan build produksi (`node dist/main`)
- `npm test` — Jalankan unit test Jest (`GamesService` & `AuthService`)
- `npm run test:e2e` — Jalankan E2E test Supertest (Helmet, JWT Auth, 401 Guard, CRUD Bearer, Rate Limit 429)
- `npm run prisma:generate` — Generate ulang Prisma Client
- `npm run prisma:migrate` — Jalankan `prisma migrate dev`
- `npm run prisma:seed` — Jalankan `prisma db seed` (`prisma/seed.ts` berbasis `upsert`)
- `npm run prisma:studio` — Buka Prisma Studio untuk inspeksi visual tabel `Game` dan `users`

## Pengujian REST Client

1. Buka `test/auth.http` (atau `test/auth-security.http`) di VS Code (ekstensi REST Client) untuk menguji seluruh alur Pekan 11 (Register, Login `accessToken`, `GET /auth/me`, `Authorization: Bearer`, `401 Unauthorized`, Helmet headers, dan `429 Too Many Requests`).
2. Buka `test/games.http` untuk pengujian lengkap CRUD katalog game (diawali request `#0` login untuk mengisi `@accessToken`).
