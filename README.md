# SIBATIK-GIS

**Sistem Informasi, Buku Kas, & Peta Terintegrasi Batik Rifaiyah**

Enterprise Web GIS Platform untuk mengelola, memvisualisasikan, dan menganalisis informasi geospasial UMKM Batik Rifaiyah di Desa Kalipucang Wetan, Kecamatan Batang, Jawa Tengah.

## Fitur Utama

### Web GIS
- Peta interaktif menggunakan OpenStreetMap + Leaflet
- Marker clustering untuk ribuan POI
- Layer control (OpenStreetMap & Satellite Esri)
- Geolocation (posisi pengguna)
- Routing/wayfinding menggunakan OSRM
- Filter kategori (UMKM, Sejarah, Fasilitas Publik, Wisata, Pendidikan)
- Batas wilayah desa, RW, dan RT (GeoJSON)

### Admin Dashboard
- CRUD Point of Interest (POI)
- Interactive Coordinate Picker (klik/drag pada peta)
- GeoJSON Export & Import
- Buku Kas (Cashflow management)
- Kelola Produk & Arsip

### Public Pages
- `/peta` - Web GIS dengan fitur lengkap
- `/katalog` - Katalog produk batik
- `/edukasi` - Pusat pengetahuan
- `/tentang` - Tentang Batik Rifaiyah

## Tech Stack

| Kategori | Teknologi |
|----------|-----------|
| Framework | Next.js 15 (App Router) |
| Bahasa | TypeScript (Strict Mode) |
| Database | PostgreSQL |
| ORM | Prisma |
| Styling | Tailwind CSS |
| UI | shadcn/ui |
| GIS | Leaflet + React Leaflet |
| Auth | NextAuth.js v5 (Credentials) |
| Icons | Lucide React |

## Struktur Proyek

```
app/
├── (public)/          # Halaman publik
│   ├── peta/          # Web GIS
│   ├── katalog/       # Katalog produk
│   ├── edukasi/       # Pusat pengetahuan
│   └── tentang/       # Tentang
├── admin/             # Dashboard admin
│   ├── peta/          # GIS Manager
│   ├── buku-kas/      # Cashflow
│   ├── katalog/       # Produk
│   ├── arsip/         # Arsip
│   └── qr/            # QR Manager
├── api/               # API routes
├── data/              # Data Access Layer (DAL)
│   ├── admin/
│   └── public/
└── qr/                # Dynamic QR router

components/
├── map/               # Komponen peta
├── general/           # Komponen umum
└── ui/                # Komponen UI (shadcn)

prisma/
├── schema.prisma      # Database schema
└── seed.ts            # Seed data
```

## Database Schema

- **Admin** - User administrator
- **PointOfInterest** - Lokasi/batas wilayah
- **Product** - Produk batik
- **Cashflow** - Transaksi keuangan
- **Archive** - Arsip/dokumen
- **QRCode** - QR code dinamis

## Instalasi

### Prasyarat

- Node.js 18+
- PostgreSQL
- npm atau yarn

### Setup

```bash
# Clone repository
git clone https://github.com/zaakiea/web-gis.git
cd web-gis

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env dengan konfigurasi database Anda

# Setup database
npx prisma migrate dev
npx prisma db seed

# Jalankan development server
npm run dev
```

### Environment Variables

```env
DATABASE_URL="postgresql://user:password@host:5432/dbname"
AUTH_SECRET="your-secret-key"
AUTH_URL="http://localhost:3000"
```

## Default Admin

```
Username: admin
Password: admin123
```

## API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/poi` | Ambil semua POI |
| POST | `/api/poi` | Buat POI baru |
| GET | `/api/poi/[id]` | Ambil POI by ID |
| PUT | `/api/poi/[id]` | Update POI |
| DELETE | `/api/poi/[id]` | Hapus POI |
| GET | `/api/poi/geojson` | Export sebagai GeoJSON |

## GIS Features

### Marker Kategori

| Kategori | Warna |
|----------|-------|
| UMKM | Biru |
| Sejarah | Merah |
| Fasilitas Publik | Hijau |
| Wisata | Ungu |
| Pendidikan | Oranye |

### Batas Wilayah

| Layer | Tampilan | Zoom Minimum |
|-------|----------|--------------|
| Batas Desa | Polygon biru | 11 |
| Batas RW | Polygon hijau putus | 13 |
| Batas RT | Garis oranye | 15 |

## Deployment

### Vercel

```bash
npm run build
```

Deploy ke Vercel atau platform lain yang mendukung Next.js.

### Docker

```dockerfile
FROM node:18-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## License

MIT

## Author

**zaakiea** - [GitHub](https://github.com/zaakiea)
