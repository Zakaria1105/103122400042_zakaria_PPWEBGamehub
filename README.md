# GAMEHUB — Fullstack PC Game Catalog (React + NestJS MVC)

Platform katalog game PC modern dengan tema **Dark Purple Immersive Gaming** yang mengintegrasikan frontend **React 19 + Vite 8 + Tailwind CSS 4** dengan backend **NestJS REST API (MVC)** sesuai panduan Tugas Bab 9 Pemrograman Web.

---

## 1. Deskripsi Project

**GAMEHUB** menyediakan pengalaman eksplorasi katalog game PC yang sinematik, responsif, dan aksesibel:
- **Redesign UI/UX Dark Purple** berbasis hasil riset **UI/UX Pro Max** (`design-system/gamehub/MASTER.md`, tipografi `Russo One` + `Chakra Petch`, target sentuh >= 44×44px, ikon SVG penuh tanpa emoji, dan kontras teks tinggi).
- **Motion Storytelling** yang mengadaptasi prinsip **Huggo Tape Template**: *scroll progress energy trail*, *scroll-triggered reveal*, serta *velocity-reactive kinetic marquee* (`EnergyRibbon`) dengan dukungan penuh `prefers-reduced-motion` dan *cleanup* aman untuk React StrictMode.
- **Backend NestJS MVC** dengan resource `games`, penyimpanan **array dalam memori** berisi 16 game awal GAMEHUB (tanpa database/ORM), operasi CRUD lengkap, validasi DTO berbasis `class-validator` + `ValidationPipe` global, *exception handling* (`NotFoundException` & `ConflictException`), dan CORS untuk frontend Vite.
- **Integrasi Frontend–Backend Fullstack** lengkap dengan modal **Kelola Game** (tambah, edit, dan konfirmasi hapus game langsung dari UI tanpa reload halaman) sambil mempertahankan seluruh 18 fitur bawaan GAMEHUB (pencarian, filter 10 genre, sorting, favorit `localStorage`, featured slider, detail modal 3 tab, lightbox, rilis baru, pusat unduh artwork lokal, login & newsletter demo).

---

## 2. Teknologi Frontend

| Bagian | Teknologi |
| --- | --- |
| UI Library | React 19 (JSX, Hooks, StrictMode) |
| Build Tool | Vite 8 (`@vitejs/plugin-react`) |
| Styling & Design System | Tailwind CSS 4 (`@tailwindcss/vite`) + CSS custom tokens Dark Purple |
| Motion & Efek Presentasi | `motion-engine.js` (IntersectionObserver + rAF velocity marquee) & jQuery 4 (tilt 3D, parallax, smooth scroll) |
| Klien API | Fetch API (`src/services/gamesApi.js` + `src/hooks/useGames.js`) |
| Penyimpanan Browser | `localStorage` (`gamehub:favorites:v1`) untuk daftar favorit |
| Aset Gambar | 112+ file WebP lokal (`public/images/games/<slug>/`) + fallback SVG lokal |

---

## 3. Teknologi Backend

| Bagian | Teknologi |
| --- | --- |
| Runtime | Node.js 24 LTS (disarankan sesuai materi perkuliahan) |
| Framework | NestJS 11 (`@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express`) |
| Bahasa | TypeScript 5 |
| Arsitektur | MVC Adaptasi NestJS (Module, Controller, Service, Entity, DTO) |
| Validasi | `class-validator`, `class-transformer`, `@nestjs/mapped-types`, global `ValidationPipe` |
| Penyimpanan | Array dalam memori (`private games: Game[]`) — tanpa database/ORM |
| Pengujian | REST Client (`backend/test/games.http`) & Jest (`games.service.spec.ts`) |

---

## 4. Struktur Folder

