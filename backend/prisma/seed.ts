import 'dotenv/config';
import * as bcrypt from 'bcryptjs';
import { Prisma, PrismaClient } from '@prisma/client';
import { INITIAL_GAMES } from '../src/games/data/initial-games';

const prisma = new PrismaClient();
const BCRYPT_SALT_ROUNDS = 10;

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

  const demoPasswordHash = await bcrypt.hash('Gamehub123!', BCRYPT_SALT_ROUNDS);
  await prisma.user.upsert({
    where: { email: 'admin@gamehub.local' },
    update: {
      name: 'Admin GAMEHUB',
      role: 'ADMIN',
    },
    create: {
      name: 'Admin GAMEHUB',
      email: 'admin@gamehub.local',
      password: demoPasswordHash,
      role: 'ADMIN',
    },
  });

  const totalGames = await prisma.game.count();
  const totalUsers = await prisma.user.count();
  console.log(
    `Seeding selesai. Total game di tabel "Game": ${totalGames}, total user di tabel "users": ${totalUsers}`,
  );
}

main()
  .catch((error) => {
    console.error('Gagal melakukan seeding database GAMEHUB:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
