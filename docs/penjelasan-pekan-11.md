# Penjelasan Implementasi JWT Auth & Keamanan Dasar — GAMEHUB (Pekan 11)

Aplikasi **GAMEHUB** adalah katalog game PC fullstack berbasis **React 19 + Vite + Tailwind CSS 4** (frontend) dan **NestJS 11 + Prisma ORM + PostgreSQL** (backend). Pada Pekan 11, saya menambahkan sistem autentikasi **JWT (JSON Web Token)**, proteksi endpoint privat, serta lapisan keamanan dasar untuk melindungi operasi CRUD katalog game.

---

## 1. Bagian Kode yang Menangani JWT Auth

1. **Model Database `User` (`backend/prisma/schema.prisma`)**  
   Saya menambahkan model `User` yang dipetakan ke tabel `users` (`@@map("users")`) berisi kolom `id`, `name`, `email` (`@unique`), `password`, `role` (`@default("USER")`), `createdAt`, dan `updatedAt`. Kolom `password` hanya menyimpan hasil hash `bcrypt`, bukan kata sandi asli.
2. **Registrasi, Login & Hashing Password (`backend/src/auth/auth.service.ts` & `dto/`)**  
   Input registrasi (`RegisterDto`) dan login (`LoginDto`) divalidasi terlebih dahulu menggunakan `class-validator`. Saat `POST /auth/register`, password di-hash dengan `bcrypt.hash(password, 10)` sebelum disimpan ke PostgreSQL; jika email sudah terdaftar (`P2002`), server menolak dengan `409 Conflict`. Saat `POST /auth/login`, kredensial diverifikasi lewat `bcrypt.compare()`. Jika cocok, `JwtService` (`backend/src/auth/auth.module.ts`, dikonfigurasi memakai `JWT_SECRET` dan `JWT_EXPIRES_IN=1d`) menerbitkan token yang dikembalikan dalam JSON dengan key **`accessToken`** beserta data user tanpa field `password` (dijamin lewat `USER_SAFE_SELECT`).
3. **Verifikasi Token & Proteksi Endpoint (`jwt.strategy.ts`, `jwt-auth.guard.ts`, `auth.controller.ts`, `games.controller.ts`)**  
   `JwtStrategy` mengekstrak token dari header `Authorization: Bearer <token>`, memverifikasi tanda tangan dan masa berlakunya, lalu memastikan user masih tersedia di database. `JwtAuthGuard` dipasang pada `GET /auth/me` (dan alias `GET /auth/profile`) serta pada endpoint mutasi katalog `POST /games`, `PATCH /games/:id`, dan `DELETE /games/:id`. Sementara itu, `GET /games`, `GET /games/stats`, dan `GET /games/:id` tetap publik agar katalog langsung tampil. Permintaan privat tanpa token atau dengan token tidak valid otomatis ditolak dengan status **`401 Unauthorized`**.
4. **Integrasi Frontend (`src/services/authApi.js`, `src/services/gamesApi.js`, `src/hooks/useAuth.js`, `LoginModal.jsx`, `Navbar.jsx`)**  
   Setelah login/registrasi berhasil, `accessToken` disimpan di Web Storage (`localStorage`). Setiap request ke `GET /auth/me` dan operasi `POST`, `PATCH`, `DELETE /games` otomatis melampirkan header `Authorization: Bearer <token>`. Jika server membalas `401`, token dibersihkan dan modal login ditampilkan kembali.

---

## 2. Bagian Kode yang Menangani Keamanan Dasar

1. **Security Headers dengan Helmet & CORS (`backend/src/app.setup.ts` dipanggil dari `backend/src/main.ts`)**  
   Middleware `helmet()` dipasang secara global untuk menyuntikkan header keamanan seperti `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, dan menyembunyikan header `X-Powered-By`. Selain itu, konfigurasi `app.enableCors()` membatasi origin sesuai `CORS_ORIGIN` (`http://localhost:5173`) dan secara eksplisit mengizinkan header `Authorization` pada `allowedHeaders`.
2. **Rate Limiting (`backend/src/app.module.ts` & `backend/src/auth/auth.controller.ts`)**  
   `ThrottlerModule` dan global `ThrottlerGuard` aktif di `AppModule` dengan batas umum 60 permintaan/menit. Khusus pada `POST /auth/login` dan `POST /auth/register`, dipasang `@Throttle({ default: { limit: 5, ttl: 60_000 } })` untuk mencegah serangan *brute-force*; percobaan ke-6 dalam 1 menit langsung mengembalikan **`429 Too Many Requests`**.

---

## 3. Mitigasi Ancaman Web (SQL Injection & XSS)

- **Mitigasi SQL Injection:** Seluruh query database di `GamesService`, `AuthService`, dan `JwtStrategy` menggunakan API terstruktur **Prisma ORM** (`findMany`, `findUnique`, `create`, `update`, `delete`) yang secara otomatis memakai *parameterized queries / prepared statements* tanpa penggabungan string SQL mentah (`$queryRawUnsafe`). Sebelum menyentuh database, setiap body request juga disaring global `ValidationPipe` (`whitelist: true`, `forbidNonWhitelisted: true`) dan DTO `class-validator`.
- **Mitigasi XSS (Cross-Site Scripting):** Pada sisi frontend, React 19 melakukan *auto-escaping* pada semua data teks di dalam JSX tanpa memakai `dangerouslySetInnerHTML`, sehingga input seperti `<script>` hanya tampil sebagai teks biasa. Pada sisi backend, `Helmet` menerapkan `Content-Security-Policy` (`default-src 'self'; script-src 'self'; object-src 'none'`) dan `X-Content-Type-Options: nosniff`, sementara `CreateGameDto` menolak skema URL berbahaya (`javascript:`, `data:`, `vbscript:`) pada path gambar.
- **Catatan CSRF:** Karena autentikasi bersifat *stateless* melalui header `Authorization: Bearer <token>` (bukan cookie sesi otomatis) dan CORS dibatasi ke origin resmi, risiko permintaan lintas situs (*CSRF*) ikut terminimalisasi.