```text
gamehub/
├── backend/                              # Backend NestJS REST API (port 3001)
│   ├── src/
│   │   ├── games/
│   │   │   ├── data/
│   │   │   │   └── initial-games.ts      # 16 data awal GAMEHUB
│   │   │   ├── dto/
│   │   │   │   ├── create-game.dto.ts    # Validasi POST (class-validator)
│   │   │   │   └── update-game.dto.ts    # Validasi PATCH (PartialType)
│   │   │   ├── entities/
│   │   │   │   └── game.entity.ts        # Kontrak data Game
│   │   │   ├── games.controller.ts       # Routing HTTP + Dependency Injection
│   │   │   ├── games.module.ts           # Registrasi controller & provider
│   │   │   ├── games.service.ts          # Logika CRUD in-memory + Exceptions
│   │   │   └── games.service.spec.ts     # Unit test CRUD & exception
│   │   ├── app.module.ts
│   │   └── main.ts                       # Port 3001, CORS, global ValidationPipe
│   ├── test/
│   │   └── games.http                    # 8 skenario pengujian REST Client
│   ├── nest-cli.json
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
├── design-system/
│   └── gamehub/                          # Hasil generate UI/UX Pro Max
│       ├── MASTER.md
│       ├── tokens.css
│       └── tokens.json
├── docs/
│   └── screenshots/
│       ├── frontend/
│       ├── backend/
│       ├── rest-client/
│       └── CHECKLIST.md
├── public/
│   └── images/                           # Aset lokal WebP & fallback SVG
├── src/
│   ├── components/                       # Komponen UI Dark Purple + Kelola Game
│   │   ├── EnergyRibbon.jsx
│   │   ├── GameManagerModal.jsx
│   │   ├── DeleteConfirmModal.jsx
│   │   └── ... (seluruh komponen GAMEHUB)
│   ├── data/games.js
│   ├── hooks/
│   │   ├── useGames.js                   # State & aksi CRUD REST API
│   │   ├── useFavorites.js
│   │   └── useDialog.js
│   ├── scripts/
│   │   ├── jquery-effects.js
│   │   └── motion-engine.js
│   ├── services/
│   │   └── gamesApi.js                   # Klien HTTP ke http://localhost:3001
│   ├── styles/
│   │   ├── index.css
│   │   ├── components.css
│   │   └── responsive.css
│   └── App.jsx
├── .env                                  # VITE_API_URL=http://localhost:3001
├── .env.example
├── index.html
├── package.json
└── README.md
```

---

## 5. Cara Instalasi Dependency

Prasyarat: **Node.js 24 LTS** (minimal Node 20.19+ untuk Vite 8) dan npm.

```bash
# 1. Instalasi dependency frontend (di root proyek)
npm install

# 2. Instalasi dependency backend NestJS
cd backend
npm install
```

---

## 6. Cara Menjalankan Backend & Frontend

Buka dua terminal terpisah:

**Terminal 1 — Backend NestJS (`http://localhost:3001`):**
```bash
cd backend
npm run start:dev
```

**Terminal 2 — Frontend React + Vite (`http://localhost:5173`):**
```bash
npm run dev
```

Build produksi:
```bash
# Build frontend
npm run build

# Build backend
cd backend
npm run build
```

---

## 7. Daftar Endpoint REST API

Base URL: `http://localhost:3001`

| HTTP Method | Endpoint | Fungsi | Status Sukses | Status Error |
| --- | --- | --- | --- | --- |
| `GET` | `/games` | Mengambil seluruh daftar game | `200 OK` | — |
| `GET` | `/games/:id` | Mengambil detail 1 game berdasarkan ID | `200 OK` | `404 Not Found` |
| `POST` | `/games` | Menambahkan game baru ke katalog | `201 Created` | `400 Bad Request`, `409 Conflict` |
| `PATCH` | `/games/:id` | Memperbarui sebagian/seluruh field game | `200 OK` | `400 Bad Request`, `404 Not Found`, `409 Conflict` |
| `DELETE` | `/games/:id` | Menghapus game dari katalog | `200 OK` | `404 Not Found` |

---

## 8. Penjelasan Arsitektur Backend

