import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Game as PrismaGame, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';
import {
  ALLOWED_GENRES,
  Game,
  GameRequirements,
  GameScreenshot,
  GameStats,
} from './entities/game.entity';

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
  constructor(private readonly prisma: PrismaService) {}

  private isPrismaError(error: unknown, code: string): boolean {
    return error instanceof Prisma.PrismaClientKnownRequestError && error.code === code;
  }

  private toGameEntity(record: PrismaGame): Game {
    return {
      id: record.id,
      title: record.title,
      tagline: record.tagline,
      genres: [...record.genres],
      genreLabel: record.genreLabel,
      cover: record.cover,
      banner: record.banner,
      capsule: record.capsule,
      screenshots: record.screenshots as unknown as GameScreenshot[],
      description: record.description,
      shortDescription: record.shortDescription,
      features: [...record.features],
      developer: record.developer,
      publisher: record.publisher,
      releaseDate: record.releaseDate,
      releaseISO: record.releaseISO,
      releaseYear: record.releaseYear,
      platform: record.platform,
      rating: record.rating,
      ratingSource: record.ratingSource,
      popularity: record.popularity,
      sizeGB: record.sizeGB,
      sizeLabel: record.sizeLabel,
      tag: record.tag,
      isNew: record.isNew,
      isFeatured: record.isFeatured,
      accent: record.accent,
      requirements: record.requirements as unknown as GameRequirements,
      createdAt: record.createdAt.toISOString(),
      updatedAt: record.updatedAt.toISOString(),
    };
  }

  async findAll(): Promise<Game[]> {
    const games = await this.prisma.game.findMany({
      orderBy: [{ popularity: 'desc' }, { title: 'asc' }],
    });
    return games.map((game) => this.toGameEntity(game));
  }

  async getStats(): Promise<GameStats> {
    const [totalGames, featuredCount, newReleasesCount, aggregation, genreCounts] =
      await Promise.all([
        this.prisma.game.count(),
        this.prisma.game.count({ where: { isFeatured: true } }),
        this.prisma.game.count({ where: { isNew: true } }),
        this.prisma.game.aggregate({
          _avg: { rating: true },
          _sum: { sizeGB: true },
        }),
        Promise.all(
          ALLOWED_GENRES.map(async (genre) => ({
            genre,
            count: await this.prisma.game.count({
              where: { genres: { has: genre } },
            }),
          })),
        ),
      ]);

    const byGenre: Record<string, number> = {};
    for (const item of genreCounts) {
      byGenre[item.genre] = item.count;
    }

    return {
      totalGames,
      featuredCount,
      newReleasesCount,
      averageRating:
        aggregation._avg.rating !== null ? Number(aggregation._avg.rating.toFixed(2)) : 0,
      totalSizeGB:
        aggregation._sum.sizeGB !== null ? Number(aggregation._sum.sizeGB.toFixed(1)) : 0,
      byGenre,
    };
  }

  async findOne(id: string): Promise<Game> {
    try {
      const found = await this.prisma.game.findUniqueOrThrow({
        where: { id },
      });
      return this.toGameEntity(found);
    } catch (error) {
      if (this.isPrismaError(error, 'P2025')) {
        throw new NotFoundException(`Game dengan ID "${id}" tidak ditemukan.`);
      }
      throw error;
    }
  }

  async create(createGameDto: CreateGameDto): Promise<Game> {
    const trimmedTitle = createGameDto.title.trim();
    const rawSlug = createGameDto.id ? slugify(createGameDto.id) : slugify(trimmedTitle);
    const candidateId = rawSlug || `game-${Date.now()}`;

    const duplicate = await this.prisma.game.findFirst({
      where: {
        OR: [
          { id: candidateId },
          { title: { equals: trimmedTitle, mode: 'insensitive' } },
        ],
      },
      select: { id: true },
    });

    if (duplicate) {
      throw new ConflictException(
        `Game dengan judul "${createGameDto.title}" atau ID "${candidateId}" sudah terdaftar di katalog.`,
      );
    }

    const { releaseDate, releaseYear } = formatReleaseDateId(createGameDto.releaseISO);
    const trimmedDescription = createGameDto.description.trim();
    const shortDesc =
      createGameDto.shortDescription?.trim() ||
      (trimmedDescription.length > 130
        ? `${trimmedDescription.slice(0, 127).trim()}...`
        : trimmedDescription);

    const uniqueGenres = [...new Set(createGameDto.genres)];
    const sizeGB = Number(createGameDto.sizeGB);
    const banner = createGameDto.banner?.trim() || 'images/fallback/fallback-wide.svg';

    const screenshots: GameScreenshot[] = [
      {
        src: banner,
        thumb: banner,
        alt: `Tangkapan layar ${trimmedTitle} (GAMEHUB)`,
        caption: `${trimmedTitle} — pratinjau`,
      },
    ];

    const requirements: GameRequirements = {
      verified: false,
      source: 'Input pengguna melalui REST API NestJS + Prisma PostgreSQL',
      minimum: {
        os: 'Windows 10 64-bit',
        processor: 'Intel Core i5 / AMD Ryzen 5',
        ram: '8 GB',
        gpu: 'GTX 1060 / RX 580',
        directx: 'Version 12',
        storage: `${sizeGB} GB`,
      },
      recommended: {
        os: 'Windows 11 64-bit',
        processor: 'Intel Core i7 / AMD Ryzen 7',
        ram: '16 GB',
        gpu: 'RTX 3060 / RX 6700 XT',
        directx: 'Version 12',
        storage: `${sizeGB} GB (SSD)`,
      },
    };

    try {
      const created = await this.prisma.game.create({
        data: {
          id: candidateId,
          title: trimmedTitle,
          tagline: createGameDto.tagline?.trim() || `${uniqueGenres[0]} PC unggulan di GAMEHUB.`,
          genres: uniqueGenres,
          genreLabel: createGameDto.genreLabel?.trim() || uniqueGenres.slice(0, 2).join(' '),
          cover: createGameDto.cover?.trim() || 'images/fallback/fallback-cover.svg',
          banner,
          capsule: createGameDto.capsule?.trim() || 'images/fallback/fallback-wide.svg',
          screenshots: screenshots as unknown as Prisma.InputJsonValue,
          description: trimmedDescription,
          shortDescription: shortDesc,
          features:
            createGameDto.features && createGameDto.features.length > 0
              ? createGameDto.features
              : [
                  `Genre ${uniqueGenres.join(', ')}`,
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
          popularity: Math.round(createGameDto.popularity ?? 82),
          sizeGB,
          sizeLabel: `± ${sizeGB} GB`,
          tag: createGameDto.tag ?? 'BARU',
          isNew: createGameDto.isNew ?? true,
          isFeatured: createGameDto.isFeatured ?? false,
          accent: '#7C3AED',
          requirements: requirements as unknown as Prisma.InputJsonValue,
        },
      });

      return this.toGameEntity(created);
    } catch (error) {
      if (this.isPrismaError(error, 'P2002')) {
        throw new ConflictException(
          `Game dengan judul "${createGameDto.title}" atau ID "${candidateId}" sudah terdaftar di katalog.`,
        );
      }
      throw error;
    }
  }

  async update(id: string, updateGameDto: UpdateGameDto): Promise<Game> {
    let existing: PrismaGame;
    try {
      existing = await this.prisma.game.findUniqueOrThrow({
        where: { id },
      });
    } catch (error) {
      if (this.isPrismaError(error, 'P2025')) {
        throw new NotFoundException(`Game dengan ID "${id}" tidak ditemukan.`);
      }
      throw error;
    }

    if (updateGameDto.title) {
      const trimmedTitle = updateGameDto.title.trim();
      const duplicateTitle = await this.prisma.game.findFirst({
        where: {
          id: { not: id },
          title: { equals: trimmedTitle, mode: 'insensitive' },
        },
        select: { id: true },
      });

      if (duplicateTitle) {
        throw new ConflictException(
          `Judul game "${updateGameDto.title}" sudah digunakan oleh game lain (${duplicateTitle.id}).`,
        );
      }
    }

    const data: Prisma.GameUpdateInput = {};

    if (updateGameDto.title !== undefined) {
      data.title = updateGameDto.title.trim();
    }
    if (updateGameDto.tagline !== undefined) {
      data.tagline = updateGameDto.tagline.trim();
    }
    if (updateGameDto.description !== undefined) {
      const trimmedDescription = updateGameDto.description.trim();
      data.description = trimmedDescription;
      if (updateGameDto.shortDescription === undefined) {
        data.shortDescription =
          trimmedDescription.length > 130
            ? `${trimmedDescription.slice(0, 127).trim()}...`
            : trimmedDescription;
      }
    }
    if (updateGameDto.shortDescription !== undefined) {
      data.shortDescription = updateGameDto.shortDescription.trim();
    }
    if (updateGameDto.genres !== undefined) {
      const nextGenres = [...new Set(updateGameDto.genres)];
      data.genres = nextGenres;
      if (updateGameDto.genreLabel === undefined) {
        data.genreLabel = nextGenres.slice(0, 2).join(' ');
      }
    }
    if (updateGameDto.genreLabel !== undefined) {
      data.genreLabel = updateGameDto.genreLabel.trim();
    }
    if (updateGameDto.developer !== undefined) {
      data.developer = updateGameDto.developer.trim();
    }
    if (updateGameDto.publisher !== undefined) {
      data.publisher = updateGameDto.publisher.trim();
    }
    if (updateGameDto.releaseISO !== undefined) {
      const { releaseDate, releaseYear } = formatReleaseDateId(updateGameDto.releaseISO);
      data.releaseISO = updateGameDto.releaseISO;
      data.releaseDate = releaseDate;
      data.releaseYear = releaseYear;
    }
    if (updateGameDto.platform !== undefined) {
      data.platform = updateGameDto.platform.trim();
    }
    if (updateGameDto.rating !== undefined) {
      data.rating = Number(updateGameDto.rating);
    }
    if (updateGameDto.popularity !== undefined) {
      data.popularity = Math.round(Number(updateGameDto.popularity));
    }
    if (updateGameDto.sizeGB !== undefined) {
      const nextSizeGB = Number(updateGameDto.sizeGB);
      data.sizeGB = nextSizeGB;
      data.sizeLabel = `± ${nextSizeGB} GB`;
    }
    if (updateGameDto.tag !== undefined) {
      data.tag = updateGameDto.tag;
    }
    if (updateGameDto.isNew !== undefined) {
      data.isNew = updateGameDto.isNew;
    }
    if (updateGameDto.isFeatured !== undefined) {
      data.isFeatured = updateGameDto.isFeatured;
    }
    if (updateGameDto.cover !== undefined) {
      data.cover = updateGameDto.cover.trim();
    }
    if (updateGameDto.banner !== undefined) {
      data.banner = updateGameDto.banner.trim();
    }
    if (updateGameDto.capsule !== undefined) {
      data.capsule = updateGameDto.capsule.trim();
    }
    if (updateGameDto.features !== undefined) {
      data.features = updateGameDto.features;
    }

    try {
      const updated = await this.prisma.game.update({
        where: { id: existing.id },
        data,
      });
      return this.toGameEntity(updated);
    } catch (error) {
      if (this.isPrismaError(error, 'P2025')) {
        throw new NotFoundException(`Game dengan ID "${id}" tidak ditemukan.`);
      }
      if (this.isPrismaError(error, 'P2002')) {
        throw new ConflictException(
          `Judul game "${updateGameDto.title ?? existing.title}" sudah digunakan oleh game lain.`,
        );
      }
      throw error;
    }
  }

  async remove(id: string): Promise<{ message: string; deleted: Game }> {
    try {
      const deleted = await this.prisma.game.delete({
        where: { id },
      });

      return {
        message: `Game "${deleted.title}" berhasil dihapus dari katalog.`,
        deleted: this.toGameEntity(deleted),
      };
    } catch (error) {
      if (this.isPrismaError(error, 'P2025')) {
        throw new NotFoundException(`Game dengan ID "${id}" tidak ditemukan.`);
      }
      throw error;
    }
  }
}
