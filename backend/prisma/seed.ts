import 'dotenv/config';
import { Prisma, PrismaClient } from '@prisma/client';
import { INITIAL_GAMES } from '../src/games/data/initial-games';

const prisma = new PrismaClient();

async function main() {
  console.log(`Memulai seeding ${INITIAL_GAMES.length} game awal GAMEHUB ke PostgreSQL...`);

  for (const game of INITIAL_GAMES) {
    const sharedData = {
      title: game.title,
      tagline: game.tagline,
      genres: game.genres,
      genreLabel: game.genreLabel,
      cover: game.cover,
      banner: game.banner,
      capsule: game.capsule,
      screenshots: game.screenshots as unknown as Prisma.InputJsonValue,
      description: game.description,
      shortDescription: game.shortDescription,
      features: game.features,
      developer: game.developer,
      publisher: game.publisher,
      releaseDate: game.releaseDate,
      releaseISO: game.releaseISO,
      releaseYear: game.releaseYear,
      platform: game.platform,
      rating: game.rating,
      ratingSource: game.ratingSource,
      popularity: game.popularity,
      sizeGB: game.sizeGB,
      sizeLabel: game.sizeLabel,
      tag: game.tag,
      isNew: game.isNew,
      isFeatured: game.isFeatured,
      accent: game.accent,
      requirements: game.requirements as unknown as Prisma.InputJsonValue,
    };

    await prisma.game.upsert({
      where: { id: game.id },
      update: sharedData,
      create: {
        id: game.id,
        ...sharedData,
        createdAt: new Date(game.createdAt),
        updatedAt: new Date(game.updatedAt),
      },
    });
  }

  const total = await prisma.game.count();
  console.log(`Seeding selesai. Total game di tabel "Game": ${total}`);
}

main()
  .catch((error) => {
    console.error('Gagal melakukan seeding database GAMEHUB:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
