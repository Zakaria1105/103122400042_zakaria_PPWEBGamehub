import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { SafeUser } from '../interfaces/jwt-payload.interface';

/**
 * Decorator parameter untuk mengambil data pengguna terautentikasi dari request.user
 * setelah lolos JwtAuthGuard.
 */
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): SafeUser => {
    const request = ctx.switchToHttp().getRequest<{ user: SafeUser }>();
    return request.user;
  },
);
