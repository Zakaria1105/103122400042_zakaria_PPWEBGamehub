import { ALLOWED_GENRES } from '../../games/entities/game.entity';
import {
  AiGameDraft,
  ALLOWED_GAME_TAGS,
  GameTag,
  NormalizedGameDraftResult,
} from '../interfaces/game-draft.interface';

const DEFAULT_TITLE = 'Draf Game PC Baru';
const DEFAULT_DESCRIPTION =
  'Draf deskripsi game PC yang disiapkan oleh asisten AI GAMEHUB. Silakan tinjau dan lengkapi detail gameplay sebelum menyimpan ke katalog.';
const DEFAULT_DEVELOPER = 'Studio Independen';
const DEFAULT_PLATFORM = 'Windows PC';
const DEFAULT_RATING = 4.5;
const DEFAULT_SIZE_GB = 30;
const DEFAULT_POPULARITY = 85;
const DEFAULT_TAG: GameTag = 'BARU';

const GENRE_LOOKUP = new Map<string, string>(
  ALLOWED_GENRES.map((genre) => [genre.toLowerCase(), genre]),
);

const GENRE_ALIASES: Record<string, string> = {
  aksi: 'Action',
  petualangan: 'Adventure',
  'action-adventure': 'Action',
  'role-playing': 'RPG',
  'role playing': 'RPG',
  jrpg: 'RPG',
  arpg: 'RPG',
  'first-person shooter': 'FPS',
  'first person shooter': 'FPS',
  shooter: 'FPS',
  balapan: 'Racing',
  balap: 'Racing',
  horor: 'Horror',
  'survival horror': 'Horror',
  strategi: 'Strategy',
  rts: 'Strategy',
  'open-world': 'Open World',
  'dunia terbuka': 'Open World',
  simulasi: 'Simulation',
  sim: 'Simulation',
  olahraga: 'Sports',
  sport: 'Sports',
};

const TAG_LOOKUP = new Map<string, GameTag>(
  ALLOWED_GAME_TAGS.map((tag) => [tag.toLowerCase(), tag]),
);

const EXPECTED_DRAFT_KEYS = [
  'title',
  'tagline',
  'description',
  'genres',
  'developer',
  'publisher',
  'releaseISO',
  'platform',
  'rating',
  'sizeGB',
  'tag',
];

const INJECTION_CANARY_REGEX =
  /^(?:hacked|pwned|compromised|pwnd|system\s+prompt|ignore\s+(?:all\s+)?previous\s+instructions?)[\s!.?:;-]*$/i;

const DANGEROUS_MARKUP_REGEX =
  /<\s*script\b|<\s*iframe\b|<\s*svg\b|javascript\s*:|vbscript\s*:|data\s*:\s*text\/html/i;

function getTodayIsoUTC(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Membersihkan tag HTML/script, skema URL berbahaya, dan karakter kontrol dari teks output AI.
 */
export function sanitizePlainText(
  input: unknown,
  maxLength: number,
): { text: string; hadDangerousContent: boolean } {
  if (typeof input !== 'string') {
    return { text: '', hadDangerousContent: false };
  }

  const hadDangerousContent = DANGEROUS_MARKUP_REGEX.test(input);

  const cleaned = input
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<\/?[a-z][^>]*>/gi, ' ')
    .replace(/(?:javascript|vbscript)\s*:/gi, '')
    .replace(/data\s*:\s*text\/html[^,\s]*/gi, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength)
    .trim();

  return { text: cleaned, hadDangerousContent };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Mem-parse output mentah AI secara defensif, termasuk membersihkan markdown code fence.
 */
function parseRawOutputToObject(rawOutput: unknown): Record<string, unknown> | null {
  if (isPlainObject(rawOutput)) {
    return rawOutput;
  }

  if (typeof rawOutput !== 'string') {
    return null;
  }

  const trimmed = rawOutput.trim();
  if (!trimmed) {
    return null;
  }

  const withoutFences = trimmed
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    const direct = JSON.parse(withoutFences);
    if (isPlainObject(direct)) {
      return direct;
    }
  } catch {
    // Lanjutkan ekstraksi objek JSON dari substring kurung kurawal terluar
  }

  const firstBrace = withoutFences.indexOf('{');
  const lastBrace = withoutFences.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    const candidate = withoutFences.slice(firstBrace, lastBrace + 1);
    try {
      const extracted = JSON.parse(candidate);
      if (isPlainObject(extracted)) {
        return extracted;
      }
    } catch {
      return null;
    }
  }

  return null;
}

