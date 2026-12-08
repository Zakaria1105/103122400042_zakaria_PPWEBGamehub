import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Game as PrismaGame, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { INITIAL_GAMES } from './data/initial-games';
import { GamesService } from './games.service';

function toPrismaRecord(game: (typeof INITIAL_GAMES)[number]): PrismaGame {
  return {
    ...game,
    screenshots: game.screenshots as unknown as Prisma.JsonValue,
    requirements: game.requirements as unknown as Prisma.JsonValue,
    createdAt: new Date(game.createdAt),
    updatedAt: new Date(game.updatedAt),
  };
}

function makePrismaError(code: string): Prisma.PrismaClientKnownRequestError {
  return new Prisma.PrismaClientKnownRequestError(`Prisma error ${code}`, {
    code,
    clientVersion: '6.19.3',
  });
}

describe('GamesService (Prisma ORM)', () => {
  let service: GamesService;
  let prismaMock: {
    game: {
      findMany: jest.Mock;
      findUniqueOrThrow: jest.Mock;
      findFirst: jest.Mock;
      create: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
      count: jest.Mock;
      aggregate: jest.Mock;
    };
  };

  const sampleRecords = INITIAL_GAMES.map(toPrismaRecord);

  beforeEach(async () => {
    prismaMock = {
      game: {
        findMany: jest.fn(),
        findUniqueOrThrow: jest.fn(),
        findFirst: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
        count: jest.fn(),
        aggregate: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GamesService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<GamesService>(GamesService);
  });

  it('mengembalikan seluruh game dari PrismaService terurut berdasarkan popularitas dan judul', async () => {
    prismaMock.game.findMany.mockResolvedValue(sampleRecords);

    const games = await service.findAll();

    expect(prismaMock.game.findMany).toHaveBeenCalledWith({
      orderBy: [{ popularity: 'desc' }, { title: 'asc' }],
    });
    expect(games).toHaveLength(16);
    expect(typeof games[0].createdAt).toBe('string');
  });

  it('menemukan satu game berdasarkan ID', async () => {
    const eldenRing = sampleRecords.find((g) => g.id === 'elden-ring')!;
    prismaMock.game.findUniqueOrThrow.mockResolvedValue(eldenRing);

    const game = await service.findOne('elden-ring');

    expect(prismaMock.game.findUniqueOrThrow).toHaveBeenCalledWith({
      where: { id: 'elden-ring' },
    });
    expect(game.title).toBe('Elden Ring');
  });

  it('melempar NotFoundException saat Prisma mengembalikan P2025 pada findOne', async () => {
    prismaMock.game.findUniqueOrThrow.mockRejectedValue(makePrismaError('P2025'));

    await expect(service.findOne('tidak-ditemukan')).rejects.toThrow(NotFoundException);
  });

  it('menambahkan, mengubah, dan menghapus game secara penuh (CRUD)', async () => {
    const now = new Date('2026-12-08T10:00:00.000Z');
    prismaMock.game.findFirst.mockResolvedValue(null);
    prismaMock.game.create.mockImplementation(async ({ data }) => ({
      ...data,
      createdAt: now,
      updatedAt: now,
    }));

    const created = await service.create({
      title: 'Hades II',
      description: 'Action roguelike mitologi Yunani di dunia bawah tanah bersama Melinoe.',
      genres: ['Action', 'RPG'],
      developer: 'Supergiant Games',
      releaseISO: '2025-05-06',
      rating: 4.8,
      sizeGB: 14,
    });

    expect(created.id).toBe('hades-ii');
    expect(created.rating).toBe(4.8);
    expect(prismaMock.game.create).toHaveBeenCalledTimes(1);

    const createdRecord: PrismaGame = {
      ...created,
      screenshots: created.screenshots as unknown as Prisma.JsonValue,
      requirements: created.requirements as unknown as Prisma.JsonValue,
      createdAt: now,
      updatedAt: now,
    };

    prismaMock.game.findUniqueOrThrow.mockResolvedValue(createdRecord);
    prismaMock.game.update.mockResolvedValue({
      ...createdRecord,
      rating: 4.9,
      sizeGB: 16,
      sizeLabel: '± 16 GB',
      updatedAt: new Date('2026-12-08T11:00:00.000Z'),
    });

    const updated = await service.update(created.id, { rating: 4.9, sizeGB: 16 });
    expect(updated.rating).toBe(4.9);
    expect(updated.sizeGB).toBe(16);
    expect(updated.sizeLabel).toBe('± 16 GB');

    prismaMock.game.delete.mockResolvedValue({
      ...createdRecord,
      rating: 4.9,
      sizeGB: 16,
    });

    const removed = await service.remove(created.id);
    expect(removed.deleted.id).toBe('hades-ii');
    expect(removed.message).toContain('Hades II');
  });

  it('melempar ConflictException saat menambahkan game duplikat atau Prisma P2002', async () => {
    prismaMock.game.findFirst.mockResolvedValue(null);
    prismaMock.game.create.mockRejectedValue(makePrismaError('P2002'));

    await expect(
      service.create({
        title: 'Elden Ring',
        description: 'Percobaan judul duplikat untuk menguji ConflictException P2002.',
        genres: ['Action', 'RPG'],
        developer: 'FromSoftware',
        releaseISO: '2022-02-24',
        rating: 4.8,
        sizeGB: 60,
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('melempar NotFoundException saat menghapus ID yang tidak ada (P2025)', async () => {
    prismaMock.game.delete.mockRejectedValue(makePrismaError('P2025'));

    await expect(service.remove('tidak-ada')).rejects.toThrow(NotFoundException);
  });

  it('menghitung statistik katalog menggunakan count, aggregate, dan where', async () => {
    prismaMock.game.count.mockImplementation(async (args?: { where?: Record<string, unknown> }) => {
      if (!args?.where) return 16;
      if (args.where.isFeatured === true) return 3;
      if (args.where.isNew === true) return 4;
      const genre = (args.where.genres as { has?: string } | undefined)?.has;
      if (genre === 'Action') return 12;
      if (genre === 'RPG') return 6;
      return 0;
    });
    prismaMock.game.aggregate.mockResolvedValue({
      _avg: { rating: 4.64375 },
      _sum: { sizeGB: 1394 },
    });

    const stats = await service.getStats();

    expect(stats.totalGames).toBe(16);
    expect(stats.featuredCount).toBe(3);
    expect(stats.newReleasesCount).toBe(4);
    expect(stats.averageRating).toBe(4.64);
    expect(stats.totalSizeGB).toBe(1394);
    expect(stats.byGenre.Action).toBe(12);
    expect(stats.byGenre.RPG).toBe(6);
  });
});
