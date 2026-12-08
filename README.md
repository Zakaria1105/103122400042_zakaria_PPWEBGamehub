# GAMEHUB — Fullstack PC Game Catalog (React + NestJS + PostgreSQL + Prisma ORM)

Platform katalog game PC modern bertema **Dark Purple Immersive Gaming** yang mengintegrasikan frontend **React 19 + Vite 8 + Tailwind CSS 4** dengan backend **NestJS REST API + PostgreSQL + Prisma ORM** sesuai panduan **Tugas Bab 10 Pemrograman Web** (lanjutan dari proyek GAMEHUB Bab 2–9).

---

## 1. Deskripsi Project

**GAMEHUB** menyediakan pengalaman eksplorasi dan pengelolaan katalog game PC yang sinematik, responsif (Desktop & Mobile), aksesibel, serta tersimpan secara **permanen di database PostgreSQL**:

- **Desain UI/UX Dark Purple** berbasis riset **UI/UX Pro Max** (`design-system/gamehub/MASTER.md`, tipografi `Russo One` + `Chakra Petch`, target sentuh ≥ 44×44px, ikon SVG penuh tanpa emoji, dan kontras teks tinggi).
- **Motion Storytelling** dengan *scroll progress energy trail*, *scroll-triggered reveal*, serta *velocity-reactive kinetic marquee* (`EnergyRibbon`) dengan dukungan penuh `prefers-reduced-motion` dan *cleanup* aman untuk React StrictMode.
- **Backend NestJS + Prisma ORM + PostgreSQL** dengan model utama `Game` (30 field lengkap sesuai kontrak frontend), `PrismaModule` & `PrismaService` sebagai singleton provider via Dependency Injection, migrasi awal `init_games`, seeding otomatis 16 game awal berbasis `upsert`, operasi CRUD permanen (`this.prisma.game.*`), penanganan error Prisma (`P2025` → `404 NotFoundException`, `P2002` → `409 ConflictException`), validasi DTO berbasis `class-validator` + global `ValidationPipe`, serta endpoint statistik lanjutan `GET /games/stats`.
- **Integrasi Frontend–Backend Fullstack** lengkap dengan modal **Kelola Game** (tambah, edit, dan konfirmasi hapus game langsung dari UI tanpa reload halaman) sambil mempertahankan seluruh fitur bawaan GAMEHUB (pencarian, filter 10 genre, sorting, favorit `localStorage`, featured slider, detail modal 3 tab, lightbox, rilis baru, pusat unduh artwork lokal, login & newsletter demo).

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

## 3. Teknologi Backend & Database

| Bagian | Teknologi |
| --- | --- |
| Runtime | Node.js 24 LTS (`v24.21.0`) |
| Framework | NestJS 11 (`@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express`, `@nestjs/config`) |
| Bahasa | TypeScript 5 |
| Database | PostgreSQL 19 lokal (`gamehub_db`) |
| ORM | Prisma ORM `6.19.3` (`prisma`, `@prisma/client`) |
| Arsitektur | NestJS Modular DI (`AppModule`, `ConfigModule`, `PrismaModule`, `GamesModule`) |
| Validasi | `class-validator`, `class-transformer`, `@nestjs/mapped-types`, global `ValidationPipe` |
| Pengujian | REST Client (`backend/test/games.http`), Jest (`games.service.spec.ts`), dan uji persistensi restart server |

---

## 4. Struktur Folder

