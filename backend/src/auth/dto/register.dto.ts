import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

/**
 * DTO validasi pendaftaran akun baru (POST /auth/register).
 * Password dibatasi maksimal 72 karakter agar sesuai batas input algoritma bcrypt.
 */
export class RegisterDto {
  @IsString({ message: 'Nama lengkap wajib berupa teks.' })
  @MinLength(2, { message: 'Nama lengkap minimal 2 karakter.' })
  @MaxLength(80, { message: 'Nama lengkap maksimal 80 karakter.' })
  name: string;

  @IsEmail({}, { message: 'Format alamat email tidak valid.' })
  @MaxLength(160, { message: 'Alamat email maksimal 160 karakter.' })
  email: string;

  @IsString({ message: 'Kata sandi wajib berupa teks.' })
  @MinLength(8, { message: 'Kata sandi minimal 8 karakter.' })
  @MaxLength(72, { message: 'Kata sandi maksimal 72 karakter.' })
  password: string;
}
