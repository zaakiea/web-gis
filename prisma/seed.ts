import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 12);

  const admin = await prisma.admin.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      password: hashedPassword,
    },
  });

  console.log({ admin });

  const pois = [
    // UMKM
    {
      id: "poi-001",
      title: "Rumah Batik Kalipucang",
      category: "UMKM",
      description: "Workshop batik tulis tradisional di Desa Kalipucang Wetan. Menghasilkan batik tulis dengan motif khas pesisir Batang.",
      latitude: -6.9105,
      longitude: 109.7150,
      address: "Ds. Kalipucang Wetan, Kec. Batang, Kab. Batang",
      contact: "081234567890",
    },
    {
      id: "poi-002",
      title: "Batik Tulis Bu Sari",
      category: "UMKM",
      description: "UMKM batik tulis keluarga turun-temurun. Spesialis motif parang dan kawung dengan pewarna alam.",
      latitude: -6.9118,
      longitude: 109.7162,
      address: "Ds. Kalipucang Wetan, Kec. Batang, Kab. Batang",
      contact: "081234567891",
    },
    {
      id: "poi-003",
      title: "Konveksi Batik Wijaya",
      category: "UMKM",
      description: "Produksi batik cap dan printing skala menengah. Melayani pesanan seragam dan partai.",
      latitude: -6.9098,
      longitude: 109.7135,
      address: "Ds. Kalipucang Wetan, Kec. Batang, Kab. Batang",
      contact: "081234567892",
    },
    {
      id: "poi-004",
      title: "Batik Cap Masdjo",
      category: "UMKM",
      description: "Spesialis batik cap dengan motif floris dan geometris. Harga terjangkau untuk grosir.",
      latitude: -6.9125,
      longitude: 109.7148,
      address: "Ds. Kalipucang Wetan, Kec. Batang, Kab. Batang",
      contact: "081234567893",
    },
    {
      id: "poi-005",
      title: "Batik Griya Larasati",
      category: "UMKM",
      description: "Workshop batik dengan fokus motif pesisiran. Menawarkan kelas belajar batik untuk wisatawan.",
      latitude: -6.9110,
      longitude: 109.7125,
      address: "Ds. Kalipucang Wetan, Kec. Batang, Kab. Batang",
      contact: "081234567894",
    },
    // Sejarah
    {
      id: "poi-006",
      title: "Kampung Batik Kalipucang",
      category: "Sejarah",
      description: "Sentra batik tertua di Kalipucang Wetan. Dahulu memproduksi batik untuk keluarga bangsawan setempat.",
      latitude: -6.9115,
      longitude: 109.7155,
      address: "Ds. Kalipucang Wetan, Kec. Batang, Kab. Batang",
    },
    {
      id: "poi-007",
      title: "Museum Batik Kalipucang",
      category: "Sejarah",
      description: "Museum kecil yang menyimpan koleksi batik kuno dari daerah Kalipucang dan sekitarnya.",
      latitude: -6.9100,
      longitude: 109.7170,
      address: "Ds. Kalipucang Wetan, Kec. Batang, Kab. Batang",
    },
    {
      id: "poi-008",
      title: "Pasar Kalipucang",
      category: "Fasilitas Publik",
      description: "Pasar tradisional yang menjadi pusat perdagangan batik di Kalipucang Wetan.",
      latitude: -6.9120,
      longitude: 109.7140,
      address: "Ds. Kalipucang Wetan, Kec. Batang, Kab. Batang",
    },
  ];

  for (const poi of pois) {
    const result = await prisma.pointOfInterest.upsert({
      where: { id: poi.id },
      update: {},
      create: poi,
    });
    console.log(`✓ ${result.title}`);
  }

  console.log(`\n✓ ${pois.length} POI berhasil di-seed`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