```text
gamehub/
├── backend/                              # Backend NestJS + Prisma + PostgreSQL (port 3001)
│   ├── prisma/
│   │   ├── migrations/
│   │   │   └── 20261208154325_init_games/
│   │   │       └── migration.sql         # DDL tabel "Game" + indeks PostgreSQL
│   │   ├── schema.prisma                 # Model utama Game (30 field)
│   │   └── seed.ts                       # Seed 16 game awal GAMEHUB via upsert
│   ├── src/
│   │   ├── prisma/
│   │   │   ├── prisma.module.ts          # Global PrismaModule
│   │   │   └── prisma.service.ts         # Singleton PrismaClient + lifecycle hooks
│   │   ├── games/
│   │   │   ├── data/
│   │   │   │   └── initial-games.ts      # Sumber data 16 game untuk seed PostgreSQL
│   │   │   ├── dto/
│   │   │   │   ├── create-game.dto.ts    # Validasi POST (class-validator)
│   │   │   │   └── update-game.dto.ts    # Validasi PATCH (PartialType)
│   │   │   ├── entities/
│   │   │   │   └── game.entity.ts        # Kontrak data Game & GameStats
│   │   │   ├── games.controller.ts       # CRUD controller (tak berubah) + GET /games/stats
│   │   │   ├── games.module.ts           # Registrasi controller, service & PrismaModule
│   │   │   ├── games.service.ts          # Logika CRUD + getStats() berbasis Prisma ORM
│   │   │   └── games.service.spec.ts     # Unit test Jest dengan mock PrismaService (7 test)
│   │   ├── app.module.ts                 # ConfigModule + PrismaModule + GamesModule
│   │   └── main.ts                       # Port 3001, CORS, ValidationPipe, ShutdownHooks
│   ├── test/
│   │   └── games.http                    # 10 skenario REST Client (CRUD, stats, persistensi, error)
│   ├── .env                              # Koneksi PostgreSQL lokal (diabaikan Git)
│   ├── .env.example                      # Template variabel lingkungan backend
│   ├── nest-cli.json
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.build.json
│   └── README.md
├── design-system/
│   └── gamehub/                          # Design System Dark Purple (UI/UX Pro Max)
├── docs/
│   └── screenshots/
│       ├── database/                     # Bukti PostgreSQL, migrasi & seed
│       ├── backend/                      # Bukti terminal NestJS, build, test, restart
│       ├── rest-client/                  # Bukti pengujian endpoint REST Client
│       ├── frontend/                     # Tampilan Desktop & Mobile Dark Purple
│       └── CHECKLIST.md                  # Daftar lengkap tangkapan layar Tugas Bab 10
├── public/
│   └── images/                           # Aset lokal WebP & fallback SVG
├── src/                                  # Frontend React 19 + Vite 8 + Tailwind CSS 4
├── .env                                  # VITE_API_URL=http://localhost:3001
├── .env.example
├── .gitignore                            # Mengabaikan .env & backend/.env (kecuali .env.example)
├── package.json
└── README.md
```

---

## 5. Prasyarat & Setup Database PostgreSQL Lokal

Prasyarat: **Node.js 24 LTS** (minimal Node 20.19+), npm, dan **PostgreSQL lokal** (service aktif di port `5432`).

### A. Buat Database PostgreSQL
Pastikan service PostgreSQL aktif (mis. `postgresql-x64-19`), lalu buat database `gamehub_db`:
```sql
CREATE DATABASE gamehub_db;
```

### B. Konfigurasi Environment Variable Backend
Salin `backend/.env.example` menjadi `backend/.env`, lalu isi password PostgreSQL lokal Anda:
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/gamehub_db?schema=public"
PORT=3001
CORS_ORIGIN="http://localhost:5173,http://127.0.0.1:5173"
```
> File `.env` dan `backend/.env` otomatis diabaikan oleh `.gitignore` agar kredensial tidak pernah masuk ke repository Git.

### C. Instalasi Dependency, Migrasi & Seed
```bash
# 1. Instalasi dependency frontend (di root proyek)
npm install

# 2. Instalasi dependency backend
cd backend
npm install

# 3. Jalankan migrasi Prisma untuk membentuk tabel "Game" di gamehub_db
npx prisma migrate dev --name init_games

# 4. Seed 16 data game awal GAMEHUB (aman dijalankan berulang karena memakai upsert)
npx prisma db seed
```

---

## 6. Cara Menjalankan Backend & Frontend

Buka dua terminal terpisah:

**Terminal 1 — Backend NestJS + Prisma (`http://localhost:3001`):**
```bash
cd backend
npm run start:dev
```

**Terminal 2 — Frontend React + Vite (`http://localhost:5173`):**
```bash
npm run dev
```

**Build & Pengujian Produksi:**
```bash
# Build frontend (root)
npm run build

# Build & Unit Test backend
cd backend
npm run build
npm test
```

---

## 7. Daftar Endpoint REST API

Base URL: `http://localhost:3001`

| HTTP Method | Endpoint | Fungsi | Status Sukses | Status Error |
| --- | --- | --- | --- | --- |
| `GET` | `/games` | Mengambil seluruh daftar game dari PostgreSQL | `200 OK` | — |
| `GET` | `/games/stats` | Statistik katalog (`count`, `aggregate`, `where`) | `200 OK` | — |
| `GET` | `/games/:id` | Mengambil detail 1 game berdasarkan ID | `200 OK` | `404 Not Found` |
| `POST` | `/games` | Menambahkan game baru ke PostgreSQL | `201 Created` | `400 Bad Request`, `409 Conflict` |
| `PATCH` | `/games/:id` | Memperbarui sebagian/seluruh field game | `200 OK` | `400 Bad Request`, `404 Not Found`, `409 Conflict` |
| `DELETE` | `/games/:id` | Menghapus game dari PostgreSQL | `200 OK` | `404 Not Found` |

### Contoh Respons `GET /games/stats` (Query Lanjutan — Nilai Tambah)
Menggunakan Prisma `count()`, `count({ where })`, dan `aggregate({ _avg, _sum })`:
```json
{
  "totalGames": 16,
  "featuredCount": 3,
  "newReleasesCount": 4,
  "averageRating": 4.64,
  "totalSizeGB": 1394,
  "byGenre": {
    "Action": 12,
    "Adventure": 9,
    "RPG": 6,
    "FPS": 3,
    "Racing": 1,
    "Horror": 3,
    "Strategy": 0,
    "Open World": 8,
    "Simulation": 0,
    "Sports": 0
  }
}
```