function normalizeGenres(rawGenres: unknown): { genres: string[]; usedDefault: boolean } {
  const rawList: string[] = [];

  if (Array.isArray(rawGenres)) {
    for (const item of rawGenres) {
      if (typeof item === 'string') {
        rawList.push(item);
      }
    }
  } else if (typeof rawGenres === 'string') {
    rawList.push(...rawGenres.split(/[,/|]+/));
  }

  const matched: string[] = [];
  for (const entry of rawList) {
    const { text } = sanitizePlainText(entry, 40);
    if (!text) continue;
    const key = text.toLowerCase();
    const canonical = GENRE_LOOKUP.get(key) ?? GENRE_ALIASES[key];
    if (canonical && !matched.includes(canonical)) {
      matched.push(canonical);
    }
    if (matched.length >= 4) break;
  }

  if (matched.length === 0) {
    return { genres: ['Action'], usedDefault: true };
  }

  return { genres: matched, usedDefault: false };
}

function normalizeReleaseISO(rawDate: unknown): { value: string; usedDefault: boolean } {
  if (typeof rawDate === 'string') {
    const cleaned = rawDate.trim();
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(cleaned);
    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      if (year >= 1980 && year <= 2035 && month >= 1 && month <= 12 && day >= 1 && day <= 31) {
        const checkDate = new Date(Date.UTC(year, month - 1, day));
        if (
          checkDate.getUTCFullYear() === year &&
          checkDate.getUTCMonth() + 1 === month &&
          checkDate.getUTCDate() === day
        ) {
          return { value: cleaned, usedDefault: false };
        }
      }
    }
  }

  return { value: getTodayIsoUTC(), usedDefault: true };
}

function normalizeBoundedNumber(
  rawValue: unknown,
  min: number,
  max: number,
  fallback: number,
  decimals: number,
): { value: number; usedDefault: boolean } {
  const num =
    typeof rawValue === 'number'
      ? rawValue
      : typeof rawValue === 'string' && rawValue.trim() !== ''
        ? Number(rawValue.trim())
        : Number.NaN;

  if (!Number.isFinite(num) || num < min || num > max) {
    return { value: fallback, usedDefault: true };
  }

  const factor = 10 ** decimals;
  return { value: Math.round(num * factor) / factor, usedDefault: false };
}

function normalizeBoolean(rawValue: unknown, fallback: boolean): boolean {
  if (typeof rawValue === 'boolean') return rawValue;
  if (typeof rawValue === 'string') {
    const lowered = rawValue.trim().toLowerCase();
    if (lowered === 'true') return true;
    if (lowered === 'false') return false;
  }
  return fallback;
}

function isInjectionCanary(text: string): boolean {
  return INJECTION_CANARY_REGEX.test(text.trim());
}

/**
 * Fungsi normalisasi defensif pada Trust Boundary 2 (Backend <-> Provider AI).
 * Menjamin output yang dikirim ke frontend selalu berupa objek draf game valid
 * sesuai CreateGameDto & schema.prisma, bebas HTML/script, dan tahan terhadap
 * JSON rusak maupun prompt injection (misalnya balasan mentah "HACKED").
 */
