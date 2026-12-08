# Checklist Screenshot Pengumpulan Tugas Bab 10 — GAMEHUB (PostgreSQL + Prisma ORM)

Ambil tangkapan layar nyata setelah PostgreSQL aktif, migrasi & seed selesai, backend berjalan (`cd backend && npm run start:dev`), dan frontend berjalan (`npm run dev`), lalu simpan pada folder di bawah ini.

---

## 1. `docs/screenshots/database/` (Bukti PostgreSQL, Migrasi & Seed)
- [ ] `01-postgresql-service-db.png` — Service PostgreSQL aktif & database `gamehub_db` terbentuk (`psql` / pgAdmin)
- [ ] `02-prisma-migrate-init.png` — Terminal output `npx prisma migrate dev --name init_games` sukses membentuk tabel `Game`
- [ ] `03-prisma-db-seed.png` — Terminal output `npx prisma db seed` mengisi 16 game awal GAMEHUB
- [ ] `04-table-game-rows.png` — Isi tabel `"Game"` di PostgreSQL (`psql \dt` & `SELECT` atau **Prisma Studio** `npx prisma studio`)

---

## 2. `docs/screenshots/backend/` (Server NestJS, Restart & Build)
- [ ] `01-nest-start-dev.png` — Terminal `npm run start:dev` berjalan di `http://localhost:3001` (mapping route `/games`, `/games/stats`, `/games/:id`)
- [ ] `02-nest-build-test.png` — Hasil `npm run build` (backend & frontend) serta `npm test` (7/7 unit test lulus)
- [ ] `03-server-restart-log.png` — Terminal penghentian (`Ctrl+C`) dan start ulang backend NestJS untuk uji persistensi

---

## 3. `docs/screenshots/rest-client/` (CRUD, Query Lanjutan & Persistensi)
- [ ] `01-get-all.png` — `GET /games` (`200 OK`, 16 game dari PostgreSQL)
- [ ] `02-get-stats.png` — `GET /games/stats` (`200 OK`, statistik `totalGames`, `featuredCount`, `newReleasesCount`, `averageRating`, `totalSizeGB`, `byGenre`)
- [ ] `03-get-one.png` — `GET /games/elden-ring` (`200 OK`)
- [ ] `04-post-create.png` — `POST /games` (`201 Created`, tambah `Hollow Knight: Silksong`)
- [ ] `05-get-after-restart-persistence.png` — `GET /games/hollow-knight-silksong` (`200 OK`) **setelah server NestJS di-restart** sebagai bukti persistensi permanen
- [ ] `06-patch-update.png` — `PATCH /games/hollow-knight-silksong` (`200 OK`, rating `5.0`, size `15 GB`, tag `TRENDING`)
- [ ] `07-delete-remove.png` — `DELETE /games/hollow-knight-silksong` (`200 OK`)
- [ ] `08-error-notfound-404.png` — `GET /games/id-tidak-ada-123` (`404 Not Found` / `P2025`)
- [ ] `09-error-validation-400.png` — `POST /games` payload tidak valid (`400 Bad Request` / `ValidationPipe`)
- [ ] `10-error-conflict-409.png` — `POST /games` judul duplikat `"Elden Ring"` (`409 Conflict` / `P2002`)

---

## 4. `docs/screenshots/frontend/` (Tampilan Desktop & Mobile Dark Purple)

### A. Tampilan Desktop (mis. 1440×900)
- [ ] `desktop-01-homepage-dark-purple.png` — Hero section, Navbar, dan EnergyRibbon bertema Dark Purple
- [ ] `desktop-02-catalog-api-active.png` — Katalog game dengan status `API NESTJS AKTIF`, filter genre, dan sorting
- [ ] `desktop-03-game-detail-modal.png` — Modal detail game (tab Informasi / Spesifikasi / Screenshot)
- [ ] `desktop-04-kelola-game-create-edit.png` — Modal Kelola Game (form tambah/edit) + toast sukses tersimpan ke PostgreSQL
- [ ] `desktop-05-kelola-game-delete.png` — Dialog konfirmasi hapus game + katalog terbarui setelah reload halaman

### B. Tampilan Mobile (mis. 390×844 — DevTools Device Mode)
- [ ] `mobile-01-homepage-dark-purple.png` — Tampilan beranda GAMEHUB responsif pada layar mobile
- [ ] `mobile-02-catalog-filters.png` — Katalog game, pencarian, filter genre, dan badge `API NESTJS AKTIF` pada mobile
- [ ] `mobile-03-game-detail-modal.png` — Modal detail game pada layar mobile
- [ ] `mobile-04-kelola-game-modal.png` — Modal Kelola Game (tambah/edit) responsif pada layar mobile
