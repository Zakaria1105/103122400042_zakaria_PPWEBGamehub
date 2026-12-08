# GAMEHUB Backend — NestJS REST API + PostgreSQL + Prisma ORM

Backend REST API untuk aplikasi katalog game PC **GAMEHUB** (Tugas Bab 10), dibangun dengan **NestJS 11 + TypeScript + PostgreSQL + Prisma ORM 6**. Penyimpanan array in-memory dari Bab 9 telah digantikan oleh persistensi permanen pada database PostgreSQL `gamehub_db` tanpa mengubah method CRUD dasar di `GamesController`.

## Prasyarat

- **Node.js 24 LTS** (atau >= 20 LTS) dan npm
- **PostgreSQL** lokal berjalan di `localhost:5432` dengan database `gamehub_db`

## Konfigurasi & Setup Awal

1. Salin `.env.example` menjadi `.env` dan isi kredensial PostgreSQL lokal Anda:
   ```bash
   cp .env.example .env
   ```
   ```env
   DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/gamehub_db?schema=public"
   PORT=3001
   CORS_ORIGIN="http://localhost:5173,http://127.0.0.1:5173"
   ```
2. Pasang dependency, jalankan migrasi, dan isi data awal (16 game):
   ```bash
   npm install
   npx prisma migrate dev --name init_games
   npx prisma db seed
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run start:dev
   ```

Server berjalan di `http://localhost:3001` dengan CORS aktif untuk `http://localhost:5173`.

## Daftar Endpoint

- `GET /games` — Ambil seluruh katalog game dari PostgreSQL (terurut berdasarkan `popularity DESC`, `title ASC`)
- `GET /games/stats` — Statistik katalog menggunakan Prisma `count`, `aggregate`, dan `where` (`totalGames`, `featuredCount`, `newReleasesCount`, `averageRating`, `totalSizeGB`, `byGenre`)
- `GET /games/:id` — Ambil detail game berdasarkan ID (`404 NotFoundException` jika `P2025` / tidak ditemukan)
- `POST /games` — Tambah game baru ke PostgreSQL (`400 Bad Request` validasi DTO, `409 ConflictException` jika duplikat / `P2002`)
- `PATCH /games/:id` — Perbarui informasi game secara parsial (`404` / `409` terkelola)
- `DELETE /games/:id` — Hapus game secara permanen dari PostgreSQL (`404` jika `P2025`)

## Skrip NPM

- `npm run start:dev` — Jalankan server NestJS dalam mode watch
- `npm run build` — Kompilasi TypeScript ke `dist/main.js`
- `npm run start:prod` — Jalankan build produksi (`node dist/main`)
- `npm test` — Jalankan unit test Jest (`GamesService` dengan mock `PrismaService`)
- `npm run prisma:generate` — Generate ulang Prisma Client
- `npm run prisma:migrate` — Jalankan `prisma migrate dev`
- `npm run prisma:seed` — Jalankan `prisma db seed` (`prisma/seed.ts` berbasis `upsert`)
- `npm run prisma:studio` — Buka Prisma Studio untuk inspeksi visual tabel `Game`

## Pengujian REST Client & Persistensi

1. Buka `test/games.http` di VS Code (ekstensi REST Client) dan jalankan 10 skenario uji.
2. Untuk membuktikan persistensi permanen: kirim `POST /games` (#4), hentikan dan nyalakan ulang server (`npm run start:dev`), lalu kirim `GET /games/hollow-knight-silksong` (#5) — data tetap tersedia di PostgreSQL.