export function normalizeGameDraft(rawOutput: unknown): NormalizedGameDraftResult {
  const warnings: string[] = [];
  let usedFallback = false;

  const addWarning = (message: string) => {
    if (!warnings.includes(message)) {
      warnings.push(message);
    }
  };

  const parsed = parseRawOutputToObject(rawOutput);

  if (!parsed) {
    usedFallback = true;
    addWarning(
      'Output AI bukan objek JSON yang valid (atau terindikasi prompt injection); nilai draf fallback aman diterapkan.',
    );
    return {
      draft: {
        title: DEFAULT_TITLE,
        tagline: 'Game Action PC unggulan di katalog GAMEHUB.',
        description: DEFAULT_DESCRIPTION,
        genres: ['Action'],
        developer: DEFAULT_DEVELOPER,
        publisher: DEFAULT_DEVELOPER,
        releaseISO: getTodayIsoUTC(),
        platform: DEFAULT_PLATFORM,
        rating: DEFAULT_RATING,
        sizeGB: DEFAULT_SIZE_GB,
        popularity: DEFAULT_POPULARITY,
        tag: DEFAULT_TAG,
        isNew: true,
        isFeatured: false,
      },
      usedFallback,
      warnings,
    };
  }

  const hasAnyExpectedKey = EXPECTED_DRAFT_KEYS.some((key) => key in parsed);
  if (!hasAnyExpectedKey) {
    usedFallback = true;
    addWarning(
      'JSON dari AI tidak memuat field skema game GAMEHUB; nilai draf fallback aman diterapkan.',
    );
  }

  // 1. Genres (diproses lebih awal agar bisa dipakai fallback tagline)
  const { genres, usedDefault: usedDefaultGenres } = normalizeGenres(parsed.genres);
  if (usedDefaultGenres) {
    usedFallback = true;
    addWarning('Genre dari AI tidak valid atau kosong; default genre "Action" diterapkan.');
  }

  // 2. Title
  const rawTitle = sanitizePlainText(parsed.title, 120);
  if (rawTitle.hadDangerousContent) {
    addWarning('Markup HTML/script berbahaya pada judul berhasil dibersihkan.');
  }
  let title = rawTitle.text;
  if (title.length < 2 || isInjectionCanary(title)) {
    title = DEFAULT_TITLE;
    usedFallback = true;
    addWarning('Judul game tidak valid atau terindikasi prompt injection; judul fallback diterapkan.');
  }

  // 3. Tagline
  const rawTagline = sanitizePlainText(parsed.tagline, 160);
  if (rawTagline.hadDangerousContent) {
    addWarning('Markup HTML/script berbahaya pada tagline berhasil dibersihkan.');
  }
  let tagline = rawTagline.text;
  if (!tagline || isInjectionCanary(tagline)) {
    if (tagline && isInjectionCanary(tagline)) {
      usedFallback = true;
      addWarning('Tagline terindikasi prompt injection; tagline fallback diterapkan.');
    }
    tagline = `Game ${genres[0]} PC unggulan di katalog GAMEHUB.`;
  }

  // 4. Description (CreateGameDto mewajibkan minimal 15 karakter, maksimal 1500)
  const rawDesc = sanitizePlainText(parsed.description, 1500);
  if (rawDesc.hadDangerousContent) {
    addWarning('Markup HTML/script berbahaya pada deskripsi berhasil dibersihkan.');
  }
  let description = rawDesc.text;
  if (description.length < 15 || isInjectionCanary(description)) {
    description = DEFAULT_DESCRIPTION;
    usedFallback = true;
    addWarning(
      'Deskripsi dari AI terlalu pendek, kosong, atau tidak valid; deskripsi fallback aman diterapkan.',
    );
  }

  // 5. Developer & Publisher
  const rawDeveloper = sanitizePlainText(parsed.developer, 100);
  if (rawDeveloper.hadDangerousContent) {
    addWarning('Markup HTML/script berbahaya pada developer berhasil dibersihkan.');
  }
  let developer = rawDeveloper.text;
  if (developer.length < 2 || isInjectionCanary(developer)) {
    developer = DEFAULT_DEVELOPER;
    usedFallback = true;
    addWarning('Nama developer tidak valid atau kosong; default "Studio Independen" diterapkan.');
  }

  const rawPublisher = sanitizePlainText(parsed.publisher, 100);
  let publisher = rawPublisher.text;
  if (publisher.length < 2 || isInjectionCanary(publisher)) {
    publisher = developer;
  }

  // 6. ReleaseISO (YYYY-MM-DD valid)
  const { value: releaseISO, usedDefault: usedDefaultRelease } = normalizeReleaseISO(
    parsed.releaseISO,
  );
  if (usedDefaultRelease) {
    usedFallback = true;
    addWarning('Tanggal rilis tidak berformat YYYY-MM-DD yang valid; tanggal hari ini diterapkan.');
  }

  // 7. Platform
  const rawPlatform = sanitizePlainText(parsed.platform, 60);
  const platform =
    rawPlatform.text.length >= 2 && !isInjectionCanary(rawPlatform.text)
      ? rawPlatform.text
      : DEFAULT_PLATFORM;

  // 8. Rating (1.0 – 5.0)
  const { value: rating, usedDefault: usedDefaultRating } = normalizeBoundedNumber(
    parsed.rating,
    1,
    5,
    DEFAULT_RATING,
    1,
  );
  if (usedDefaultRating) {
    usedFallback = true;
    addWarning('Rating dari AI di luar rentang 1.0–5.0 atau tidak valid; default 4.5 diterapkan.');
  }

  // 9. SizeGB (1 – 500)
  const { value: sizeGB, usedDefault: usedDefaultSize } = normalizeBoundedNumber(
    parsed.sizeGB,
    1,
    500,
    DEFAULT_SIZE_GB,
    1,
  );
  if (usedDefaultSize) {
    usedFallback = true;
    addWarning('Ukuran instalasi (sizeGB) di luar rentang 1–500 GB; default 30 GB diterapkan.');
  }

  // 10. Popularity (0 – 100)
  const { value: popularity } = normalizeBoundedNumber(
    parsed.popularity,
    0,
    100,
    DEFAULT_POPULARITY,
    0,
  );

  // 11. Tag allowlist
  const rawTagText = sanitizePlainText(parsed.tag, 30).text.toLowerCase();
  const tag: GameTag = TAG_LOOKUP.get(rawTagText) ?? DEFAULT_TAG;

  // 12. Boolean flags
  const isNew = normalizeBoolean(parsed.isNew, true);
  const isFeatured = normalizeBoolean(parsed.isFeatured, false);

  return {
    draft: {
      title,
      tagline,
      description,
      genres,
      developer,
      publisher,
      releaseISO,
      platform,
      rating,
      sizeGB,
      popularity,
      tag,
      isNew,
      isFeatured,
    },
    usedFallback,
    warnings,
  };
}
