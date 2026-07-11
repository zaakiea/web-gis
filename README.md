# SIBATIK-GIS

**Sistem Informasi & Peta Terintegrasi Batik Rifaiyah**

Web GIS Platform untuk mengelola dan memvisualisasikan informasi geospasial UMKM Batik Rifaiyah di Desa Kalipucang Wetan, Kecamatan Batang, Jawa Tengah.

## Fitur

### WebGIS (Public)
- Peta interaktif menggunakan OpenStreetMap + Leaflet
- Marker clustering untuk ribuan POI
- Layer control (OpenStreetMap & Satellite Esri)
- Geolocation (posisi pengguna)
- Routing/wayfinding menuju POI
- Filter kategori (UMKM, Sejarah, Fasilitas Publik, Wisata, Pendidikan)
- Batas wilayah desa, RW, dan RT (GeoJSON)
- Zoom-dependent label

### Admin Panel
- CRUD Point of Interest (POI)
- Interactive Coordinate Picker (klik/drag pada peta)
- GeoJSON Export & Import
- Kategori POI dengan warna marker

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
├── (public)/peta/        # WebGIS public
├── (auth)/login/         # Login admin
├── admin/peta/           # Admin GIS Manager
├── api/poi/              # POI API endpoints
└── data/                 # Data Access Layer (DAL)

components/
├── map/                  # Komponen peta
├── general/              # Komponen umum
└── ui/                   # Komponen UI (shadcn)

prisma/
├── schema.prisma         # Database schema
└── seed.ts               # Seed data
```

## Database Schema

- **Admin** - User administrator
- **PointOfInterest** - Lokasi/batas wilayah (POI)

## Instalasi

### Prasyarat
- Node.js 18+
- PostgreSQL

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

## License

MIT

## Author

**zaakiea** - [GitHub](https://github.com/zaakiea)
