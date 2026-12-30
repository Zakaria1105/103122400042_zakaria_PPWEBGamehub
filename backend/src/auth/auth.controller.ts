import { Body, Controller, Get, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { AuthService } from './auth.service';
import { CurrentUser } from './decorators/current-user.decorator';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { SafeUser } from './interfaces/jwt-payload.interface';

/**
 * Controller autentikasi JWT untuk GAMEHUB.
 * - POST /auth/register (publik, rate-limited 5 req/menit)
 * - POST /auth/login (publik, rate-limited 5 req/menit untuk mencegah brute-force)
 * - GET /auth/me (privat, dilindungi JwtAuthGuard — mengembalikan profil user dari JWT)
 * - GET /auth/profile (alias privat dari GET /auth/me)
 */
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @Throttle({ default: { ttl: 60_000, limit: 5 } })
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { ttl: 60_000, limit: 5 } })
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getMe(@CurrentUser() user: SafeUser) {
    return this.authService.getProfile(user.id);
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@CurrentUser() user: SafeUser) {
    return this.authService.getProfile(user.id);
  }
}
