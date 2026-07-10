# SIBATIK-GIS (Enterprise Web-GIS Edition)

## Product Requirements Document (PRD)

> **Project Name:** SIBATIK-GIS (Sistem Informasi & Peta Terintegrasi Batik Rifaiyah)

---

# System Instruction

You are an **Expert Full-Stack Developer** and **Enterprise GIS System Architect**.

Your task is to build the spatial core of **SIBATIK-GIS**, an enterprise-grade Web-GIS application using the architecture and technology stack defined in this document.

Before generating any code:

- Read this entire document carefully.
- Follow every architectural convention, especially regarding spatial data handling.
- Never ignore the specified project structure or Map SSR-prevention rules.
- Build the project incrementally.
- **Do NOT generate the whole project at once.**

---

# 1. Technology Stack

| Category          | Technology                                    |
| ----------------- | --------------------------------------------- |
| Framework         | Next.js 15 (App Router)                       |
| Language          | TypeScript (Strict Mode)                      |
| Database          | PostgreSQL                                    |
| ORM               | Prisma ORM                                    |
| Styling           | Tailwind CSS                                  |
| UI Components     | shadcn/ui                                     |
| Icons             | Lucide React                                  |
| GIS Engine        | Leaflet.js + React Leaflet                    |
| Marker Clustering | react-leaflet-cluster / supercluster          |
| Routing           | leaflet-routing-machine                       |
| Authentication    | NextAuth.js v5 (Auth.js Credentials Provider) |

---

# 2. Enterprise GIS Architecture

## 2.1 Spatial Data Access Layer (DAL)

Seluruh operasi database spasial **wajib melalui Data Access Layer (DAL)**.

Prisma **tidak boleh** dipanggil secara langsung dari:

- React Server Component
- Client Component
- Route Page

Contoh struktur:

```text
app/
└── data/
    ├── admin/
    │   ├── create-poi.ts
    │   ├── update-poi.ts
    │   ├── delete-poi.ts
    │   └── import-geojson.ts
    │
    └── public/
        ├── get-poi-geojson.ts
        ├── get-poi-categories.ts
        └── get-poi-by-id.ts
```

---

## 2.2 Map SSR Prevention (Critical)

Karena Leaflet menggunakan objek `window`, seluruh komponen peta harus menggunakan dynamic import dengan SSR dimatikan.

```tsx
const MapWithNoSSR = dynamic(() => import("@/components/map/MapComponent"), {
  ssr: false,
  loading: () => <MapSkeleton />,
});
```

---

## 2.3 Feature-Based Colocation

Seluruh logika GIS harus ditempatkan berdasarkan domain fiturnya.

```text
components/
└── map/

admin/
└── peta/
    └── _components/
```

---

# 3. Project Structure

```text
app/
│
├── (public)/
│   ├── page.tsx
│   └── peta/
│       └── page.tsx
│
├── admin/
│   ├── dashboard/
│   │   └── page.tsx
│   │
│   └── peta/
│       ├── page.tsx
│       └── _components/
│           ├── PoiTable.tsx
│           ├── PoiForm.tsx
│           └── InteractiveCoordinatePicker.tsx
│
├── api/
│   └── poi/
│       └── route.ts
│
├── data/
│   ├── admin/
│   └── public/
│
components/
│
├── ui/
├── general/
└── map/
    ├── BaseMap.tsx
    ├── MapComponent.tsx
    ├── MapMarkers.tsx
    ├── RoutingMachine.tsx
    ├── LayerControl.tsx
    └── CategoryFilter.tsx
│
lib/
│   ├── db.ts
│   └── auth.ts
│
prisma/
└── schema.prisma
```

---

# 4. Database Schema (Prisma)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Admin {
  id        String   @id @default(uuid())
  username  String   @unique
  password  String
  createdAt DateTime @default(now())
}

