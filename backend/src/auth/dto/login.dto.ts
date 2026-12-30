import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

/**
 * DTO validasi kredensial login (POST /auth/login).
 */
export class LoginDto {
  @IsEmail({}, { message: 'Format alamat email tidak valid.' })
  @MaxLength(160, { message: 'Alamat email maksimal 160 karakter.' })
  email: string;

  @IsString({ message: 'Kata sandi wajib diisi.' })
  @MinLength(1, { message: 'Kata sandi wajib diisi.' })
  @MaxLength(72, { message: 'Kata sandi maksimal 72 karakter.' })
  password: string;
}
