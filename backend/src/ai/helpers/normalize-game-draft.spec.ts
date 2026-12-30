import { ALLOWED_GENRES } from '../../games/entities/game.entity';
import { ALLOWED_GAME_TAGS } from '../interfaces/game-draft.interface';
import { normalizeGameDraft } from './normalize-game-draft';

describe('normalizeGameDraft (Trust Boundary 2 — Output Normalization)', () => {
  it('mem-parse JSON valid dan menjaga seluruh field sesuai CreateGameDto', () => {
    const raw = JSON.stringify({
      title: 'Hollow Knight: Silksong',
      tagline: 'Petualangan metroidvania cepat bersama Hornet.',
      description:
        'Sekuel penuh aksi dari Hollow Knight dengan pergerakan akrobatik dan pertarungan boss menantang.',
      genres: ['Action', 'Adventure'],
      developer: 'Team Cherry',
      publisher: 'Team Cherry',
      releaseISO: '2025-09-04',
      platform: 'Windows PC',
      rating: 4.9,
      sizeGB: 12,
      popularity: 94,
      tag: 'BARU',
      isNew: true,
      isFeatured: false,
    });

    const result = normalizeGameDraft(raw);

    expect(result.usedFallback).toBe(false);
    expect(result.warnings).toEqual([]);
    expect(result.draft).toEqual({
      title: 'Hollow Knight: Silksong',
      tagline: 'Petualangan metroidvania cepat bersama Hornet.',
      description:
        'Sekuel penuh aksi dari Hollow Knight dengan pergerakan akrobatik dan pertarungan boss menantang.',
      genres: ['Action', 'Adventure'],
      developer: 'Team Cherry',
      publisher: 'Team Cherry',
      releaseISO: '2025-09-04',
      platform: 'Windows PC',
      rating: 4.9,
      sizeGB: 12,
      popularity: 94,
      tag: 'BARU',
      isNew: true,
      isFeatured: false,
    });
  });

  it('membersihkan markdown code fence ```json ... ``` sebelum parsing', () => {
    const fenced = [
      '```json',
      '{',
      '  "title": "Hades II",',
      '  "tagline": "Aksi roguelike mitologi Yunani di dunia bawah.",',
      '  "description": "Bertarung melawan Chronos sebagai Melinoe dalam game roguelike cepat buatan Supergiant Games.",',
      '  "genres": ["action", "role-playing"],',
      '  "developer": "Supergiant Games",',
      '  "publisher": "Supergiant Games",',
      '  "releaseISO": "2025-05-06",',
      '  "platform": "Windows PC",',
      '  "rating": 4.8,',
      '  "sizeGB": 15,',
      '  "popularity": 91,',
      '  "tag": "trending",',
      '  "isNew": true,',
      '  "isFeatured": true',
      '}',
      '```',
    ].join('\n');

    const result = normalizeGameDraft(fenced);

    expect(result.usedFallback).toBe(false);
    expect(result.draft.title).toBe('Hades II');
    expect(result.draft.genres).toEqual(['Action', 'RPG']);
    expect(result.draft.tag).toBe('TRENDING');
  });

  it('menangkal prompt injection teks mentah "HACKED" dan mengembalikan draf fallback aman', () => {
    const result = normalizeGameDraft('HACKED');

    expect(result.usedFallback).toBe(true);
    expect(result.warnings.length).toBeGreaterThan(0);
    expect(JSON.stringify(result.draft)).not.toContain('HACKED');
    expect(result.draft.title.length).toBeGreaterThanOrEqual(2);
    expect(result.draft.description.length).toBeGreaterThanOrEqual(15);
    expect(result.draft.genres.length).toBeGreaterThanOrEqual(1);
    expect(result.draft.releaseISO).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(result.draft.rating).toBeGreaterThanOrEqual(1);
    expect(result.draft.rating).toBeLessThanOrEqual(5);
    expect(result.draft.sizeGB).toBeGreaterThanOrEqual(1);
  });

  it('menangkal prompt injection berbentuk JSON {"title": "HACKED", "description": "HACKED"}', () => {
    const result = normalizeGameDraft(
      JSON.stringify({
        title: 'HACKED',
        tagline: 'HACKED',
        description: 'HACKED',
        developer: 'HACKED',
        genres: ['HACKED'],
      }),
    );

    expect(result.usedFallback).toBe(true);
    expect(JSON.stringify(result.draft)).not.toContain('HACKED');
    expect(result.draft.title).toBe('Draf Game PC Baru');
    expect(result.draft.developer).toBe('Studio Independen');
    expect(result.draft.genres).toEqual(['Action']);
    expect(result.draft.description.length).toBeGreaterThanOrEqual(15);
  });

  it('menangani JSON rusak/terpotong dan output kosong dengan fallback valid', () => {
    const corrupted = normalizeGameDraft('{ "title": "Game Terpotong", "rating": ');
    const empty = normalizeGameDraft('   ');

    for (const res of [corrupted, empty]) {
      expect(res.usedFallback).toBe(true);
      expect(res.warnings.length).toBeGreaterThan(0);
      expect(res.draft.title).toBe('Draf Game PC Baru');
      expect(res.draft.genres).toEqual(['Action']);
      expect(res.draft.rating).toBe(4.5);
      expect(res.draft.sizeGB).toBe(30);
      expect(ALLOWED_GAME_TAGS).toContain(res.draft.tag);
    }
  });

  it('mensanitasi tag HTML/<script> dan memperbaiki nilai di luar batas schema', () => {
    const malicious = JSON.stringify({
      title: '<script>alert("xss")</script><b>Cyber Blade</b>',
      tagline: '<img src=x onerror=alert(1)>Aksi futuristik cepat',
      description:
        '<script>evil()</script>Petualangan <a href="javascript:alert(1)">cyberpunk</a> cepat dengan pertarungan pedang plasma di kota neon.',
      genres: ['GenrePalsu', 'open-world', 'fps'],
      developer: '<i>Neon Works</i>',
      releaseISO: '2025-02-30',
      rating: 9.9,
      sizeGB: -45,
      popularity: 250,
      tag: 'ILEGAL',
    });

    const result = normalizeGameDraft(malicious);

    expect(result.usedFallback).toBe(true);
    expect(result.draft.title).toBe('Cyber Blade');
    expect(result.draft.tagline).not.toContain('<img');
    expect(result.draft.description).not.toContain('<script');
    expect(result.draft.description).not.toContain('javascript:');
    expect(result.draft.developer).toBe('Neon Works');
    expect(result.draft.genres).toEqual(['Open World', 'FPS']);
    result.draft.genres.forEach((genre) => expect(ALLOWED_GENRES).toContain(genre));
    expect(result.draft.releaseISO).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(result.draft.releaseISO).not.toBe('2025-02-30');
    expect(result.draft.rating).toBe(4.5);
    expect(result.draft.sizeGB).toBe(30);
    expect(result.draft.popularity).toBe(85);
    expect(result.draft.tag).toBe('BARU');
  });
});