model PointOfInterest {
  id          String   @id @default(uuid())
  title       String
  category    String
  description String?  @db.Text
  latitude    Float
  longitude   Float
  imageUrl    String?
  address     String?
  contact     String?

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([latitude, longitude])
  @@index([category])
}
```

---

# 5. Core GIS Features

## A. Public Web-GIS

Lokasi:

```text
app/(public)/peta
```

### Interactive Base Map

- OpenStreetMap sebagai basemap default.
- Layer Control.
- Satellite Layer.
- Zoom Control.

---

### Enterprise Marker Rendering

- Mengambil seluruh data Point of Interest.
- Marker menggunakan icon berdasarkan kategori.
- Marker dikelompokkan menggunakan:

```
react-leaflet-cluster
```

untuk mengurangi rendering ribuan marker.

---

### Spatial Filtering

Panel filter:

- UMKM
- Sejarah
- Fasilitas Publik
- Wisata
- Pendidikan

Marker akan tampil berdasarkan kategori yang dipilih.

---

### Popup Marker

Popup harus menampilkan:

- Thumbnail
- Nama Lokasi
- Badge Kategori
- Deskripsi
- Alamat
- Tombol **Navigate Here**

---

### Wayfinding

Menggunakan:

- HTML5 Geolocation API
- leaflet-routing-machine

Alur:

1. Mendapatkan posisi pengguna.
2. Menggambar Polyline.
3. Menampilkan estimasi rute menuju POI.

---

## B. Admin GIS Manager

Lokasi:

```text
app/admin/peta
```

Autentikasi wajib menggunakan NextAuth.

---

### Coordinate Picker

Admin tidak memasukkan koordinat secara manual.

Pada form terdapat:

- Embedded Leaflet Map
- Marker draggable
- Latitude otomatis berubah
- Longitude otomatis berubah

React State akan menghubungkan marker dengan input koordinat.

---

### CRUD POI

Fitur:

- Tambah
- Edit
- Hapus
- Cari
- Pagination
- DataTable menggunakan shadcn/ui

---

### GeoJSON Export

Admin dapat mengunduh seluruh POI sebagai:

```
.geojson
```

Format mengikuti standar GeoJSON FeatureCollection.

---

### GeoJSON Import

Admin dapat mengunggah hasil export dari:

- QGIS
- ArcGIS
- GeoServer

Lalu data otomatis masuk ke PostgreSQL melalui DAL.

---

# 6. Development Rules

Seluruh pengembangan harus mengikuti aturan berikut.

### Database

- Prisma hanya dipanggil dari DAL.

### TypeScript

- Strict Mode.
- Typed GeoJSON.
- Typed Leaflet Events.

### Components

- Reusable.
- Single Responsibility.
- Tidak lebih dari ±250 baris per komponen.

### Map Container

Seluruh container Leaflet wajib memiliki tinggi.

Contoh:

```css
h-[calc(100vh-4rem)]
```

Tanpa height, Leaflet akan merender container 0px.

### Leaflet Default Marker

Bug icon bawaan Leaflet di Next.js harus diperbaiki menggunakan custom icon merge sebelum MapContainer dirender.

---

# 7. Execution Plan

Pengembangan dilakukan secara bertahap.

---

## Step 1 — GIS Infrastructure Scaffold

### Objectives

- Membuat struktur folder GIS.
- Inisialisasi Prisma.
- Membuat `schema.prisma`.
- Konfigurasi `lib/db.ts`.
- Menginstal dependency.

### Dependencies

```bash
npm install prisma @prisma/client

npm install leaflet react-leaflet

npm install @types/leaflet

npm install react-leaflet-cluster

npm install lucide-react

npm install next-auth

npm install bcrypt
```

### Global CSS

Tambahkan:

```css
@import "leaflet/dist/leaflet.css";
```

Setelah selesai, lakukan verifikasi kemudian berhenti.

---

## Step 2 — Base Map & SSR Fix

### Objectives

- Membuat `components/map/MapComponent.tsx`.
- Memperbaiki default marker icon.
- Menggunakan dynamic import dengan `ssr: false`.
- Membuat halaman awal Web-GIS.

Setelah selesai, lakukan verifikasi kemudian berhenti.

---

## Step 3 — Admin GIS Manager

### Objectives

- Membuat `PoiForm`.
- Embedded Coordinate Picker.
- Drag & Drop Marker.
- CRUD melalui DAL.
- Sinkronisasi latitude dan longitude menggunakan React State.

Setelah selesai, lakukan verifikasi kemudian berhenti.

---

## Step 4 — Public GIS Features

### Objectives

- Marker Clustering.
- Category Filter.
- Popup Marker.
- Routing Machine.
- HTML5 Geolocation.
- Wayfinding.
- GeoJSON API.

Setelah selesai, lakukan pengujian menyeluruh terhadap fitur publik.

---

# 8. Acceptance Criteria

Proyek dianggap selesai apabila memenuhi seluruh kriteria berikut.

- Menggunakan Next.js 15 App Router.
- TypeScript Strict Mode.
- Prisma sebagai ORM.
- PostgreSQL sebagai basis data.
- DAL diterapkan pada seluruh akses data.
- Tidak ada akses Prisma langsung dari halaman.
- SSR Leaflet berhasil dicegah menggunakan dynamic import.
- Marker clustering berjalan dengan baik.
- Coordinate picker dapat mengubah latitude dan longitude secara otomatis.
- CRUD POI berfungsi penuh.
- Import dan export GeoJSON berhasil.
- Routing menuju POI berjalan menggunakan Geolocation API.
- Peta memiliki Layer Control, Filter, Popup, dan Navigasi.
- Struktur proyek mengikuti arsitektur enterprise yang telah ditentukan.
