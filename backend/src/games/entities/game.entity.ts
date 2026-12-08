export interface GameScreenshot {
  src: string;
  thumb: string;
  alt: string;
  caption: string;
}

export interface SystemSpec {
  os: string;
  processor: string;
  ram: string;
  gpu: string;
  directx: string;
  storage: string;
}

export interface GameRequirements {
  verified: boolean;
  source: string;
  minimum: SystemSpec;
  recommended: SystemSpec;
}

export const ALLOWED_GENRES = [
  'Action',
  'Adventure',
  'RPG',
  'FPS',
  'Racing',
  'Horror',
  'Strategy',
  'Open World',
  'Simulation',
  'Sports',
] as const;

export type GameGenre = (typeof ALLOWED_GENRES)[number];

/**
 * Entity Game yang merepresentasikan kontrak data utama antara backend NestJS
 * dan frontend React GAMEHUB (selaras dengan src/data/games.js).
 */
export class Game {
  id: string;
  title: string;
  tagline: string;
  genres: string[];
  genreLabel: string;
  cover: string;
  banner: string;
  capsule: string;
  screenshots: GameScreenshot[];
  description: string;
  shortDescription: string;
  features: string[];
  developer: string;
  publisher: string;
  releaseDate: string;
  releaseISO: string;
  releaseYear: number;
  platform: string;
  rating: number;
  ratingSource: string;
  popularity: number;
  sizeGB: number;
  sizeLabel: string;
  tag: string | null;
  isNew: boolean;
  isFeatured: boolean;
  accent: string;
  requirements: GameRequirements;
  createdAt: string;
  updatedAt: string;
}

export interface GameStats {
  totalGames: number;
  featuredCount: number;
  newReleasesCount: number;
  averageRating: number;
  totalSizeGB: number;
  byGenre: Record<string, number>;
}
