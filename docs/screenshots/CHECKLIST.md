# Checklist Screenshot Pengumpulan Tugas Bab 9 — GAMEHUB

Ambil tangkapan layar nyata setelah menjalankan backend (`cd backend && npm run start:dev`) dan frontend (`npm run dev`) pada Node.js 24 LTS, lalu simpan ke folder berikut:

## 1. `docs/screenshots/frontend/`
- [ ] `01-homepage-dark-purple.png` — Hero section, Navbar, dan EnergyRibbon
- [ ] `02-catalog-api-active.png` — Katalog game dengan status `API NESTJS AKTIF`, filter genre, dan sorting
- [ ] `03-game-detail-modal.png` — Modal detail game (tab Informasi / Spesifikasi / Screenshot)
- [ ] `04-kelola-game-create-edit.png` — Modal Kelola Game (form tambah/edit) + toast sukses
- [ ] `05-kelola-game-delete.png` — Dialog konfirmasi hapus game + katalog terbarui

## 2. `docs/screenshots/backend/`
- [ ] `01-nest-start-dev.png` — Terminal `npm run start:dev` berjalan di `http://localhost:3001`
- [ ] `02-nest-build-test.png` — Hasil `npm run build` dan `npm test`

## 3. `docs/screenshots/rest-client/`
- [ ] `01-get-all.png` — `GET /games` (200 OK)
- [ ] `02-get-one.png` — `GET /games/elden-ring` (200 OK)
- [ ] `03-post-create.png` — `POST /games` (201 Created)
- [ ] `04-patch-update.png` — `PATCH /games/:id` (200 OK)
- [ ] `05-delete-remove.png` — `DELETE /games/:id` (200 OK)
- [ ] `06-error-validation-400.png` — `POST /games` payload invalid (400 Bad Request)
- [ ] `07-error-notfound-404.png` — `GET /games/id-tidak-ada-123` (404 Not Found)
- [ ] `08-error-conflict-409.png` — `POST /games` duplikat `"Elden Ring"` (409 Conflict)
