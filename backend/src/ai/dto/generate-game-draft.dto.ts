import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

/**
 * DTO validasi input endpoint POST /ai/game-draft (Trust Boundary 1).
 * Menerima teks bebas/catatan singkat tentang game PC untuk ditransformasi oleh AI.
 */
export class GenerateGameDraftDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Teks catatan game (rawText) wajib berupa string.' })
  @IsNotEmpty({ message: 'Teks catatan game (rawText) tidak boleh kosong.' })
  @MinLength(5, { message: 'Teks catatan game (rawText) minimal 5 karakter.' })
  @MaxLength(1000, { message: 'Teks catatan game (rawText) maksimal 1000 karakter.' })
  rawText: string;
}
