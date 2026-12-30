import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * Guard proteksi endpoint privat berbasis JWT Bearer Token.
 * Menolak setiap request tanpa token, token rusak, atau token kedaluwarsa dengan HTTP 401.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  handleRequest<TUser = unknown>(
    err: unknown,
    user: TUser | false,
    info?: { name?: string; message?: string },
  ): TUser {
    if (err instanceof UnauthorizedException) {
      throw err;
    }

    if (err || !user) {
      if (info?.name === 'TokenExpiredError') {
        throw new UnauthorizedException('Token JWT telah kedaluwarsa. Silakan login kembali.');
      }
      throw new UnauthorizedException(
        'Akses ditolak: token Authorization Bearer tidak ditemukan atau tidak valid.',
      );
    }

    return user;
  }
}
