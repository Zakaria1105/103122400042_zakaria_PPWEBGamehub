import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import { Game } from './entities/game.entity';
import { INITIAL_GAMES } from './data/initial-games';

const MONTHS_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatReleaseDateId(iso: string): { releaseDate: string; releaseYear: number } {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) {
    return { releaseDate: iso, releaseYear: new Date().getUTCFullYear() };
  }
  const day = parsed.getUTCDate();
  const month = MONTHS_ID[parsed.getUTCMonth()] ?? 'Jan';
  const year = parsed.getUTCFullYear();
  return { releaseDate: `${day} ${month} ${year}`, releaseYear: year };
}

@Injectable()
export class GamesService {
  /**
   * Penyimpanan sementara berbasis array di dalam memori (tanpa database/ORM)
   * sesuai persyaratan Tugas Bab 9. Data kembali ke kondisi awal saat restart.
   */
  private games: Game[] = INITIAL_GAMES.map((game) => ({
    ...game,
    genres: [...game.genres],
    features: [...game.features],
    screenshots: game.screenshots.map((shot) => ({ ...shot })),
    requirements: {
      ...game.requirements,
      minimum: { ...game.requirements.minimum },
      recommended: { ...game.requirements.recommended },
    },
  }));

  findAll(): Game[] {
    return [...this.games].sort((a, b) => b.popularity - a.popularity || a.title.localeCompare(b.title));
  }

  findOne(id: string): Game {
    const found = this.games.find((game) => game.id === id);
    if (!found) {
      throw new NotFoundException(`Game dengan ID "${id}" tidak ditemukan.`);
    }
    return found;
  }

  create(createGameDto: CreateGameDto): Game {
    const normalizedTitle = createGameDto.title.trim().toLowerCase();
    const candidateId = createGameDto.id ? slugify(createGameDto.id) : slugify(createGameDto.title);

    const duplicate = this.games.find(
      (game) => game.id === candidateId || game.title.trim().toLowerCase() === normalizedTitle,
    );
    if (duplicate) {
      throw new ConflictException(
        `Game dengan judul "${createGameDto.title}" atau ID "${candidateId}" sudah terdaftar di katalog.`,
      );
    }

    const now = new Date().toISOString();
    const { releaseDate, releaseYear } = formatReleaseDateId(createGameDto.releaseISO);
    const shortDesc =
      createGameDto.shortDescription?.trim() ||
      (createGameDto.description.length > 130
        ? `${createGameDto.description.slice(0, 127).trim()}...`
        : createGameDto.description.trim());

    const newGame: Game = {
      id: candidateId,
      title: createGameDto.title.trim(),
      tagline: createGameDto.tagline?.trim() || `${createGameDto.genres[0]} PC unggulan di GAMEHUB.`,
      genres: [...new Set(createGameDto.genres)],
      genreLabel: createGameDto.genreLabel?.trim() || createGameDto.genres.slice(0, 2).join(' '),
      cover: createGameDto.cover?.trim() || 'images/fallback/fallback-cover.svg',
      banner: createGameDto.banner?.trim() || 'images/fallback/fallback-wide.svg',
      capsule: createGameDto.capsule?.trim() || 'images/fallback/fallback-wide.svg',
      screenshots: [
        {
          src: createGameDto.banner?.trim() || 'images/fallback/fallback-wide.svg',
          thumb: createGameDto.banner?.trim() || 'images/fallback/fallback-wide.svg',
          alt: `Tangkapan layar ${createGameDto.title.trim()} (GAMEHUB)`,
          caption: `${createGameDto.title.trim()} — pratinjau`,
        },
      ],
      description: createGameDto.description.trim(),
      shortDescription: shortDesc,
      features:
        createGameDto.features && createGameDto.features.length > 0
          ? createGameDto.features
          : [
              `Genre ${createGameDto.genres.join(', ')}`,
              `Dikembangkan oleh ${createGameDto.developer.trim()}`,
              `Tersedia untuk ${createGameDto.platform?.trim() || 'Windows PC'}`,
            ],
      developer: createGameDto.developer.trim(),
      publisher: createGameDto.publisher?.trim() || createGameDto.developer.trim(),
      releaseDate,
      releaseISO: createGameDto.releaseISO,
      releaseYear,
      platform: createGameDto.platform?.trim() || 'Windows PC',
      rating: Number(createGameDto.rating),
      ratingSource: 'Input Kelola Game GAMEHUB',
      popularity: createGameDto.popularity ?? 82,
      sizeGB: Number(createGameDto.sizeGB),
      sizeLabel: `± ${Number(createGameDto.sizeGB)} GB`,
      tag: createGameDto.tag ?? 'BARU',
      isNew: createGameDto.isNew ?? true,
      isFeatured: createGameDto.isFeatured ?? false,
      accent: '#7C3AED',
      requirements: {
        verified: false,
        source: 'Input pengguna melalui REST API NestJS',
        minimum: {
          os: 'Windows 10 64-bit',
          processor: 'Intel Core i5 / AMD Ryzen 5',
          ram: '8 GB',
          gpu: 'GTX 1060 / RX 580',
          directx: 'Version 12',
          storage: `${Number(createGameDto.sizeGB)} GB`,
        },
        recommended: {
          os: 'Windows 11 64-bit',
          processor: 'Intel Core i7 / AMD Ryzen 7',
          ram: '16 GB',
          gpu: 'RTX 3060 / RX 6700 XT',
          directx: 'Version 12',
          storage: `${Number(createGameDto.sizeGB)} GB (SSD)`,
        },
      },
      createdAt: now,
      updatedAt: now,
    };

    this.games.unshift(newGame);
    return newGame;
  }

