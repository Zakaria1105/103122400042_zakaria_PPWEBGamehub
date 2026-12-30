import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ALLOWED_GENRES } from '../entities/game.entity';

const SAFE_ASSET_PATH_REGEX = /^(?!\s*(?:javascript|data|vbscript):).+$/i;

/**
 * DTO untuk validasi request POST /games menggunakan class-validator.
 * Memenuhi syarat minimal 3 jenis validator berbeda (menggunakan 10+ aturan).
 */
export class CreateGameDto {
  @IsOptional()
  @IsString({ message: 'ID harus berupa teks (slug).' })
  @MinLength(2, { message: 'ID minimal 2 karakter.' })
  @MaxLength(80, { message: 'ID maksimal 80 karakter.' })
  id?: string;

  @IsString({ message: 'Judul game wajib berupa teks.' })
  @MinLength(2, { message: 'Judul game minimal 2 karakter.' })
  @MaxLength(120, { message: 'Judul game maksimal 120 karakter.' })
  title: string;

  @IsOptional()
  @IsString({ message: 'Tagline harus berupa teks.' })
  @MaxLength(160, { message: 'Tagline maksimal 160 karakter.' })
  tagline?: string;

  @IsString({ message: 'Deskripsi wajib berupa teks.' })
  @MinLength(15, { message: 'Deskripsi minimal 15 karakter.' })
  @MaxLength(1500, { message: 'Deskripsi maksimal 1500 karakter.' })
  description: string;

  @IsOptional()
  @IsString({ message: 'Deskripsi singkat harus berupa teks.' })
  @MaxLength(260, { message: 'Deskripsi singkat maksimal 260 karakter.' })
  shortDescription?: string;

  @IsArray({ message: 'Genre wajib berupa array string.' })
  @ArrayMinSize(1, { message: 'Pilih minimal 1 genre.' })
  @IsString({ each: true, message: 'Setiap item genre harus berupa teks.' })
  @IsIn([...ALLOWED_GENRES], {
    each: true,
    message: `Genre harus salah satu dari: ${ALLOWED_GENRES.join(', ')}.`,
  })
  genres: string[];

  @IsOptional()
  @IsString({ message: 'Label genre harus berupa teks.' })
  genreLabel?: string;

  @IsString({ message: 'Developer wajib berupa teks.' })
  @MinLength(2, { message: 'Nama developer minimal 2 karakter.' })
  @MaxLength(100, { message: 'Nama developer maksimal 100 karakter.' })
  developer: string;

  @IsOptional()
  @IsString({ message: 'Publisher harus berupa teks.' })
  @MaxLength(100, { message: 'Nama publisher maksimal 100 karakter.' })
  publisher?: string;

  @IsDateString({}, { message: 'Tanggal rilis wajib berformat ISO (YYYY-MM-DD).' })
  releaseISO: string;

  @IsOptional()
  @IsString({ message: 'Platform harus berupa teks.' })
  platform?: string;

  @Type(() => Number)
  @IsNumber({}, { message: 'Rating wajib berupa angka.' })
  @Min(1, { message: 'Rating minimal 1.0.' })
  @Max(5, { message: 'Rating maksimal 5.0.' })
  rating: number;

  @Type(() => Number)
  @IsNumber({}, { message: 'Ukuran instalasi (GB) wajib berupa angka.' })
  @Min(1, { message: 'Ukuran instalasi minimal 1 GB.' })
  @Max(500, { message: 'Ukuran instalasi maksimal 500 GB.' })
  sizeGB: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'Popularitas harus berupa angka.' })
  @Min(0, { message: 'Popularitas minimal 0.' })
  @Max(100, { message: 'Popularitas maksimal 100.' })
  popularity?: number;

  @IsOptional()
  @IsString({ message: 'Tag harus berupa teks.' })
  @IsIn(['POPULER', 'TRENDING', 'BARU', 'TERBARU', 'TERVERIFIKASI'], {
    message: 'Tag hanya boleh: POPULER, TRENDING, BARU, TERBARU, atau TERVERIFIKASI.',
  })
  tag?: string;

  @IsOptional()
  @IsBoolean({ message: 'isNew harus berupa boolean.' })
  isNew?: boolean;

  @IsOptional()
  @IsBoolean({ message: 'isFeatured harus berupa boolean.' })
  isFeatured?: boolean;

  @IsOptional()
  @IsString({ message: 'Path cover harus berupa teks.' })
  @Matches(SAFE_ASSET_PATH_REGEX, {
    message: 'Path cover tidak boleh menggunakan skema URL berbahaya.',
  })
  cover?: string;

  @IsOptional()
  @IsString({ message: 'Path banner harus berupa teks.' })
  @Matches(SAFE_ASSET_PATH_REGEX, {
    message: 'Path banner tidak boleh menggunakan skema URL berbahaya.',
  })
  banner?: string;

  @IsOptional()
  @IsString({ message: 'Path capsule harus berupa teks.' })
  @Matches(SAFE_ASSET_PATH_REGEX, {
    message: 'Path capsule tidak boleh menggunakan skema URL berbahaya.',
  })
  capsule?: string;

  @IsOptional()
  @IsArray({ message: 'Features harus berupa array string.' })
  @IsString({ each: true, message: 'Setiap fitur harus berupa teks.' })
  features?: string[];
}
