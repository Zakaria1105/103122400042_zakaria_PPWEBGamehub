import { Game } from '../entities/game.entity';

/**
 * Data awal 16 game PC dari proyek GAMEHUB yang digunakan sebagai
 * sumber seeding PostgreSQL melalui `backend/prisma/seed.ts` (Tugas Bab 10).
 */
export const INITIAL_GAMES: Game[] = [
  {
    "id": "cyberpunk-2077",
    "title": "Cyberpunk 2077",
    "tagline": "Night City menunggu, mercenary.",
    "genres": [
      "Action",
      "RPG",
      "Open World"
    ],
    "genreLabel": "Action RPG",
    "cover": "images/games/cyberpunk-2077/cover.webp",
    "banner": "images/games/cyberpunk-2077/header.webp",
    "capsule": "images/games/cyberpunk-2077/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/cyberpunk-2077/ss-1.webp",
        "thumb": "images/games/cyberpunk-2077/ss-1.webp",
        "alt": "Tangkapan layar gameplay Cyberpunk 2077 1 (artwork lokal GAMEHUB)",
        "caption": "Cyberpunk 2077 — gameplay 1"
      },
      {
        "src": "images/games/cyberpunk-2077/ss-2.webp",
        "thumb": "images/games/cyberpunk-2077/ss-2.webp",
        "alt": "Tangkapan layar gameplay Cyberpunk 2077 2 (artwork lokal GAMEHUB)",
        "caption": "Cyberpunk 2077 — gameplay 2"
      },
      {
        "src": "images/games/cyberpunk-2077/ss-3.webp",
        "thumb": "images/games/cyberpunk-2077/ss-3.webp",
        "alt": "Tangkapan layar gameplay Cyberpunk 2077 3 (artwork lokal GAMEHUB)",
        "caption": "Cyberpunk 2077 — gameplay 3"
      },
      {
        "src": "images/games/cyberpunk-2077/ss-4.webp",
        "thumb": "images/games/cyberpunk-2077/ss-4.webp",
        "alt": "Tangkapan layar gameplay Cyberpunk 2077 4 (artwork lokal GAMEHUB)",
        "caption": "Cyberpunk 2077 — gameplay 4"
      }
    ],
    "description": "Action RPG dunia terbuka di Night City, megalopolis yang haus kekuasaan, keglamoran, dan modifikasi tubuh. Berperan sebagai V, mercenary pemburu implant Relic yang menjadi kunci keabadian sekaligus bom waktu di kepalanya sendiri.",
    "shortDescription": "Jelajahi Night City yang menyala neon sebagai mercenary dengan implant Relic di kepalamu.",
    "features": [
      "Dunia terbuka Night City beserta distrik dan jalan pintasnya",
      "Sistem build berbasis atribut, perk, dan cyberware",
      "Pilihan dialog bercabang dengan beberapa akhir cerita",
      "Pertempuran hibrida jarak dekat, senjata api, dan hacking"
    ],
    "developer": "CD PROJEKT RED",
    "publisher": "CD PROJEKT RED",
    "releaseDate": "9 Des 2020",
    "releaseISO": "2020-12-09",
    "releaseYear": 2020,
    "platform": "Windows PC",
    "rating": 4.6,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 98,
    "sizeGB": 70,
    "sizeLabel": "± 70 GB (SSD)",
    "tag": "POPULER",
    "isNew": false,
    "accent": "#f9e05a",
    "requirements": {
      "verified": true,
      "source": "Steam appdetails (tercatat pada sumber proyek, Okt 2026)",
      "minimum": {
        "os": "64-bit Windows 10",
        "processor": "Core i7-6700 / Ryzen 5 1600",
        "ram": "12 GB",
        "gpu": "GeForce GTX 1060 6GB / Radeon RX 580 8GB / Arc A380",
        "directx": "Version 12",
        "storage": "70 GB (SSD)"
      },
      "recommended": {
        "os": "64-bit Windows 10",
        "processor": "Core i7-12700 / Ryzen 7 7800X3D",
        "ram": "16 GB",
        "gpu": "GeForce RTX 2060 SUPER / Radeon RX 5700 XT / Arc A770",
        "directx": "Version 12",
        "storage": "70 GB (SSD)"
      }
    },
    "isFeatured": true,
    "createdAt": "2026-10-01T10:00:00.000Z",
    "updatedAt": "2026-10-01T10:00:00.000Z"
  },
  {
    "id": "red-dead-redemption-2",
    "title": "Red Dead Redemption 2",
    "tagline": "Amerika, 1899. Waktu terus mengejar geng.",
    "genres": [
      "Action",
      "Adventure",
      "Open World"
    ],
    "genreLabel": "Action Adventure",
    "cover": "images/games/red-dead-redemption-2/cover.webp",
    "banner": "images/games/red-dead-redemption-2/header.webp",
    "capsule": "images/games/red-dead-redemption-2/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/red-dead-redemption-2/ss-1.webp",
        "thumb": "images/games/red-dead-redemption-2/ss-1.webp",
        "alt": "Tangkapan layar gameplay Red Dead Redemption 2 1 (artwork lokal GAMEHUB)",
        "caption": "Red Dead Redemption 2 — gameplay 1"
      },
      {
        "src": "images/games/red-dead-redemption-2/ss-2.webp",
        "thumb": "images/games/red-dead-redemption-2/ss-2.webp",
        "alt": "Tangkapan layar gameplay Red Dead Redemption 2 2 (artwork lokal GAMEHUB)",
        "caption": "Red Dead Redemption 2 — gameplay 2"
      },
      {
        "src": "images/games/red-dead-redemption-2/ss-3.webp",
        "thumb": "images/games/red-dead-redemption-2/ss-3.webp",
        "alt": "Tangkapan layar gameplay Red Dead Redemption 2 3 (artwork lokal GAMEHUB)",
        "caption": "Red Dead Redemption 2 — gameplay 3"
      },
      {
        "src": "images/games/red-dead-redemption-2/ss-4.webp",
        "thumb": "images/games/red-dead-redemption-2/ss-4.webp",
        "alt": "Tangkapan layar gameplay Red Dead Redemption 2 4 (artwork lokal GAMEHUB)",
        "caption": "Red Dead Redemption 2 — gameplay 4"
      }
    ],
    "description": "Epik western sinematik di tahun 1899. Ikuti Arthur Morgan dan geng Van der Linde bertahan di Amerika yang terus berubah, sambil berburu, berkemah, dan memilih sisi dalam setiap konflik.",
    "shortDescription": "Western dunia terbuka sinematik bersama geng Van der Linde di Amerika tahun 1899.",
    "features": [
      "Dunia terbuka Amerika dengan ekosistem dan cuaca dinamis",
      "Sistem kehormatan dan interaksi NPC yang mendalam",
      "Perburuan, memancing, kuda, dan kegiatan perkemahan",
      "Mode cerita panjang dengan misi sekunder bercerita"
    ],
    "developer": "Rockstar Games",
    "publisher": "Rockstar Games",
    "releaseDate": "5 Des 2019",
    "releaseISO": "2019-12-05",
    "releaseYear": 2019,
    "platform": "Windows PC",
    "rating": 4.8,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 96,
    "sizeGB": 150,
    "sizeLabel": "± 150 GB",
    "tag": "TRENDING",
    "isNew": false,
    "accent": "#e06a3b",
    "requirements": {
      "verified": true,
      "source": "Steam appdetails (tercatat pada sumber proyek, Okt 2026)",
      "minimum": {
        "os": "Windows 10 64-bit",
        "processor": "Core i5-2500K / FX-6300",
        "ram": "8 GB",
        "gpu": "GeForce GTX 770 2GB / Radeon R9 280 3GB",
        "directx": "Version 12",
        "storage": "150 GB"
      },
      "recommended": {
        "os": "Windows 10 64-bit",
        "processor": "Core i7-4770K / Ryzen 5 1500X",
        "ram": "12 GB",
        "gpu": "GeForce GTX 1060 6GB / Radeon RX 480 4GB",
        "directx": "Version 12",
        "storage": "150 GB"
      }
    },
    "isFeatured": true,
    "createdAt": "2026-10-02T10:00:00.000Z",
    "updatedAt": "2026-10-02T10:00:00.000Z"
  },
  {
    "id": "elden-ring",
    "title": "Elden Ring",
    "tagline": "Bangkitlah, Tarnished.",
    "genres": [
      "Action",
      "RPG",
      "Open World"
    ],
    "genreLabel": "Action RPG",
    "cover": "images/games/elden-ring/cover.webp",
    "banner": "images/games/elden-ring/header.webp",
    "capsule": "images/games/elden-ring/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/elden-ring/ss-1.webp",
        "thumb": "images/games/elden-ring/ss-1.webp",
        "alt": "Tangkapan layar gameplay Elden Ring 1 (artwork lokal GAMEHUB)",
        "caption": "Elden Ring — gameplay 1"
      },
      {
        "src": "images/games/elden-ring/ss-2.webp",
        "thumb": "images/games/elden-ring/ss-2.webp",
        "alt": "Tangkapan layar gameplay Elden Ring 2 (artwork lokal GAMEHUB)",
        "caption": "Elden Ring — gameplay 2"
      },
      {
        "src": "images/games/elden-ring/ss-3.webp",
        "thumb": "images/games/elden-ring/ss-3.webp",
        "alt": "Tangkapan layar gameplay Elden Ring 3 (artwork lokal GAMEHUB)",
        "caption": "Elden Ring — gameplay 3"
      },
      {
        "src": "images/games/elden-ring/ss-4.webp",
        "thumb": "images/games/elden-ring/ss-4.webp",
        "alt": "Tangkapan layar gameplay Elden Ring 4 (artwork lokal GAMEHUB)",
        "caption": "Elden Ring — gameplay 4"
      }
    ],
    "description": "Action RPG fantasi di Lands Between. Kuasai tempur berat, temukan dungeon tersembunyi, dan bentuk Tarnished-mu lewat sistem build yang fleksibel dalam dunia ciptaan FromSoftware dan George R. R. Martin.",
    "shortDescription": "Dunia fantasi terbuka penuh boss menantang, dungeon rahasia, dan kebebasan build.",
    "features": [
      "Dunia terbuka Lands Between dengan eksplorasi bebas",
      "Pertempuran souls-like dengan stance dan parry",
      "Sistem build senjata, sihir, dan spirit summon",
      "Boss opsional dan legacy dungeon yang luas"
    ],
    "developer": "FromSoftware",
    "publisher": "FromSoftware / Bandai Namco",
    "releaseDate": "24 Feb 2022",
    "releaseISO": "2022-02-24",
    "releaseYear": 2022,
    "platform": "Windows PC",
    "rating": 4.8,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 99,
    "sizeGB": 60,
    "sizeLabel": "± 60 GB",
    "tag": "POPULER",
    "isNew": false,
    "accent": "#c9a227",
    "requirements": {
      "verified": true,
      "source": "Steam appdetails (tercatat pada sumber proyek, Okt 2026)",
      "minimum": {
        "os": "Windows 10",
        "processor": "Core i5-8400 / Ryzen 3 3300X",
        "ram": "12 GB",
        "gpu": "GeForce GTX 1060 3GB / Radeon RX 580 4GB",
        "directx": "Version 12",
        "storage": "60 GB"
      },
      "recommended": {
        "os": "Windows 10 / 11",
        "processor": "Core i7-8700K / Ryzen 5 3600X",
        "ram": "16 GB",
        "gpu": "GeForce GTX 1070 8GB / Radeon RX Vega 56 8GB",
        "directx": "Version 12",
        "storage": "60 GB"
      }
    },
    "isFeatured": true,
    "createdAt": "2026-10-03T10:00:00.000Z",
    "updatedAt": "2026-10-03T10:00:00.000Z"
  },
  {
    "id": "grand-theft-auto-v",
    "title": "Grand Theft Auto V",
    "tagline": "Tiga penjahat, satu kota.",
    "genres": [
      "Action",
      "Adventure",
      "Open World"
    ],
    "genreLabel": "Action Adventure",
    "cover": "images/games/grand-theft-auto-v/cover.webp",
    "banner": "images/games/grand-theft-auto-v/header.webp",
    "capsule": "images/games/grand-theft-auto-v/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/grand-theft-auto-v/ss-1.webp",
        "thumb": "images/games/grand-theft-auto-v/ss-1.webp",
        "alt": "Tangkapan layar gameplay Grand Theft Auto V 1 (artwork lokal GAMEHUB)",
        "caption": "Grand Theft Auto V — gameplay 1"
      },
      {
        "src": "images/games/grand-theft-auto-v/ss-2.webp",
        "thumb": "images/games/grand-theft-auto-v/ss-2.webp",
        "alt": "Tangkapan layar gameplay Grand Theft Auto V 2 (artwork lokal GAMEHUB)",
        "caption": "Grand Theft Auto V — gameplay 2"
      },
      {
        "src": "images/games/grand-theft-auto-v/ss-3.webp",
        "thumb": "images/games/grand-theft-auto-v/ss-3.webp",
        "alt": "Tangkapan layar gameplay Grand Theft Auto V 3 (artwork lokal GAMEHUB)",
        "caption": "Grand Theft Auto V — gameplay 3"
      },
      {
        "src": "images/games/grand-theft-auto-v/ss-4.webp",
        "thumb": "images/games/grand-theft-auto-v/ss-4.webp",
        "alt": "Tangkapan layar gameplay Grand Theft Auto V 4 (artwork lokal GAMEHUB)",
        "caption": "Grand Theft Auto V — gameplay 4"
      }
    ],
    "description": "Tiga penjahat, satu kota besar. Berganti karakter antara Michael, Franklin, dan Trevor, rencanakan heist, dan jelajahi Los Santos serta Blaine County di dunia terbuka yang padat.",
    "shortDescription": "Berganti tiga karakter, rencanakan heist, dan jelajahi Los Santos yang luas.",
    "features": [
      "Tiga protagonis yang bisa diganti saat misi",
      "Perencanaan heist dengan pendekatan berbeda",
      "Dunia terbuka Los Santos dan Blaine County",
      "Aktivitas sampingan: balap, properti, dan olahraga"
    ],
    "developer": "Rockstar North",
    "publisher": "Rockstar Games",
    "releaseDate": "13 Apr 2015",
    "releaseISO": "2015-04-13",
    "releaseYear": 2015,
    "platform": "Windows PC",
    "rating": 4.7,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 97,
    "sizeGB": 125,
    "sizeLabel": "± 125 GB",
    "tag": "TERBARU",
    "isNew": false,
    "accent": "#59c26f",
    "requirements": {
      "verified": true,
      "source": "Steam appdetails (tercatat pada sumber proyek, Okt 2026)",
      "minimum": {
        "os": "Windows 10 64-bit",
        "processor": "Core 2 Quad Q6600 / Phenom 9850",
        "ram": "4 GB",
        "gpu": "GeForce 9800 GT 1GB / Radeon HD 4870 1GB",
        "directx": "Version 10",
        "storage": "125 GB"
      },
      "recommended": {
        "os": "Windows 10 64-bit",
        "processor": "Core i5-3470 / FX-8350",
        "ram": "8 GB",
        "gpu": "GeForce GTX 660 2GB / Radeon HD 7870 2GB",
        "directx": "Version 11",
        "storage": "125 GB"
      }
    },
    "isFeatured": false,
    "createdAt": "2026-10-04T10:00:00.000Z",
    "updatedAt": "2026-10-04T10:00:00.000Z"
  },
  {
    "id": "hogwarts-legacy",
    "title": "Hogwarts Legacy",
    "tagline": "Kisah penyihirmu dimulai di Hogwarts.",
    "genres": [
      "RPG",
      "Adventure",
      "Open World"
    ],
    "genreLabel": "RPG Adventure",
    "cover": "images/games/hogwarts-legacy/cover.webp",
    "banner": "images/games/hogwarts-legacy/header.webp",
    "capsule": "images/games/hogwarts-legacy/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/hogwarts-legacy/ss-1.webp",
        "thumb": "images/games/hogwarts-legacy/ss-1.webp",
        "alt": "Tangkapan layar gameplay Hogwarts Legacy 1 (artwork lokal GAMEHUB)",
        "caption": "Hogwarts Legacy — gameplay 1"
      },
      {
        "src": "images/games/hogwarts-legacy/ss-2.webp",
        "thumb": "images/games/hogwarts-legacy/ss-2.webp",
        "alt": "Tangkapan layar gameplay Hogwarts Legacy 2 (artwork lokal GAMEHUB)",
        "caption": "Hogwarts Legacy — gameplay 2"
      },
      {
        "src": "images/games/hogwarts-legacy/ss-3.webp",
        "thumb": "images/games/hogwarts-legacy/ss-3.webp",
        "alt": "Tangkapan layar gameplay Hogwarts Legacy 3 (artwork lokal GAMEHUB)",
        "caption": "Hogwarts Legacy — gameplay 3"
      },
      {
        "src": "images/games/hogwarts-legacy/ss-4.webp",
        "thumb": "images/games/hogwarts-legacy/ss-4.webp",
        "alt": "Tangkapan layar gameplay Hogwarts Legacy 4 (artwork lokal GAMEHUB)",
        "caption": "Hogwarts Legacy — gameplay 4"
      }
    ],
    "description": "Hidupi kisah penyihirmu sendiri di Hogwarts era 1800-an. Masuk kelas, pelajari mantera, seduh ramuan, jelajahi dunia sihir terbuka, dan ungkap rahasia kuno yang mengancam sekolah.",
    "shortDescription": "Jalani kehidupan penyihir di Hogwarts abad ke-19 dan ungkap rahasia kuno.",
    "features": [
      "Dunia sihir terbuka di sekitar Hogwarts dan Hogsmeade",
      "Kelas, ramuan, dan pohon mantera yang bisa dikembangkan",
      "Pertempuran sihir dengan kombinasi spell",
      "Kustomisasi karakter dan asrama"
    ],
    "developer": "Avalanche Software",
    "publisher": "Warner Bros. Games",
    "releaseDate": "10 Feb 2023",
    "releaseISO": "2023-02-10",
    "releaseYear": 2023,
    "platform": "Windows PC",
    "rating": 4.5,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 89,
    "sizeGB": 85,
    "sizeLabel": "± 85 GB",
    "tag": "TERVERIFIKASI",
    "isNew": false,
    "accent": "#b08a4a",
    "requirements": {
      "verified": true,
      "source": "Steam appdetails (tercatat pada sumber proyek, Okt 2026)",
      "minimum": {
        "os": "64-bit Windows 10",
        "processor": "Core i5-6600 / Ryzen 5 1400",
        "ram": "16 GB",
        "gpu": "GeForce GTX 960 4GB / Radeon RX 470 4GB",
        "directx": "Version 12",
        "storage": "85 GB"
      },
      "recommended": {
        "os": "64-bit Windows 10",
        "processor": "Core i7-8700 / Ryzen 5 3600",
        "ram": "16 GB",
        "gpu": "GeForce GTX 1080 Ti / Radeon RX 5700 XT",
        "directx": "Version 12",
        "storage": "85 GB (SSD)"
      }
    },
    "isFeatured": false,
    "createdAt": "2026-10-05T10:00:00.000Z",
    "updatedAt": "2026-10-05T10:00:00.000Z"
  },
  {
    "id": "forza-horizon-5",
    "title": "Forza Horizon 5",
    "tagline": "Festival tanpa akhir di Meksiko.",
    "genres": [
      "Racing",
      "Open World"
    ],
    "genreLabel": "Racing",
    "cover": "images/games/forza-horizon-5/cover.webp",
    "banner": "images/games/forza-horizon-5/header.webp",
    "capsule": "images/games/forza-horizon-5/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/forza-horizon-5/ss-1.webp",
        "thumb": "images/games/forza-horizon-5/ss-1.webp",
        "alt": "Tangkapan layar gameplay Forza Horizon 5 1 (artwork lokal GAMEHUB)",
        "caption": "Forza Horizon 5 — gameplay 1"
      },
      {
        "src": "images/games/forza-horizon-5/ss-2.webp",
        "thumb": "images/games/forza-horizon-5/ss-2.webp",
        "alt": "Tangkapan layar gameplay Forza Horizon 5 2 (artwork lokal GAMEHUB)",
        "caption": "Forza Horizon 5 — gameplay 2"
      },
      {
        "src": "images/games/forza-horizon-5/ss-3.webp",
        "thumb": "images/games/forza-horizon-5/ss-3.webp",
        "alt": "Tangkapan layar gameplay Forza Horizon 5 3 (artwork lokal GAMEHUB)",
        "caption": "Forza Horizon 5 — gameplay 3"
      },
      {
        "src": "images/games/forza-horizon-5/ss-4.webp",
        "thumb": "images/games/forza-horizon-5/ss-4.webp",
        "alt": "Tangkapan layar gameplay Forza Horizon 5 4 (artwork lokal GAMEHUB)",
        "caption": "Forza Horizon 5 — gameplay 4"
      }
    ],
    "description": "Jelajahi dunia terbuka Meksiko yang menakjubkan. Balap ratusan mobil lewat gurun, hutan, dan kota dalam festival yang terus berganti event, tantangan, dan musim.",
    "shortDescription": "Balap dunia terbuka di Meksiko dengan ratusan mobil dan event festival.",
    "features": [
      "Peta Meksiko terbuka dengan bioma berbeda",
      "Ratusan mobil dengan tuning dan kustomisasi",
      "Event festival, drift, dan balap lintas alam",
      "Mode foto dan cuaca dinamis"
    ],
    "developer": "Playground Games",
    "publisher": "Xbox Game Studios",
    "releaseDate": "8 Nov 2021",
    "releaseISO": "2021-11-08",
    "releaseYear": 2021,
    "platform": "Windows PC",
    "rating": 4.7,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 88,
    "sizeGB": 110,
    "sizeLabel": "± 110 GB",
    "tag": "TRENDING",
    "isNew": false,
    "accent": "#3fbfef",
    "requirements": {
      "verified": true,
      "source": "Steam appdetails (tercatat pada sumber proyek, Okt 2026)",
      "minimum": {
        "os": "Windows 10 (18362+)",
        "processor": "Core i5-4460 / Ryzen 3 1200",
        "ram": "8 GB",
        "gpu": "GeForce GTX 970 / Radeon RX 470",
        "directx": "Version 12",
        "storage": "110 GB"
      },
      "recommended": {
        "os": "Windows 10 / 11",
        "processor": "Core i5-8400 / Ryzen 5 1500X",
        "ram": "16 GB",
        "gpu": "GeForce GTX 1070 / Radeon RX 590",
        "directx": "Version 12",
        "storage": "110 GB (SSD)"
      }
    },
    "isFeatured": false,
    "createdAt": "2026-10-06T10:00:00.000Z",
    "updatedAt": "2026-10-06T10:00:00.000Z"
  },
  {
    "id": "the-witcher-3",
    "title": "The Witcher 3: Wild Hunt",
    "tagline": "Jejak Ciri di dunia yang dilanda perang.",
    "genres": [
      "RPG",
      "Adventure",
      "Open World"
    ],
    "genreLabel": "RPG Adventure",
    "cover": "images/games/the-witcher-3/cover.webp",
    "banner": "images/games/the-witcher-3/header.webp",
    "capsule": "images/games/the-witcher-3/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/the-witcher-3/ss-1.webp",
        "thumb": "images/games/the-witcher-3/ss-1.webp",
        "alt": "Tangkapan layar gameplay The Witcher 3: Wild Hunt 1 (artwork lokal GAMEHUB)",
        "caption": "The Witcher 3: Wild Hunt — gameplay 1"
      },
      {
        "src": "images/games/the-witcher-3/ss-2.webp",
        "thumb": "images/games/the-witcher-3/ss-2.webp",
        "alt": "Tangkapan layar gameplay The Witcher 3: Wild Hunt 2 (artwork lokal GAMEHUB)",
        "caption": "The Witcher 3: Wild Hunt — gameplay 2"
      },
      {
        "src": "images/games/the-witcher-3/ss-3.webp",
        "thumb": "images/games/the-witcher-3/ss-3.webp",
        "alt": "Tangkapan layar gameplay The Witcher 3: Wild Hunt 3 (artwork lokal GAMEHUB)",
        "caption": "The Witcher 3: Wild Hunt — gameplay 3"
      },
      {
        "src": "images/games/the-witcher-3/ss-4.webp",
        "thumb": "images/games/the-witcher-3/ss-4.webp",
        "alt": "Tangkapan layar gameplay The Witcher 3: Wild Hunt 4 (artwork lokal GAMEHUB)",
        "caption": "The Witcher 3: Wild Hunt — gameplay 4"
      }
    ],
    "description": "Berperan sebagai pemburu monster Geralt of Rivia di dunia terbuka yang dilanda perang. Ikuti kontrak, buat keputusan penuh risiko, dan cari Ciri di tengah konflik politik dan sihir.",
    "shortDescription": "Pemburu monster Geralt mencari Ciri di dunia terbuka penuh pilihan bermakna.",
    "features": [
      "Dunia terbuka dengan kota, desa, dan hutan yang hidup",
      "Sistem kontrak monster dan witcher senses",
      "Pilihan moral yang memengaruhi akhir cerita",
      "Dua ekspansi besar yang sudah terintegrasi"
    ],
    "developer": "CD PROJEKT RED",
    "publisher": "CD PROJEKT RED",
    "releaseDate": "18 Mei 2015",
    "releaseISO": "2015-05-18",
    "releaseYear": 2015,
    "platform": "Windows PC",
    "rating": 4.9,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 95,
    "sizeGB": 50,
    "sizeLabel": "± 50 GB (SSD)",
    "tag": "POPULER",
    "isNew": false,
    "accent": "#c04b4b",
    "requirements": {
      "verified": true,
      "source": "Steam appdetails (tercatat pada sumber proyek, Okt 2026)",
      "minimum": {
        "os": "64-bit Windows 11 (edisi Next-Gen)",
        "processor": "Core i5-8400 / Ryzen 5 2600",
        "ram": "12 GB",
        "gpu": "GeForce GTX 1660 / Radeon RX 5500 XT 8GB",
        "directx": "Version 12",
        "storage": "60 GB (SSD)"
      },
      "recommended": {
        "os": "64-bit Windows 11 (edisi Next-Gen)",
        "processor": "Core i7-8700K / Ryzen 5 3600X",
        "ram": "16 GB",
        "gpu": "GeForce RTX 2060 SUPER / Radeon RX 6600 XT",
        "directx": "Version 12",
        "storage": "60 GB (SSD)"
      }
    },
    "isFeatured": false,
    "createdAt": "2026-10-07T10:00:00.000Z",
    "updatedAt": "2026-10-07T10:00:00.000Z"
  },
  {
    "id": "god-of-war",
    "title": "God of War",
    "tagline": "Ayah, anak, dan mitologi Nordik.",
    "genres": [
      "Action",
      "Adventure"
    ],
    "genreLabel": "Action Adventure",
    "cover": "images/games/god-of-war/cover.webp",
    "banner": "images/games/god-of-war/header.webp",
    "capsule": "images/games/god-of-war/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/god-of-war/ss-1.webp",
        "thumb": "images/games/god-of-war/ss-1.webp",
        "alt": "Tangkapan layar gameplay God of War 1 (artwork lokal GAMEHUB)",
        "caption": "God of War — gameplay 1"
      },
      {
        "src": "images/games/god-of-war/ss-2.webp",
        "thumb": "images/games/god-of-war/ss-2.webp",
        "alt": "Tangkapan layar gameplay God of War 2 (artwork lokal GAMEHUB)",
        "caption": "God of War — gameplay 2"
      },
      {
        "src": "images/games/god-of-war/ss-3.webp",
        "thumb": "images/games/god-of-war/ss-3.webp",
        "alt": "Tangkapan layar gameplay God of War 3 (artwork lokal GAMEHUB)",
        "caption": "God of War — gameplay 3"
      },
      {
        "src": "images/games/god-of-war/ss-4.webp",
        "thumb": "images/games/god-of-war/ss-4.webp",
        "alt": "Tangkapan layar gameplay God of War 4 (artwork lokal GAMEHUB)",
        "caption": "God of War — gameplay 4"
      }
    ],
    "description": "Kratos dan putranya Atreus menempuh mitologi Nordik — kisah tentang menjadi ayah, dibalut tempur berbobot, teka-teki, dan skala pertempuran yang megah.",
    "shortDescription": "Perjalanan Kratos dan Atreus menembus mitologi Nordik dengan tempur berbobot.",
    "features": [
      "Kamera dekat dan tempur kapak Leviathan yang berat",
      "Perjalanan bersama Atreus dengan dialog kontekstual",
      "Dunia semi-terbuka dengan danau dan realm",
      "Teka-teki lingkungan dan perlengkapan RPG"
    ],
    "developer": "Santa Monica Studio",
    "publisher": "PlayStation Publishing LLC",
    "releaseDate": "14 Jan 2022",
    "releaseISO": "2022-01-14",
    "releaseYear": 2022,
    "platform": "Windows PC",
    "rating": 4.8,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 93,
    "sizeGB": 70,
    "sizeLabel": "± 70 GB",
    "tag": "TERVERIFIKASI",
    "isNew": false,
    "accent": "#a45b3a",
    "requirements": {
      "verified": true,
      "source": "Steam appdetails (tercatat pada sumber proyek, Okt 2026)",
      "minimum": {
        "os": "Windows 10",
        "processor": "Core i5-2500K / Ryzen 3 1200",
        "ram": "8 GB",
        "gpu": "GeForce GTX 960 4GB / Radeon R9 290X 4GB",
        "directx": "Version 11",
        "storage": "70 GB"
      },
      "recommended": {
        "os": "Windows 10",
        "processor": "Core i5-6600K / Ryzen 5 2400G",
        "ram": "8 GB",
        "gpu": "GeForce GTX 1060 6GB / Radeon RX 570 4GB",
        "directx": "Version 11",
        "storage": "70 GB (SSD)"
      }
    },
    "isFeatured": false,
    "createdAt": "2026-10-08T10:00:00.000Z",
    "updatedAt": "2026-10-08T10:00:00.000Z"
  },
  {
    "id": "resident-evil-4",
    "title": "Resident Evil 4",
    "tagline": "Selamatkan putri Presiden. Bertahanlah.",
    "genres": [
      "Horror",
      "Action",
      "Adventure"
    ],
    "genreLabel": "Horror Action",
    "cover": "images/games/resident-evil-4/cover.webp",
    "banner": "images/games/resident-evil-4/header.webp",
    "capsule": "images/games/resident-evil-4/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/resident-evil-4/ss-1.webp",
        "thumb": "images/games/resident-evil-4/ss-1.webp",
        "alt": "Tangkapan layar gameplay Resident Evil 4 1 (artwork lokal GAMEHUB)",
        "caption": "Resident Evil 4 — gameplay 1"
      },
      {
        "src": "images/games/resident-evil-4/ss-2.webp",
        "thumb": "images/games/resident-evil-4/ss-2.webp",
        "alt": "Tangkapan layar gameplay Resident Evil 4 2 (artwork lokal GAMEHUB)",
        "caption": "Resident Evil 4 — gameplay 2"
      },
      {
        "src": "images/games/resident-evil-4/ss-3.webp",
        "thumb": "images/games/resident-evil-4/ss-3.webp",
        "alt": "Tangkapan layar gameplay Resident Evil 4 3 (artwork lokal GAMEHUB)",
        "caption": "Resident Evil 4 — gameplay 3"
      },
      {
        "src": "images/games/resident-evil-4/ss-4.webp",
        "thumb": "images/games/resident-evil-4/ss-4.webp",
        "alt": "Tangkapan layar gameplay Resident Evil 4 4 (artwork lokal GAMEHUB)",
        "caption": "Resident Evil 4 — gameplay 4"
      }
    ],
    "description": "Imajinasi ulang modern dari klasik survival horror. Leon S. Kennedy dikirim ke desa terpencil di Eropa untuk menyelamatkan putri Presiden, dan mendapati ancaman yang jauh lebih besar.",
    "shortDescription": "Survival horror modern: Leon menyelamatkan putri Presiden dari desa terpencil.",
    "features": [
      "Pertempuran over-the-shoulder dengan parry dan stealth",
      "Manajemen amunisi, crafting, dan attache case",
      "Desain ulang desa, kastil, dan area ikonik",
      "Cerita dan karakter yang diperluas dari versi asli"
    ],
    "developer": "Capcom",
    "publisher": "Capcom",
    "releaseDate": "23 Mar 2023",
    "releaseISO": "2023-03-23",
    "releaseYear": 2023,
    "platform": "Windows PC",
    "rating": 4.7,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 91,
    "sizeGB": 60,
    "sizeLabel": "± 60 GB (perkiraan)",
    "tag": "POPULER",
    "isNew": false,
    "accent": "#9d2b2b",
    "requirements": {
      "verified": true,
      "source": "Steam appdetails (tercatat pada sumber proyek, Okt 2026)",
      "minimum": {
        "os": "Windows 10 64-bit",
        "processor": "Ryzen 3 1200 / Core i5-7500",
        "ram": "8 GB",
        "gpu": "GeForce GTX 1050 Ti / Radeon RX 560",
        "directx": "Version 12",
        "storage": "Belum dicantumkan di sumber (ukuran ± 60 GB adalah perkiraan)"
      },
      "recommended": {
        "os": "Windows 10 / 11 64-bit",
        "processor": "Ryzen 5 3600 / Core i7-8700",
        "ram": "16 GB",
        "gpu": "GeForce GTX 1070 / Radeon RX 5700",
        "directx": "Version 12",
        "storage": "Belum dicantumkan di sumber (ukuran ± 60 GB adalah perkiraan)"
      }
    },
    "isFeatured": false,
    "createdAt": "2026-10-09T10:00:00.000Z",
    "updatedAt": "2026-10-09T10:00:00.000Z"
  },
  {
    "id": "doom-eternal",
    "title": "DOOM Eternal",
    "tagline": "Rip and tear, sampai selesai.",
    "genres": [
      "FPS",
      "Action"
    ],
    "genreLabel": "FPS Action",
    "cover": "images/games/doom-eternal/cover.webp",
    "banner": "images/games/doom-eternal/header.webp",
    "capsule": "images/games/doom-eternal/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/doom-eternal/ss-1.webp",
        "thumb": "images/games/doom-eternal/ss-1.webp",
        "alt": "Tangkapan layar gameplay DOOM Eternal 1 (artwork lokal GAMEHUB)",
        "caption": "DOOM Eternal — gameplay 1"
      },
      {
        "src": "images/games/doom-eternal/ss-2.webp",
        "thumb": "images/games/doom-eternal/ss-2.webp",
        "alt": "Tangkapan layar gameplay DOOM Eternal 2 (artwork lokal GAMEHUB)",
        "caption": "DOOM Eternal — gameplay 2"
      },
      {
        "src": "images/games/doom-eternal/ss-3.webp",
        "thumb": "images/games/doom-eternal/ss-3.webp",
        "alt": "Tangkapan layar gameplay DOOM Eternal 3 (artwork lokal GAMEHUB)",
        "caption": "DOOM Eternal — gameplay 3"
      },
      {
        "src": "images/games/doom-eternal/ss-4.webp",
        "thumb": "images/games/doom-eternal/ss-4.webp",
        "alt": "Tangkapan layar gameplay DOOM Eternal 4 (artwork lokal GAMEHUB)",
        "caption": "DOOM Eternal — gameplay 4"
      }
    ],
    "description": "Tempur first-person cepat dan brutal sebagai Doom Slayer. Rip and tear melalui horde demon di berbagai dimensi, dengan arsenal yang terus berkembang dan ritme pertempuran tanpa jeda.",
    "shortDescription": "FPS brutal berkecepatan tinggi sebagai Doom Slayer melawan horde demon.",
    "features": [
      "Tempur cepat dengan glory kill dan chainsaw",
      "Arsenal senjata dengan modifikasi dan kombinasi",
      "Desain level vertikal dan arena pertempuran",
      "Kampanye serta mode Battlemode"
    ],
    "developer": "id Software",
    "publisher": "Bethesda Softworks",
    "releaseDate": "19 Mar 2020",
    "releaseISO": "2020-03-19",
    "releaseYear": 2020,
    "platform": "Windows PC",
    "rating": 4.6,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 90,
    "sizeGB": 80,
    "sizeLabel": "± 80 GB",
    "tag": "TRENDING",
    "isNew": false,
    "accent": "#d84b1f",
    "requirements": {
      "verified": true,
      "source": "Steam appdetails (tercatat pada sumber proyek, Okt 2026)",
      "minimum": {
        "os": "64-bit Windows 7 / 10",
        "processor": "Core i5 3.3 GHz / Ryzen 3 1300X",
        "ram": "8 GB",
        "gpu": "GeForce GTX 1050 Ti / Radeon R9 280",
        "directx": "Version 11",
        "storage": "80 GB"
      },
      "recommended": {
        "os": "64-bit Windows 10",
        "processor": "Core i7-6700K / Ryzen 7 1800X",
        "ram": "8 GB",
        "gpu": "GeForce GTX 1060 6GB / Radeon RX 480",
        "directx": "Version 12",
        "storage": "80 GB (SSD)"
      }
    },
    "isFeatured": false,
    "createdAt": "2026-10-10T10:00:00.000Z",
    "updatedAt": "2026-10-10T10:00:00.000Z"
  },
  {
    "id": "dead-space",
    "title": "Dead Space",
    "tagline": "Ishimura menunggu di kegelapan.",
    "genres": [
      "Horror",
      "Action",
      "Adventure"
    ],
    "genreLabel": "Horror Action",
    "cover": "images/games/dead-space/cover.webp",
    "banner": "images/games/dead-space/header.webp",
    "capsule": "images/games/dead-space/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/dead-space/ss-1.webp",
        "thumb": "images/games/dead-space/ss-1.webp",
        "alt": "Tangkapan layar gameplay Dead Space 1 (artwork lokal GAMEHUB)",
        "caption": "Dead Space — gameplay 1"
      },
      {
        "src": "images/games/dead-space/ss-2.webp",
        "thumb": "images/games/dead-space/ss-2.webp",
        "alt": "Tangkapan layar gameplay Dead Space 2 (artwork lokal GAMEHUB)",
        "caption": "Dead Space — gameplay 2"
      },
      {
        "src": "images/games/dead-space/ss-3.webp",
        "thumb": "images/games/dead-space/ss-3.webp",
        "alt": "Tangkapan layar gameplay Dead Space 3 (artwork lokal GAMEHUB)",
        "caption": "Dead Space — gameplay 3"
      },
      {
        "src": "images/games/dead-space/ss-4.webp",
        "thumb": "images/games/dead-space/ss-4.webp",
        "alt": "Tangkapan layar gameplay Dead Space 4 (artwork lokal GAMEHUB)",
        "caption": "Dead Space — gameplay 4"
      }
    ],
    "description": "Engineer Isaac Clarke terjebak memperbaiki kapal antariksa yang dihuni ancaman mengerikan. Remake sci-fi survival horror dengan atmosfer mencekam dan tempur dismemberment.",
    "shortDescription": "Sci-fi survival horror di kapal Ishimura dengan atmosfer mencekam.",
    "features": [
      "Remake penuh dengan grafis dan audio modern",
      "Sistem dismemberment dan senjata engineering",
      "Tidak ada HUD: informasi tampil di kostum",
      "Eksplorasi Ishimura yang saling terhubung"
    ],
    "developer": "Motive Studio",
    "publisher": "Electronic Arts",
    "releaseDate": "27 Jan 2023",
    "releaseISO": "2023-01-27",
    "releaseYear": 2023,
    "platform": "Windows PC",
    "rating": 4.5,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 84,
    "sizeGB": 50,
    "sizeLabel": "± 50 GB (SSD)",
    "tag": "TERBARU",
    "isNew": false,
    "accent": "#6f8fa8",
    "requirements": {
      "verified": true,
      "source": "Steam appdetails (tercatat pada sumber proyek, Okt 2026)",
      "minimum": {
        "os": "Windows 10 64-bit",
        "processor": "Core i5-8600 / Ryzen 5 2600X",
        "ram": "16 GB",
        "gpu": "GeForce GTX 1070 / Radeon RX 5700",
        "directx": "Version 12",
        "storage": "50 GB (SSD)"
      },
      "recommended": {
        "os": "Windows 10 64-bit",
        "processor": "Core i5-11600K / Ryzen 5 5600X",
        "ram": "16 GB",
        "gpu": "GeForce RTX 2070 / Radeon RX 6700 XT",
        "directx": "Version 12",
        "storage": "50 GB (SSD)"
      }
    },
    "isFeatured": false,
    "createdAt": "2026-10-11T10:00:00.000Z",
    "updatedAt": "2026-10-11T10:00:00.000Z"
  },
  {
    "id": "metro-exodus",
    "title": "Metro Exodus",
    "tagline": "Keluar dari metro. Cari tanah yang tersisa.",
    "genres": [
      "FPS",
      "Horror",
      "Adventure"
    ],
    "genreLabel": "FPS Horror",
    "cover": "images/games/metro-exodus/cover.webp",
    "banner": "images/games/metro-exodus/header.webp",
    "capsule": "images/games/metro-exodus/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/metro-exodus/ss-1.webp",
        "thumb": "images/games/metro-exodus/ss-1.webp",
        "alt": "Tangkapan layar gameplay Metro Exodus 1 (artwork lokal GAMEHUB)",
        "caption": "Metro Exodus — gameplay 1"
      },
      {
        "src": "images/games/metro-exodus/ss-2.webp",
        "thumb": "images/games/metro-exodus/ss-2.webp",
        "alt": "Tangkapan layar gameplay Metro Exodus 2 (artwork lokal GAMEHUB)",
        "caption": "Metro Exodus — gameplay 2"
      },
      {
        "src": "images/games/metro-exodus/ss-3.webp",
        "thumb": "images/games/metro-exodus/ss-3.webp",
        "alt": "Tangkapan layar gameplay Metro Exodus 3 (artwork lokal GAMEHUB)",
        "caption": "Metro Exodus — gameplay 3"
      },
      {
        "src": "images/games/metro-exodus/ss-4.webp",
        "thumb": "images/games/metro-exodus/ss-4.webp",
        "alt": "Tangkapan layar gameplay Metro Exodus 4 (artwork lokal GAMEHUB)",
        "caption": "Metro Exodus — gameplay 4"
      }
    ],
    "description": "Kabur dari reruntuhan Moskwa bersama kapal Aurora dan menembus Rusia pascaperang. FPS mencekam dengan stealth, survival, crafting, dan cerita perjalanan yang episodik.",
    "shortDescription": "FPS survival pascaperang: perjalanan Aurora melintasi Rusia yang hancur.",
    "features": [
      "Perjalanan episodik melintasi musim dan bioma",
      "Stealth, crafting, dan manajemen sumber daya",
      "Senjata yang bisa dimodifikasi di tempat",
      "Atmosfer survival horror dengan ancaman manusia dan mutan"
    ],
    "developer": "4A Games",
    "publisher": "Deep Silver",
    "releaseDate": "14 Feb 2020",
    "releaseISO": "2020-02-14",
    "releaseYear": 2020,
    "platform": "Windows PC",
    "rating": 4.5,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 82,
    "sizeGB": 59,
    "sizeLabel": "± 59 GB",
    "tag": "TERVERIFIKASI",
    "isNew": false,
    "accent": "#8a7a4a",
    "requirements": {
      "verified": true,
      "source": "Steam appdetails (tercatat pada sumber proyek, Okt 2026)",
      "minimum": {
        "os": "Windows 7 / 8 / 10",
        "processor": "Core i5-4440",
        "ram": "8 GB",
        "gpu": "GeForce GTX 670 / Radeon HD 7870",
        "directx": "Version 11",
        "storage": "59 GB"
      },
      "recommended": {
        "os": "Windows 10",
        "processor": "Core i7-4770K",
        "ram": "8 GB",
        "gpu": "GeForce GTX 1070 / RTX 2060 / Radeon RX Vega 56",
        "directx": "Version 12",
        "storage": "59 GB (SSD)"
      }
    },
    "isFeatured": false,
    "createdAt": "2026-10-12T10:00:00.000Z",
    "updatedAt": "2026-10-12T10:00:00.000Z"
  },
  {
    "id": "black-myth-wukong",
    "title": "Black Myth: Wukong",
    "tagline": "Perjalanan ke Barat, versi yang lebih gelap.",
    "genres": [
      "Action",
      "RPG"
    ],
    "genreLabel": "Action RPG",
    "cover": "images/games/black-myth-wukong/cover.webp",
    "banner": "images/games/black-myth-wukong/header.webp",
    "capsule": "images/games/black-myth-wukong/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/black-myth-wukong/ss-1.webp",
        "thumb": "images/games/black-myth-wukong/ss-1.webp",
        "alt": "Tangkapan layar gameplay Black Myth: Wukong 1 (artwork lokal GAMEHUB)",
        "caption": "Black Myth: Wukong — gameplay 1"
      },
      {
        "src": "images/games/black-myth-wukong/ss-2.webp",
        "thumb": "images/games/black-myth-wukong/ss-2.webp",
        "alt": "Tangkapan layar gameplay Black Myth: Wukong 2 (artwork lokal GAMEHUB)",
        "caption": "Black Myth: Wukong — gameplay 2"
      },
      {
        "src": "images/games/black-myth-wukong/ss-3.webp",
        "thumb": "images/games/black-myth-wukong/ss-3.webp",
        "alt": "Tangkapan layar gameplay Black Myth: Wukong 3 (artwork lokal GAMEHUB)",
        "caption": "Black Myth: Wukong — gameplay 3"
      },
      {
        "src": "images/games/black-myth-wukong/ss-4.webp",
        "thumb": "images/games/black-myth-wukong/ss-4.webp",
        "alt": "Tangkapan layar gameplay Black Myth: Wukong 4 (artwork lokal GAMEHUB)",
        "caption": "Black Myth: Wukong — gameplay 4"
      }
    ],
    "description": "Action RPG yang terinspirasi kisah Sun Wukong. Jelajahi dunia mitologi Tiongkok yang indah dan berbahaya, kuasai tongkat sakti, transformasi, dan pertempuran bos yang megah.",
    "shortDescription": "Action RPG mitologi Tiongkok dengan tempur tongkat dan bos megah.",
    "features": [
      "Pertempuran tongkat dengan kombo dan transformasi",
      "Bos besar terinspirasi mitologi Tiongkok",
      "Dunia episodik dengan desain level linier",
      "Sistem skill dan perlengkapan yang bisa dikembangkan"
    ],
    "developer": "Game Science",
    "publisher": "Game Science",
    "releaseDate": "19 Agt 2024",
    "releaseISO": "2024-08-19",
    "releaseYear": 2024,
    "platform": "Windows PC",
    "rating": 4.7,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 94,
    "sizeGB": 130,
    "sizeLabel": "± 130 GB",
    "tag": "BARU",
    "isNew": true,
    "accent": "#c99a45",
    "requirements": {
      "verified": false,
      "source": "Contoh editorial GAMEHUB — belum diverifikasi ke sumber resmi",
      "minimum": {
        "os": "Windows 10 64-bit",
        "processor": "Core i5-8400 / Ryzen 5 1600",
        "ram": "16 GB",
        "gpu": "GeForce GTX 1060 6GB / Radeon RX 580 8GB",
        "directx": "Version 12",
        "storage": "130 GB (SSD)"
      },
      "recommended": {
        "os": "Windows 10 64-bit",
        "processor": "Core i7-9700 / Ryzen 5 5500",
        "ram": "16 GB",
        "gpu": "GeForce RTX 2060 / Radeon RX 5700 XT",
        "directx": "Version 12",
        "storage": "130 GB (SSD)"
      }
    },
    "isFeatured": false,
    "createdAt": "2026-10-13T10:00:00.000Z",
    "updatedAt": "2026-10-13T10:00:00.000Z"
  },
  {
    "id": "monster-hunter-wilds",
    "title": "Monster Hunter Wilds",
    "tagline": "Berburu di alam liar yang berubah.",
    "genres": [
      "Action",
      "RPG",
      "Open World"
    ],
    "genreLabel": "Action RPG",
    "cover": "images/games/monster-hunter-wilds/cover.webp",
    "banner": "images/games/monster-hunter-wilds/header.webp",
    "capsule": "images/games/monster-hunter-wilds/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/monster-hunter-wilds/ss-1.webp",
        "thumb": "images/games/monster-hunter-wilds/ss-1.webp",
        "alt": "Tangkapan layar gameplay Monster Hunter Wilds 1 (artwork lokal GAMEHUB)",
        "caption": "Monster Hunter Wilds — gameplay 1"
      },
      {
        "src": "images/games/monster-hunter-wilds/ss-2.webp",
        "thumb": "images/games/monster-hunter-wilds/ss-2.webp",
        "alt": "Tangkapan layar gameplay Monster Hunter Wilds 2 (artwork lokal GAMEHUB)",
        "caption": "Monster Hunter Wilds — gameplay 2"
      },
      {
        "src": "images/games/monster-hunter-wilds/ss-3.webp",
        "thumb": "images/games/monster-hunter-wilds/ss-3.webp",
        "alt": "Tangkapan layar gameplay Monster Hunter Wilds 3 (artwork lokal GAMEHUB)",
        "caption": "Monster Hunter Wilds — gameplay 3"
      },
      {
        "src": "images/games/monster-hunter-wilds/ss-4.webp",
        "thumb": "images/games/monster-hunter-wilds/ss-4.webp",
        "alt": "Tangkapan layar gameplay Monster Hunter Wilds 4 (artwork lokal GAMEHUB)",
        "caption": "Monster Hunter Wilds — gameplay 4"
      }
    ],
    "description": "Berburu monster raksasa di ekosistem terbuka yang dinamis. Cuaca, kawanan monster, dan medan berubah secara real-time, menuntut persiapan, kerja sama, dan adaptasi.",
    "shortDescription": "Berburu monster di ekosistem terbuka dinamis bersama Palico dan tim.",
    "features": [
      "Ekosistem terbuka dengan cuaca dan kawanan dinamis",
      "Empat belas tipe senjata dengan gaya bermain berbeda",
      "Fokus mode dan wound system pada pertempuran",
      "Perburuan multiplayer bersama pemain lain secara lokal di lobi"
    ],
    "developer": "Capcom",
    "publisher": "Capcom",
    "releaseDate": "27 Feb 2025",
    "releaseISO": "2025-02-27",
    "releaseYear": 2025,
    "platform": "Windows PC",
    "rating": 4.2,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 87,
    "sizeGB": 75,
    "sizeLabel": "± 75 GB (SSD)",
    "tag": "BARU",
    "isNew": true,
    "accent": "#4f9a76",
    "requirements": {
      "verified": false,
      "source": "Contoh editorial GAMEHUB — belum diverifikasi ke sumber resmi",
      "minimum": {
        "os": "Windows 10 64-bit",
        "processor": "Core i5-10400 / Ryzen 5 3600",
        "ram": "16 GB",
        "gpu": "GeForce GTX 1660 6GB / Radeon RX 5500 XT 8GB",
        "directx": "Version 12",
        "storage": "75 GB (SSD)"
      },
      "recommended": {
        "os": "Windows 10 / 11 64-bit",
        "processor": "Core i5-11600K / Ryzen 5 3600X",
        "ram": "16 GB",
        "gpu": "GeForce RTX 2070 SUPER / Radeon RX 6700 XT",
        "directx": "Version 12",
        "storage": "75 GB (SSD)"
      }
    },
    "isFeatured": false,
    "createdAt": "2026-10-14T10:00:00.000Z",
    "updatedAt": "2026-10-14T10:00:00.000Z"
  },
  {
    "id": "indiana-jones-great-circle",
    "title": "Indiana Jones and the Great Circle",
    "tagline": "Petualangan arkeologi di antara bayang-bayang.",
    "genres": [
      "Adventure",
      "Action"
    ],
    "genreLabel": "Adventure",
    "cover": "images/games/indiana-jones-great-circle/cover.webp",
    "banner": "images/games/indiana-jones-great-circle/header.webp",
    "capsule": "images/games/indiana-jones-great-circle/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/indiana-jones-great-circle/ss-1.webp",
        "thumb": "images/games/indiana-jones-great-circle/ss-1.webp",
        "alt": "Tangkapan layar gameplay Indiana Jones and the Great Circle 1 (artwork lokal GAMEHUB)",
        "caption": "Indiana Jones and the Great Circle — gameplay 1"
      },
      {
        "src": "images/games/indiana-jones-great-circle/ss-2.webp",
        "thumb": "images/games/indiana-jones-great-circle/ss-2.webp",
        "alt": "Tangkapan layar gameplay Indiana Jones and the Great Circle 2 (artwork lokal GAMEHUB)",
        "caption": "Indiana Jones and the Great Circle — gameplay 2"
      },
      {
        "src": "images/games/indiana-jones-great-circle/ss-3.webp",
        "thumb": "images/games/indiana-jones-great-circle/ss-3.webp",
        "alt": "Tangkapan layar gameplay Indiana Jones and the Great Circle 3 (artwork lokal GAMEHUB)",
        "caption": "Indiana Jones and the Great Circle — gameplay 3"
      },
      {
        "src": "images/games/indiana-jones-great-circle/ss-4.webp",
        "thumb": "images/games/indiana-jones-great-circle/ss-4.webp",
        "alt": "Tangkapan layar gameplay Indiana Jones and the Great Circle 4 (artwork lokal GAMEHUB)",
        "caption": "Indiana Jones and the Great Circle — gameplay 4"
      }
    ],
    "description": "Petualangan first-person sebagai Indiana Jones pada 1937. Selidiki lingkaran besar misterius yang menghubungkan situs kuno di seluruh dunia, dengan eksplorasi, teka-teki, dan aksi sinematik.",
    "shortDescription": "Petualangan first-person Indiana Jones menelusuri misteri lingkaran besar.",
    "features": [
      "Eksplorasi first-person dengan sudut pandang sinematik",
      "Teka-teki arkeologi dan buku catatan",
      "Stealth dan pertempuran improvisasi",
      "Lokasi ikonik: Vatikan, Mesir, Himalaya"
    ],
    "developer": "MachineGames",
    "publisher": "Bethesda Softworks",
    "releaseDate": "8 Des 2024",
    "releaseISO": "2024-12-08",
    "releaseYear": 2024,
    "platform": "Windows PC",
    "rating": 4.6,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 83,
    "sizeGB": 120,
    "sizeLabel": "± 120 GB",
    "tag": "BARU",
    "isNew": true,
    "accent": "#b3874f",
    "requirements": {
      "verified": false,
      "source": "Contoh editorial GAMEHUB — belum diverifikasi ke sumber resmi",
      "minimum": {
        "os": "Windows 10 64-bit",
        "processor": "Core i7-10700K / Ryzen 5 3600",
        "ram": "16 GB",
        "gpu": "GeForce RTX 2060 SUPER / Radeon RX 6600 8GB",
        "directx": "Version 12",
        "storage": "120 GB (SSD)"
      },
      "recommended": {
        "os": "Windows 11 64-bit",
        "processor": "Core i7-12700K / Ryzen 7 7700",
        "ram": "32 GB",
        "gpu": "GeForce RTX 3080 Ti / Radeon RX 7900 XT",
        "directx": "Version 12",
        "storage": "120 GB (SSD)"
      }
    },
    "isFeatured": false,
    "createdAt": "2026-10-15T10:00:00.000Z",
    "updatedAt": "2026-10-15T10:00:00.000Z"
  },
  {
    "id": "doom-the-dark-ages",
    "title": "DOOM: The Dark Ages",
    "tagline": "Sebelum Doom Slayer menjadi legenda.",
    "genres": [
      "FPS",
      "Action"
    ],
    "genreLabel": "FPS Action",
    "cover": "images/games/doom-the-dark-ages/cover.webp",
    "banner": "images/games/doom-the-dark-ages/header.webp",
    "capsule": "images/games/doom-the-dark-ages/capsule.webp",
    "screenshots": [
      {
        "src": "images/games/doom-the-dark-ages/ss-1.webp",
        "thumb": "images/games/doom-the-dark-ages/ss-1.webp",
        "alt": "Tangkapan layar gameplay DOOM: The Dark Ages 1 (artwork lokal GAMEHUB)",
        "caption": "DOOM: The Dark Ages — gameplay 1"
      },
      {
        "src": "images/games/doom-the-dark-ages/ss-2.webp",
        "thumb": "images/games/doom-the-dark-ages/ss-2.webp",
        "alt": "Tangkapan layar gameplay DOOM: The Dark Ages 2 (artwork lokal GAMEHUB)",
        "caption": "DOOM: The Dark Ages — gameplay 2"
      },
      {
        "src": "images/games/doom-the-dark-ages/ss-3.webp",
        "thumb": "images/games/doom-the-dark-ages/ss-3.webp",
        "alt": "Tangkapan layar gameplay DOOM: The Dark Ages 3 (artwork lokal GAMEHUB)",
        "caption": "DOOM: The Dark Ages — gameplay 3"
      },
      {
        "src": "images/games/doom-the-dark-ages/ss-4.webp",
        "thumb": "images/games/doom-the-dark-ages/ss-4.webp",
        "alt": "Tangkapan layar gameplay DOOM: The Dark Ages 4 (artwork lokal GAMEHUB)",
        "caption": "DOOM: The Dark Ages — gameplay 4"
      }
    ],
    "description": "Prekuel DOOM dalam nuansa abad pertengahan yang gelap. Bermain sebagai Doom Slayer dengan perisai berantai, mech, dan naga, menghadapi pasukan neraka dalam pertempuran skala besar.",
    "shortDescription": "Prekuel DOOM bertema abad pertengahan dengan perisai, mech, dan naga.",
    "features": [
      "Perisai berantai untuk menangkis dan melempar",
      "Tempur mech dan penerbangan naga",
      "Arsenal senjata abad pertengahan dan modern",
      "Kampanye sinematik dengan skala pertempuran besar"
    ],
    "developer": "id Software",
    "publisher": "Bethesda Softworks",
    "releaseDate": "14 Mei 2025",
    "releaseISO": "2025-05-14",
    "releaseYear": 2025,
    "platform": "Windows PC",
    "rating": 4.6,
    "ratingSource": "Editorial GAMEHUB",
    "popularity": 86,
    "sizeGB": 100,
    "sizeLabel": "± 100 GB",
    "tag": "BARU",
    "isNew": true,
    "accent": "#a13f2a",
    "requirements": {
      "verified": false,
      "source": "Contoh editorial GAMEHUB — belum diverifikasi ke sumber resmi",
      "minimum": {
        "os": "Windows 10 64-bit",
        "processor": "Core i7-10700K / Ryzen 7 3700X",
        "ram": "16 GB",
        "gpu": "GeForce RTX 2060 SUPER / Radeon RX 6600",
        "directx": "Version 12",
        "storage": "100 GB (NVMe SSD)"
      },
      "recommended": {
        "os": "Windows 11 64-bit",
        "processor": "Core i7-12700K / Ryzen 7 5700X3D",
        "ram": "32 GB",
        "gpu": "GeForce RTX 4080 / Radeon RX 7900 XT",
        "directx": "Version 12",
        "storage": "100 GB (NVMe SSD)"
      }
    },
    "isFeatured": false,
    "createdAt": "2026-10-16T10:00:00.000Z",
    "updatedAt": "2026-10-16T10:00:00.000Z"
  }
];
