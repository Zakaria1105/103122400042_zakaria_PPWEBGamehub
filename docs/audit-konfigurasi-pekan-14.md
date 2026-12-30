# Audit Konfigurasi & Refactor Hard-Coded Values — GAMEHUB (Pekan 14)

Dokumen ini mencatat hasil audit menyeluruh pada `backend/src/` dan `src/` sebelum proses deployment production (Ketentuan Poin 2 Tugas Pekan 14), lengkap dengan perbandingan kode **SEBELUM vs SESUDAH** serta analisis risiko keamanan apabila nilai sensitif atau konfigurasi lingkungan tertinggal secara hard-coded di repositori publik.

---

## 1. Ringkasan Temuan Audit Konfigurasi

| No | Variabel Env | Lokasi File | Temuan Sebelum Audit | Perbaikan Sesudah Audit |
| --- | --- | --- | --- | --- |
| 1 | `VITE_API_BASE_URL` | `src/services/{authApi,gamesApi,aiApi}.js`, `src/components/GameCatalog.jsx` | Memakai nama env lama `VITE_API_URL`, duplikasi di 3 file, fallback langsung `'http://localhost:3001'` bahkan di production, dan teks `http://localhost:3001` hard-coded di UI error. | Dipusatkan di `src/services/apiConfig.js` membaca `import.meta.env.VITE_API_BASE_URL`, normalisasi trailing slash, fallback `localhost:3001` **hanya** saat `import.meta.env.DEV`, dan menghapus teks `localhost:3001` dari UI. |
| 2 | `PORT` & `HOST` | `backend/src/main.ts`, `backend/src/config/env.validation.ts` | Port tidak divalidasi dan `app.listen(port)` tidak mengikat `0.0.0.0` (berisiko gagal health check di Render/Railway). | Menggunakan `resolveServerPort(process.env.PORT)` (`process.env.PORT ?? 3001`) dan `app.listen(port, host)` dengan default `HOST="0.0.0.0"`. |
| 3 | `JWT_SECRET` & `DATABASE_URL` | `backend/src/config/env.validation.ts`, `backend/src/main.ts`, `backend/src/auth/auth.module.ts` | Belum ada validasi *fail-fast* eksplisit saat `NODE_ENV=production` jika `DATABASE_URL` / `JWT_SECRET` kosong atau masih berisi placeholder. | `validateProductionEnv()` dijalankan sebelum `NestFactory.create()` dan melempar error startup jelas jika `JWT_SECRET` atau `DATABASE_URL` kosong/placeholder di production. |
| 4 | `JWT_EXPIRES_IN` | `backend/src/auth/auth.module.ts`, `backend/src/auth/auth.service.ts` | Sudah membaca `ConfigService`, kini terdokumentasi eksplisit di `backend/.env.example` dan `render.yaml`. | Konsisten membaca `JWT_EXPIRES_IN` dari env (`1d` default). |
| 5 | `CORS_ORIGIN` & `trust proxy` | `backend/src/app.setup.ts`, `backend/src/config/env.validation.ts` | Fallback `localhost:5173` aktif di semua mode, tidak menghapus trailing slash pada origin, belum menyertakan `PUT` dan `credentials: true`, serta belum mengaktifkan `trust proxy`. | Menggunakan `parseCorsOrigins()` (multi-origin dipisah koma, trim spasi & trailing slash, wajib terisi di production), `methods: ['GET','POST','PATCH','PUT','DELETE','OPTIONS']`, `allowedHeaders: ['Content-Type','Accept','Authorization']`, `credentials: true`, dan `set('trust proxy', 1)`. |
| 6 | `AI_PROVIDER`, `AI_API_KEY`, `AI_MODEL`, `AI_TIMEOUT_MS`, `APP_PUBLIC_URL` | `backend/src/ai/ai.service.ts` | Header `HTTP-Referer` untuk OpenRouter masih hard-coded `'http://localhost:5173'`. | Diubah membaca `APP_PUBLIC_URL` / origin pertama `CORS_ORIGIN` dari `ConfigService`; seluruh kredensial AI (`AI_API_KEY`) tetap eksklusif di server (`backend/.env` / env hosting). |

---

## 2. Perbandingan Potongan Kode (SEBELUM vs SESUDAH)

### A. Frontend Base URL API (`src/services/apiConfig.js` & `authApi.js` / `gamesApi.js` / `aiApi.js`)

**SEBELUM** (terduplikasi di 3 file service, fallback `localhost` tetap aktif di production):
```javascript
// src/services/gamesApi.js, authApi.js, aiApi.js
const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/+$/, '');
```

**SESUDAH** (`src/services/apiConfig.js` terpusat, membaca `VITE_API_BASE_URL`, fallback `localhost` hanya di mode DEV):
```javascript
// src/services/apiConfig.js
function resolveApiBaseUrl() {
  const configured = (
    import.meta.env.VITE_API_BASE_URL ||
    import.meta.env.VITE_API_URL ||
    ''
  ).trim();

  if (configured) {
    return configured.replace(/\/+$/, '');
  }

  if (import.meta.env.DEV) {
    return 'http://localhost:3001';
  }

  console.error('[GAMEHUB] Konfigurasi VITE_API_BASE_URL belum disetel untuk build production.');
  return '';
}

export const API_BASE_URL = resolveApiBaseUrl();
```

