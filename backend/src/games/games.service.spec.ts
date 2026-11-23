import { ConflictException, NotFoundException } from '@nestjs/common';
import { GamesService } from './games.service';

describe('GamesService', () => {
  let service: GamesService;

  beforeEach(() => {
    service = new GamesService();
  });

  it('mengembalikan 16 game awal dari penyimpanan array in-memory', () => {
    const games = service.findAll();
    expect(games.length).toBe(16);
  });

  it('menemukan satu game berdasarkan ID', () => {
    const game = service.findOne('elden-ring');
    expect(game.title).toBe('Elden Ring');
  });

  it('melempar NotFoundException untuk ID yang tidak ada', () => {
    expect(() => service.findOne('tidak-ditemukan')).toThrow(NotFoundException);
  });

  it('menambahkan, mengubah, dan menghapus game secara penuh (CRUD)', () => {
    const created = service.create({
      title: 'Hades II',
      description: 'Action roguelike mitologi Yunani di dunia bawah tanah bersama Melinoe.',
      genres: ['Action', 'RPG'],
      developer: 'Supergiant Games',
      releaseISO: '2025-05-06',
      rating: 4.8,
      sizeGB: 14,
    });
    expect(created.id).toBe('hades-ii');
    expect(service.findAll().length).toBe(17);

    const updated = service.update(created.id, { rating: 4.9, sizeGB: 16 });
    expect(updated.rating).toBe(4.9);
    expect(updated.sizeGB).toBe(16);

    const removed = service.remove(created.id);
    expect(removed.deleted.id).toBe('hades-ii');
    expect(service.findAll().length).toBe(16);
  });

  it('melempar ConflictException saat menambahkan game duplikat', () => {
    expect(() =>
      service.create({
        title: 'Elden Ring',
        description: 'Percobaan judul duplikat untuk menguji ConflictException.',
        genres: ['Action', 'RPG'],
        developer: 'FromSoftware',
        releaseISO: '2022-02-24',
        rating: 4.8,
        sizeGB: 60,
      }),
    ).toThrow(ConflictException);
  });
});