### A. Operasi CRUD (`GamesService`)
- `create(createGameDto)`: Membuat slug ID otomatis (atau memakai ID opsional), memeriksa duplikasi judul/ID (`ConflictException`), membentuk entitas `Game` lengkap beserta timestamp `createdAt` & `updatedAt`, lalu menyimpannya ke array.
- `findAll()`: Mengembalikan seluruh daftar game yang diurutkan berdasarkan popularitas dan judul.
- `findOne(id)`: Mencari game berdasarkan `id`; melempar `NotFoundException` (404) bila tidak ditemukan.
- `update(id, updateGameDto)`: Memvalidasi keberadaan game (`NotFoundException`) dan mencegah bentrok judul (`ConflictException`), lalu memperbarui field yang dikirim beserta `updatedAt`.
- `remove(id)`: Menghapus game dari array dan mengembalikan pesan konfirmasi serta objek yang dihapus.

### B. DTO & Validasi (`CreateGameDto`, `UpdateGameDto`)
Menggunakan `class-validator` dengan lebih dari tiga aturan validasi berbeda (`@IsString`, `@MinLength`, `@MaxLength`, `@IsArray`, `@ArrayMinSize`, `@IsIn`, `@IsNumber`, `@Min`, `@Max`, `@IsDateString`, `@IsBoolean`, `@IsOptional`).
`ValidationPipe` diaktifkan secara global di `backend/src/main.ts` dengan opsi:
- `transform: true` — mengonversi payload menjadi instance DTO dan tipe angka secara otomatis.
- `whitelist: true` — menghapus properti liar yang tidak ada di DTO.
- `forbidNonWhitelisted: true` — langsung menolak request dengan status `400 Bad Request` bila terdapat properti tidak dikenal.

### C. Dependency Injection
`GamesController` tidak pernah membuat instance `new GamesService()`. Service disuntikkan melalui constructor:
```typescript
constructor(private readonly gamesService: GamesService) {}
```
NestJS IoC Container mengelola lifecycle `GamesService` sebagai singleton provider yang didaftarkan di `GamesModule`.

### D. Penyimpanan Array dalam Memori
Sesuai instruksi Tugas Bab 9, data disimpan di properti `private games: Game[]` yang diinisialisasi dari 16 game GAMEHUB (`initial-games.ts`). Tidak ada database atau ORM; saat server di-restart, data kembali ke kondisi awal 16 game.

---

## 9. Cara Pengujian REST Client

1. Jalankan backend: `cd backend && npm run start:dev`.
2. Buka file `backend/test/games.http` di VS Code (dengan ekstensi **REST Client**).
3. Klik **Send Request** pada 8 skenario yang tersedia:
   - `GET /games` (200)
   - `GET /games/elden-ring` (200)
   - `POST /games` (201)
   - `PATCH /games/hollow-knight-silksong` (200)
   - `DELETE /games/hollow-knight-silksong` (200)
   - `GET /games/id-tidak-ada-123` (404 `NotFoundException`)
   - `POST /games` dengan payload tidak valid (400 `ValidationPipe`)
   - `POST /games` dengan judul duplikat `"Elden Ring"` (409 `ConflictException`)

---

## 10. Dokumentasi Screenshot

Simpan tangkapan layar pengumpulan pada struktur folder berikut (lihat daftar lengkap di `docs/screenshots/CHECKLIST.md`):
- `docs/screenshots/frontend/` — Homepage Dark Purple, Katalog, Detail Game Modal, Form Kelola Game (Tambah/Edit/Hapus).
- `docs/screenshots/backend/` — Terminal NestJS berjalan di port 3001 dan hasil build.
- `docs/screenshots/rest-client/` — Request & response untuk GET, POST, PATCH, DELETE, validasi DTO (400), NotFound (404), dan Conflict (409).

---

## 11. Batasan Demo

- **Login & Newsletter** masih berupa simulasi lokal (tanpa autentikasi nyata atau pengiriman email).
- **Kelola Game (CRUD)** terbuka langsung untuk memudahkan pengujian tugas perkuliahan tanpa gerbang autentikasi palsu.
- **Pusat Unduh Artwork** hanya mengunduh file gambar WebP lokal, bukan file instalasi game.