---

### B. Startup Backend, Port Binding `0.0.0.0`, & Fail-Fast Production (`backend/src/main.ts` & `env.validation.ts`)

**SEBELUM** (`backend/src/main.ts`):
```typescript
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  configureApp(app);

  const port = Number(process.env.PORT) || 3001;
  await app.listen(port);
}
```

**SESUDAH** (`backend/src/main.ts` + `backend/src/config/env.validation.ts`):
```typescript
async function bootstrap() {
  validateProductionEnv();

  const app = await NestFactory.create(AppModule);
  configureApp(app);

  const host = (process.env.HOST || '0.0.0.0').trim();
  const port = resolveServerPort(process.env.PORT);
  await app.listen(port, host);
}
```
Di dalam `validateProductionEnv()` (`backend/src/config/env.validation.ts`), ketika `NODE_ENV === 'production'`, aplikasi langsung melempar `Error` jika `DATABASE_URL`, `JWT_SECRET` (minimal 16 karakter & bukan placeholder), atau `CORS_ORIGIN` belum disetel.

---

### C. Konfigurasi CORS Lintas Origin & `trust proxy` (`backend/src/app.setup.ts`)

**SEBELUM**:
```typescript
const allowedOrigins = (
  process.env.CORS_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.enableCors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Accept', 'Authorization'],
});
```

**SESUDAH**:
```typescript
const httpInstance = app.getHttpAdapter()?.getInstance?.();
if (httpInstance && typeof httpInstance.set === 'function') {
  httpInstance.set('trust proxy', 1);
}

const allowedOrigins = parseCorsOrigins(process.env.CORS_ORIGIN, process.env.NODE_ENV);

app.enableCors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    const normalized = origin.trim().replace(/\/+$/, '');
    if (allowedOrigins.includes(normalized)) return callback(null, true);
    return callback(new Error(`Origin "${origin}" tidak diizinkan oleh kebijakan CORS GAMEHUB.`), false);
  },
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Accept', 'Authorization'],
  credentials: true,
});
```

---

### D. Header Referer Layanan AI (`backend/src/ai/ai.service.ts`)

**SEBELUM**:
```typescript
if (provider === 'openrouter') {
  headers['HTTP-Referer'] = 'http://localhost:5173';
  headers['X-Title'] = 'GAMEHUB';
}
```

**SESUDAH**:
```typescript
if (provider === 'openrouter') {
  const referer =
    (this.configService.get<string>('APP_PUBLIC_URL') || '').trim() ||
    parseCorsOrigins(
      this.configService.get<string>('CORS_ORIGIN'),
      this.configService.get<string>('NODE_ENV'),
    )[0] ||
    'http://localhost:5173';
  headers['HTTP-Referer'] = referer;
  headers['X-Title'] = 'GAMEHUB';
}
```

---

## 3. Analisis Risiko Bila Nilai Hard-Coded Tertinggal di Repositori Publik

1. **Kebocoran `DATABASE_URL` (Kredensial PostgreSQL)**: Siapa pun yang melihat repositori GitHub publik dapat langsung terhubung ke database production, membaca data pengguna (`users`), mengubah/menghapus seluruh katalog game, atau melakukan *ransomware/data exfiltration*.
2. **Kebocoran `JWT_SECRET`**: Penyerang dapat menandatangani token JWT palsu sendiri dengan role `ADMIN` tanpa perlu mengetahui kata sandi akun, sehingga seluruh proteksi `JwtAuthGuard` pada `POST/PATCH/DELETE /games`, `GET /auth/me`, dan `POST /ai/game-draft` langsung lumpuh.
3. **Kebocoran `AI_API_KEY`**: Bot pemindai otomatis di GitHub dapat mencuri API key dalam hitungan detik untuk menyalahgunakan kuota AI (menguras limit gratis atau menimbulkan tagihan biaya tidak sah), serta berisiko membuat kunci dicabut otomatis oleh provider AI.
4. **Hard-coded `http://localhost:3001` atau `CORS_ORIGIN` lokal**: Aplikasi frontend yang sudah di-deploy ke domain publik (misalnya Vercel) akan mencoba menghubungi `localhost` milik komputer pengunjung sendiri (gagal memuat data), atau request lintas origin diblokir browser dengan *CORS error*.
5. **Hard-coded `PORT` / bind hanya `localhost`**: Platform cloud seperti Render/Railway menetapkan port dinamis via env `PORT` dan membutuhkan binding `0.0.0.0`; jika di-hard-code, container akan gagal *health check* dan terus *restart*.

Seluruh file `.env` (termasuk `.env` di root dan `backend/.env`) dipastikan tetap tercantum di `.gitignore` (`git check-ignore`), sementara hanya `.env.example` dan `backend/.env.example` (berisi placeholder tanpa secret asli) yang disertakan ke repositori.