  update(id: string, updateGameDto: UpdateGameDto): Game {
    const index = this.games.findIndex((game) => game.id === id);
    if (index === -1) {
      throw new NotFoundException(`Game dengan ID "${id}" tidak ditemukan.`);
    }

    const existing = this.games[index];

    if (updateGameDto.title) {
      const normalizedTitle = updateGameDto.title.trim().toLowerCase();
      const duplicateTitle = this.games.find(
        (game) => game.id !== id && game.title.trim().toLowerCase() === normalizedTitle,
      );
      if (duplicateTitle) {
        throw new ConflictException(
          `Judul game "${updateGameDto.title}" sudah digunakan oleh game lain (${duplicateTitle.id}).`,
        );
      }
    }

    const nextReleaseISO = updateGameDto.releaseISO ?? existing.releaseISO;
    const { releaseDate, releaseYear } = updateGameDto.releaseISO
      ? formatReleaseDateId(nextReleaseISO)
      : { releaseDate: existing.releaseDate, releaseYear: existing.releaseYear };

    const nextSizeGB =
      updateGameDto.sizeGB !== undefined ? Number(updateGameDto.sizeGB) : existing.sizeGB;
    const nextGenres = updateGameDto.genres ? [...new Set(updateGameDto.genres)] : existing.genres;

    const updated: Game = {
      ...existing,
      ...updateGameDto,
      id: existing.id,
      title: updateGameDto.title ? updateGameDto.title.trim() : existing.title,
      description: updateGameDto.description
        ? updateGameDto.description.trim()
        : existing.description,
      shortDescription: updateGameDto.shortDescription
        ? updateGameDto.shortDescription.trim()
        : updateGameDto.description
          ? `${updateGameDto.description.trim().slice(0, 127)}`
          : existing.shortDescription,
      developer: updateGameDto.developer ? updateGameDto.developer.trim() : existing.developer,
      publisher: updateGameDto.publisher ? updateGameDto.publisher.trim() : existing.publisher,
      genres: nextGenres,
      genreLabel:
        updateGameDto.genreLabel?.trim() ||
        (updateGameDto.genres ? nextGenres.slice(0, 2).join(' ') : existing.genreLabel),
      releaseISO: nextReleaseISO,
      releaseDate,
      releaseYear,
      rating: updateGameDto.rating !== undefined ? Number(updateGameDto.rating) : existing.rating,
      sizeGB: nextSizeGB,
      sizeLabel: updateGameDto.sizeGB !== undefined ? `± ${nextSizeGB} GB` : existing.sizeLabel,
      updatedAt: new Date().toISOString(),
    };

    this.games[index] = updated;
    return updated;
  }

  remove(id: string): { message: string; deleted: Game } {
    const index = this.games.findIndex((game) => game.id === id);
    if (index === -1) {
      throw new NotFoundException(`Game dengan ID "${id}" tidak ditemukan.`);
    }

    const [deleted] = this.games.splice(index, 1);
    return {
      message: `Game "${deleted.title}" berhasil dihapus dari katalog.`,
      deleted,
    };
  }
}