---

## 8. Arsitektur Backend Bab 10 (NestJS + Prisma ORM)

### A. Schema Prisma (`backend/prisma/schema.prisma`)
Model utama `Game` mendefinisikan 30 kolom yang 100% selaras dengan kontrak frontend (`src/data/games.js` & `game.entity.ts`), termasuk primary key `id` (`@id`), constraint unik `title` (`@unique`), array PostgreSQL `genres` & `features` (`String[]`), kolom `Json` untuk `screenshots` & `requirements`, timestamp otomatis `createdAt` & `updatedAt` (`@updatedAt`), serta indeks pada `popularity`, `title`, `isFeatured`, dan `isNew`.

### B. `PrismaService` & `PrismaModule` (Dependency Injection)
`PrismaService` mewarisi `PrismaClient` serta mengimplementasikan `OnModuleInit` (`$connect()`) dan `OnModuleDestroy` (`$disconnect()`). Service ini diekspor lewat `@Global() PrismaModule` lalu disuntikkan ke `GamesService`:
```typescript
constructor(private readonly prisma: PrismaService) {}
```

### C. Refactor `GamesService` Tanpa Mengubah CRUD `GamesController`
- Seluruh 5 method CRUD dasar di `GamesController` (`create`, `findAll`, `findOne`, `update`, `remove`) **tidak diubah sama sekali**; hanya ditambahkan route `GET /games/stats` di atas `@Get(':id')`.
- Penyimpanan array in-memory Bab 9 diganti penuh dengan query `this.prisma.game.*` (`findMany`, `findUniqueOrThrow`, `findFirst`, `create`, `update`, `delete`, `count`, `aggregate`).
- Kesalahan database `Prisma.PrismaClientKnownRequestError` diterjemahkan secara aman di layer service: `P2025` → `404 NotFoundException`, `P2002` → `409 ConflictException`.

---

## 9. Cara Pengujian REST Client & Bukti Persistensi Restart

1. Jalankan backend: `cd backend && npm run start:dev`.
2. Buka `backend/test/games.http` di VS Code (ekstensi **REST Client**).
3. Uji skenario lengkap:
   - `#1` `GET /games` (200 — 16 game hasil seed)
   - `#2` `GET /games/stats` (200 — statistik katalog)
   - `#3` `GET /games/elden-ring` (200)
   - `#4` `POST /games` (`Hollow Knight: Silksong` → 201 Created)
   - **Uji Persistensi Restart:** Hentikan server NestJS (`Ctrl + C`), jalankan ulang `npm run start:dev`, lalu kirim `#5` `GET /games/hollow-knight-silksong` → tetap `200 OK` (data tersimpan permanen di PostgreSQL!).
   - `#6` `PATCH /games/hollow-knight-silksong` (200 — rating `5.0`, size `15 GB`, tag `TRENDING`)
   - `#7` `DELETE /games/hollow-knight-silksong` (200 — terhapus permanen)
   - `#8` `GET /games/id-tidak-ada-123` (404 `NotFoundException` / `P2025`)
   - `#9` `POST /games` payload invalid (400 `ValidationPipe`)
   - `#10` `POST /games` judul duplikat `"Elden Ring"` (409 `ConflictException` / `P2002`)

---

## 10. Dokumentasi Screenshot

Simpan tangkapan layar pengumpulan pada folder berikut (panduan rinci ada di [docs/screenshots/CHECKLIST.md](docs/screenshots/CHECKLIST.md)):
- `docs/screenshots/database/` — Service PostgreSQL, database `gamehub_db`, tabel `Game`, hasil `prisma migrate dev` & `prisma db seed`.
- `docs/screenshots/backend/` — Terminal NestJS aktif, hasil restart server, `npm run build`, dan `npm test`.
- `docs/screenshots/rest-client/` — Request & response CRUD, `GET /games/stats`, bukti persistensi setelah restart, serta error 400/404/409.
- `docs/screenshots/frontend/` — Tampilan **Desktop (1440px)** dan **Mobile (390px)** lengkap dengan tema Dark Purple dan operasi Kelola Game.

---

## 11. Batasan Demo

- **Login & Newsletter** masih berupa simulasi lokal (tanpa autentikasi nyata atau pengiriman email).
- **Kelola Game (CRUD)** terbuka langsung untuk memudahkan pengujian tugas perkuliahan tanpa gerbang autentikasi palsu.
- **Pusat Unduh Artwork** hanya mengunduh file gambar WebP lokal, bukan file instalasi game.
