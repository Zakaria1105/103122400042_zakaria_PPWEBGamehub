export const ALLOWED_GAME_TAGS = [
  'POPULER',
  'TRENDING',
  'BARU',
  'TERBARU',
  'TERVERIFIKASI',
] as const;

export type GameTag = (typeof ALLOWED_GAME_TAGS)[number];

/**
 * Kontrak draf game hasil transformasi AI yang 100% selaras dengan
 * CreateGameDto (backend/src/games/dto/create-game.dto.ts) dan schema.prisma.
 */
export interface AiGameDraft {
  title: string;
  tagline: string;
  description: string;
  genres: string[];
  developer: string;
  publisher: string;
  releaseISO: string;
  platform: string;
  rating: number;
  sizeGB: number;
  popularity: number;
  tag: GameTag;
  isNew: boolean;
  isFeatured: boolean;
}

export interface NormalizedGameDraftResult {
  draft: AiGameDraft;
  usedFallback: boolean;
  warnings: string[];
}

export interface AiGameDraftResponse extends NormalizedGameDraftResult {
  provider: string;
  model: string;
}
