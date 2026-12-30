import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from './auth.service';

function makePrismaError(code: string): Prisma.PrismaClientKnownRequestError {
  return new Prisma.PrismaClientKnownRequestError(`Prisma error ${code}`, {
    code,
    clientVersion: '6.19.3',
  });
}

describe('AuthService (JWT + bcrypt)', () => {
  let service: AuthService;
  let prismaMock: {
    user: {
      create: jest.Mock;
      findUnique: jest.Mock;
      findUniqueOrThrow: jest.Mock;
    };
  };
  let jwtServiceMock: {
    signAsync: jest.Mock;
  };
  let configServiceMock: {
    get: jest.Mock;
  };

  beforeEach(async () => {
    prismaMock = {
      user: {
        create: jest.fn(),
        findUnique: jest.fn(),
        findUniqueOrThrow: jest.fn(),
      },
    };
    jwtServiceMock = {
      signAsync: jest.fn().mockResolvedValue('signed.jwt.token'),
    };
    configServiceMock = {
      get: jest.fn((key: string) => (key === 'JWT_EXPIRES_IN' ? '1h' : undefined)),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: JwtService, useValue: jwtServiceMock },
        { provide: ConfigService, useValue: configServiceMock },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('mendaftarkan user baru dengan password ter-hash bcrypt (bukan plaintext) dan tidak membocorkan password', async () => {
    const now = new Date('2026-12-15T10:00:00.000Z');
    let savedPassword = '';

    prismaMock.user.create.mockImplementation(async ({ data }) => {
      savedPassword = data.password;
      return {
        id: 'usr_cuid_1',
        name: data.name,
        email: data.email,
        role: data.role,
        createdAt: now,
        updatedAt: now,
      };
    });

    const result = await service.register({
      name: '  Zakaria Gamer  ',
      email: '  ZAKARIA@Example.com  ',
      password: 'PasswordRahasia123!',
    });

    expect(savedPassword).not.toBe('PasswordRahasia123!');
    expect(savedPassword).toMatch(/^\$2[aby]\$10\$/);
    await expect(bcrypt.compare('PasswordRahasia123!', savedPassword)).resolves.toBe(true);

    expect(prismaMock.user.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          name: 'Zakaria Gamer',
          email: 'zakaria@example.com',
          role: 'USER',
        }),
      }),
    );

    expect(result.accessToken).toBe('signed.jwt.token');
    expect(result.tokenType).toBe('Bearer');
    expect(result.user.email).toBe('zakaria@example.com');
    expect('password' in result.user).toBe(false);
  });

  it('melempar ConflictException (409) saat email sudah terdaftar (P2002)', async () => {
    prismaMock.user.create.mockRejectedValue(makePrismaError('P2002'));

    await expect(
      service.register({
        name: 'Duplikat',
        email: 'admin@gamehub.local',
        password: 'PasswordRahasia123!',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('menerbitkan JWT accessToken saat login dengan kredensial valid', async () => {
    const hashedPassword = await bcrypt.hash('Gamehub123!', 10);
    const now = new Date('2026-12-15T10:00:00.000Z');

    prismaMock.user.findUnique.mockResolvedValue({
      id: 'usr_admin_1',
      name: 'Admin GAMEHUB',
      email: 'admin@gamehub.local',
      password: hashedPassword,
      role: 'ADMIN',
      createdAt: now,
      updatedAt: now,
    });

    const result = await service.login({
      email: 'ADMIN@gamehub.local',
      password: 'Gamehub123!',
    });

    expect(jwtServiceMock.signAsync).toHaveBeenCalledWith({
      sub: 'usr_admin_1',
      email: 'admin@gamehub.local',
      name: 'Admin GAMEHUB',
      role: 'ADMIN',
    });
    expect(result.accessToken).toBe('signed.jwt.token');
    expect(result.tokenType).toBe('Bearer');
    expect(result.user.email).toBe('admin@gamehub.local');
    expect('password' in result.user).toBe(false);
  });

  it('melempar UnauthorizedException (401) saat email tidak ditemukan', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);

    await expect(
      service.login({
        email: 'tidakada@gamehub.local',
        password: 'PasswordSalah123!',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('melempar UnauthorizedException (401) saat kata sandi salah', async () => {
    const hashedPassword = await bcrypt.hash('PasswordBenar123!', 10);
    const now = new Date('2026-12-15T10:00:00.000Z');

    prismaMock.user.findUnique.mockResolvedValue({
      id: 'usr_1',
      name: 'Gamer',
      email: 'gamer@gamehub.local',
      password: hashedPassword,
      role: 'USER',
      createdAt: now,
      updatedAt: now,
    });

    await expect(
      service.login({
        email: 'gamer@gamehub.local',
        password: 'PasswordSalah999!',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('mengembalikan profil aman tanpa password melalui getProfile', async () => {
    const now = new Date('2026-12-15T10:00:00.000Z');
    prismaMock.user.findUniqueOrThrow.mockResolvedValue({
      id: 'usr_1',
      name: 'Gamer',
      email: 'gamer@gamehub.local',
      role: 'USER',
      createdAt: now,
      updatedAt: now,
    });

    const profile = await service.getProfile('usr_1');

    expect(profile.id).toBe('usr_1');
    expect(profile.email).toBe('gamer@gamehub.local');
    expect('password' in profile).toBe(false);
  });

  it('melempar UnauthorizedException saat profil pengguna tidak ditemukan (P2025)', async () => {
    prismaMock.user.findUniqueOrThrow.mockRejectedValue(makePrismaError('P2025'));

    await expect(service.getProfile('usr_hilang')).rejects.toThrow(UnauthorizedException);
  });
});
