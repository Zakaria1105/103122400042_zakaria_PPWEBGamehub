# GAMEHUB Backend — NestJS REST API (MVC)

Backend REST API untuk aplikasi katalog game PC **GAMEHUB**, dibangun dengan **NestJS + TypeScript** mengikuti struktur MVC adaptasi (Module, Controller, Service, Entity, DTO) dan penyimpanan array dalam memori.

## Menjalankan Server

Prasyarat: **Node.js 24 LTS** (atau >= 20 LTS) dan npm.

```bash
npm install
npm run start:dev
```

Server berjalan di `http://localhost:3001` dengan CORS aktif untuk `http://localhost:5173`.

## Endpoint

- `GET /games` — Ambil seluruh katalog game (16 game awal)
- `GET /games/:id` — Ambil detail game berdasarkan ID (`404 NotFoundException` jika tidak ada)
- `POST /games` — Tambah game baru (`400 Bad Request` jika gagal validasi DTO, `409 ConflictException` jika duplikat)
- `PATCH /games/:id` — Ubah informasi game
- `DELETE /games/:id` — Hapus game

## Pengujian

- **REST Client:** buka `test/games.http` di VS Code dan jalankan 8 skenario uji.
- **Unit Test:** jalankan `npm test`.
- **Build Produksi:** jalankan `npm run build`.
