import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import {
  AuthResponse,
  JwtPayload,
  RegisterResponse,
  SafeUser,
} from './interfaces/jwt-payload.interface';

const BCRYPT_SALT_ROUNDS = 10;

const USER_SAFE_SELECT = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.UserSelect;

type SelectedSafeUser = Prisma.UserGetPayload<{ select: typeof USER_SAFE_SELECT }>;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  private isPrismaError(error: unknown, code: string): boolean {
    return error instanceof Prisma.PrismaClientKnownRequestError && error.code === code;
  }

  private toSafeUser(record: SelectedSafeUser): SafeUser {
    return {
      id: record.id,
      name: record.name,
      email: record.email,
      role: record.role,
      createdAt: record.createdAt.toISOString(),
      updatedAt: record.updatedAt.toISOString(),
    };
  }

  private async issueToken(user: SafeUser): Promise<AuthResponse> {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
    const expiresIn = this.configService.get<string>('JWT_EXPIRES_IN') || '1d';
    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken,
      tokenType: 'Bearer',
      expiresIn,
      user,
    };
  }

  async register(registerDto: RegisterDto): Promise<RegisterResponse> {
    const normalizedEmail = registerDto.email.trim().toLowerCase();
    const trimmedName = registerDto.name.trim();

    const hashedPassword = await bcrypt.hash(registerDto.password, BCRYPT_SALT_ROUNDS);

    try {
      const created = await this.prisma.user.create({
        data: {
          name: trimmedName,
          email: normalizedEmail,
          password: hashedPassword,
          role: 'USER',
        },
        select: USER_SAFE_SELECT,
      });

      const safeUser = this.toSafeUser(created);
      const auth = await this.issueToken(safeUser);

      return {
        message: 'Registrasi akun GAMEHUB berhasil.',
        ...auth,
      };
    } catch (error) {
      if (this.isPrismaError(error, 'P2002')) {
        throw new ConflictException(
          'Email sudah terdaftar. Gunakan alamat email lain atau silakan login.',
        );
      }
      throw error;
    }
  }

  async login(loginDto: LoginDto): Promise<AuthResponse> {
    const normalizedEmail = loginDto.email.trim().toLowerCase();

    const user = await this.prisma.user.findUnique({
      where: { email: normalizedEmail },
      select: {
        ...USER_SAFE_SELECT,
        password: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Email atau kata sandi tidak valid.');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Email atau kata sandi tidak valid.');
    }

    const safeUser = this.toSafeUser({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });

    return this.issueToken(safeUser);
  }

  async getProfile(userId: string): Promise<SafeUser> {
    try {
      const user = await this.prisma.user.findUniqueOrThrow({
        where: { id: userId },
        select: USER_SAFE_SELECT,
      });
      return this.toSafeUser(user);
    } catch (error) {
      if (this.isPrismaError(error, 'P2025')) {
        throw new UnauthorizedException('Akun pengguna tidak ditemukan.');
      }
      throw error;
    }
  }
}
