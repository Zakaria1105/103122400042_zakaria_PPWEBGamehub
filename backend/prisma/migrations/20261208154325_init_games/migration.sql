-- CreateTable
CREATE TABLE "Game" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "tagline" TEXT NOT NULL,
    "genres" TEXT[],
    "genreLabel" TEXT NOT NULL,
    "cover" TEXT NOT NULL,
    "banner" TEXT NOT NULL,
    "capsule" TEXT NOT NULL,
    "screenshots" JSONB NOT NULL,
    "description" TEXT NOT NULL,
    "shortDescription" TEXT NOT NULL,
    "features" TEXT[],
    "developer" TEXT NOT NULL,
    "publisher" TEXT NOT NULL,
    "releaseDate" TEXT NOT NULL,
    "releaseISO" TEXT NOT NULL,
    "releaseYear" INTEGER NOT NULL,
    "platform" TEXT NOT NULL DEFAULT 'Windows PC',
    "rating" DOUBLE PRECISION NOT NULL,
    "ratingSource" TEXT NOT NULL,
    "popularity" INTEGER NOT NULL DEFAULT 82,
    "sizeGB" DOUBLE PRECISION NOT NULL,
    "sizeLabel" TEXT NOT NULL,
    "tag" TEXT,
    "isNew" BOOLEAN NOT NULL DEFAULT false,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "accent" TEXT NOT NULL DEFAULT '#7C3AED',
    "requirements" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Game_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Game_title_key" ON "Game"("title");

-- CreateIndex
CREATE INDEX "Game_popularity_title_idx" ON "Game"("popularity" DESC, "title" ASC);

-- CreateIndex
CREATE INDEX "Game_isFeatured_idx" ON "Game"("isFeatured");

-- CreateIndex
CREATE INDEX "Game_isNew_idx" ON "Game"("isNew");
