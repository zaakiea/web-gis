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

  // 20 rumah ibu pembatik di Kalipucang Wetan
  // Koordinat tersebar di area desa (-6.91 s/d -6.915 lat, 109.71 s/d 109.72 lng)
  const pois = [
    {
      id: "poi-001",
      title: "Rumah Ibu Siti",
      category: "UMKM",
      namaPembatik: "Ibu Siti Aminah",
      motifUnggulan: "Parang Klasik",
      description:
        "Pembatik legendaris di Kalipucang Wetan. Ahli dalam motif parang klasik dengan pewarna alami dari daun indigo.",
      latitude: -6.9102,
      longitude: 109.7148,
      address: "RT 01 RW 01, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0001",
    },
    {
      id: "poi-002",
      title: "Rumah Ibu Rini",
      category: "UMKM",
      namaPembatik: "Ibu Rini Susanti",
      motifUnggulan: "Truntum",
      description:
        "Mewarisi ilmu batik dari neneknya sejak usia 12 tahun. Spesialis motif truntum dengan sentuhan warna pastel.",
      latitude: -6.9115,
      longitude: 109.7162,
      address: "RT 02 RW 01, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0002",
    },
    {
      id: "poi-003",
      title: "Rumah Ibu Tini",
      category: "UMKM",
      namaPembatik: "Ibu Tini Wulandari",
      motifUnggulan: "Kawung",
      description:
        "Pembatik dengan jiwa seni yang tinggi. Motif kawungnya dihiasi variasi bunga lokal yang unik.",
      latitude: -6.9098,
      longitude: 109.7135,
      address: "RT 03 RW 01, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0003",
    },
    {
      id: "poi-004",
      title: "Rumah Ibu Parni",
      category: "UMKM",
      namaPembatik: "Ibu Parni Lestari",
      motifUnggulan: "Sido Mukti",
      description:
        "Salah satu pembatik tertua di desa. Motif sido muktinya menjadi favorit para pembeli dari luar kota.",
      latitude: -6.9123,
      longitude: 109.7155,
      address: "RT 04 RW 01, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0004",
    },
    {
      id: "poi-005",
      title: "Rumah Ibu Sutini",
      category: "UMKM",
      namaPembatik: "Ibu Sutini Rahayu",
      motifUnggulan: "Mega Mendung",
      description:
        "Terkenal dengan motif mega mendung yang dibuat dengan teknik canting halus. Karyanya sering dipamerkan di event budaya.",
      latitude: -6.9108,
      longitude: 109.7170,
      address: "RT 05 RW 01, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0005",
    },
    {
      id: "poi-006",
      title: "Rumah Ibu Marni",
      category: "UMKM",
      namaPembatik: "Ibu Marni Kartika",
      motifUnggulan: "Parang Rusak",
      description:
        "Pembatik inovatif yang mengembangkan motif parang rusak dengan kombinasi warna modern.",
      latitude: -6.9130,
      longitude: 109.7142,
      address: "RT 01 RW 02, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0006",
    },
    {
      id: "poi-007",
      title: "Rumah Ibu Sumi",
      category: "UMKM",
      namaPembatik: "Ibu Sumi Handayani",
      motifUnggulan: "Ceplok",
      description:
        "Ahli motif ceplok geometris. Setiap kainnya memiliki pola yang simetris sempurna.",
      latitude: -6.9110,
      longitude: 109.7125,
      address: "RT 02 RW 02, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0007",
    },
    {
      id: "poi-008",
      title: "Rumah Ibu Yati",
      category: "UMKM",
      namaPembatik: "Ibu Yati Sulistyowati",
      motifUnggulan: "Nitik",
      description:
        "Melestarikan motif nitik yang terinspirasi dari anyaman tikar. Pewarnanya menggunakan bahan alami dari kulit kayu.",
      latitude: -6.9142,
      longitude: 109.7168,
      address: "RT 03 RW 02, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0008",
    },
    {
      id: "poi-009",
      title: "Rumah Ibu Tari",
      category: "UMKM",
      namaPembatik: "Ibu Tari Indrawati",
      motifUnggulan: "Lereng",
      description:
        "Motif lereng khasnya selalu dihiasi unsur flora lokal pesisir utara Jawa Tengah.",
      latitude: -6.9095,
      longitude: 109.7158,
      address: "RT 04 RW 02, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0009",
    },
    {
      id: "poi-010",
      title: "Rumah Ibu Kasmini",
      category: "UMKM",
      namaPembatik: "Ibu Kasmini Setyorini",
      motifUnggulan: "Sekar Jagad",
      description:
        "Membuat motif sekar jagad yang kompleks. Setiap kain membutuhkan waktu 3 bulan untuk diselesaikan.",
      latitude: -6.9128,
      longitude: 109.7175,
      address: "RT 05 RW 02, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0010",
    },
    {
      id: "poi-011",
      title: "Rumah Ibu Ngatini",
      category: "UMKM",
      namaPembatik: "Ibu Ngatini Mulyani",
      motifUnggulan: "Buketan",
      description:
        "Pembatik dengan gaya buketan yang penuh warna. Karyanya sering dipesan untuk kebutuhan pernikahan.",
      latitude: -6.9100,
      longitude: 109.7182,
      address: "RT 01 RW 01, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0011",
    },
    {
      id: "poi-012",
      title: "Rumah Ibu Sanah",
      category: "UMKM",
      namaPembatik: "Ibu Sanah Wijayanti",
      motifUnggulan: "Gurda",
      description:
        "Satu-satunya pembatik di desa yang mahir motif gurda. Karyanya menjadi warisan keluarga yang turun-temurun.",
      latitude: -6.9135,
      longitude: 109.7130,
      address: "RT 02 RW 01, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0012",
    },
    {
      id: "poi-013",
      title: "Rumah Ibu Maryati",
      category: "UMKM",
      namaPembatik: "Ibu Maryati Ningsih",
      motifUnggulan: "Tambal",
      description:
        "Menciptakan motif tambal yang artistik. Setiap bagian kainnya seperti puzzle yang saling melengkapi.",
      latitude: -6.9118,
      longitude: 109.7185,
      address: "RT 03 RW 01, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0013",
    },
    {
      id: "poi-014",
      title: "Rumah Ibu Warsi",
      category: "UMKM",
      namaPembatik: "Ibu Warsi Purnamasari",
      motifUnggulan: "Udan Liris",
      description:
        "Ahli motif udan liris yang indah. Garis-garisnya menggambarkan butiran hujan yang turun merata.",
      latitude: -6.9088,
      longitude: 109.7165,
      address: "RT 04 RW 01, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0014",
    },
    {
      id: "poi-015",
      title: "Rumah Ibu Sukini",
      category: "UMKM",
      namaPembatik: "Ibu Sukini Damayanti",
      motifUnggulan: "Priyangan",
      description:
        "Mengembangkan motif priyangan dengan sentuhan kontemporer. Dicari kolektor batik dari berbagai kota besar.",
      latitude: -6.9145,
      longitude: 109.7150,
      address: "RT 05 RW 01, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0015",
    },
    {
      id: "poi-016",
      title: "Rumah Ibu Ponijah",
      category: "UMKM",
      namaPembatik: "Ibu Ponijah Sunarsih",
      motifUnggulan: "Pati Wetan",
      description:
        "Motif pati wetan khas Batang yang dibuatnya selalu memiliki ciri khas garis tepi yang tegas.",
      latitude: -6.9120,
      longitude: 109.7120,
      address: "RT 01 RW 02, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0016",
    },
    {
      id: "poi-017",
      title: "Rumah Ibu Saminah",
      category: "UMKM",
      namaPembatik: "Ibu Saminah Nurhidayah",
      motifUnggulan: "Grompol",
      description:
        "Pembatik motif grompol yang penuh makna filosofis. Setiap motifnya melambangkan kebersamaan.",
      latitude: -6.9092,
      longitude: 109.7190,
      address: "RT 02 RW 02, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0017",
    },
    {
      id: "poi-018",
      title: "Rumah Ibu Rasmini",
      category: "UMKM",
      namaPembatik: "Ibu Rasmini Hartinah",
      motifUnggulan: "Jlamprang",
      description:
        "Mengkreasikan motif jlamprang dengan variasi warna cerah. Karyanya populer di kalangan wisatawan.",
      latitude: -6.9150,
      longitude: 109.7170,
      address: "RT 03 RW 02, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0018",
    },
    {
      id: "poi-019",
      title: "Rumah Ibu Narsih",
      category: "UMKM",
      namaPembatik: "Ibu Narsih Pawestri",
      motifUnggulan: "Tambal Parang",
      description:
        "Inovatif menggabungkan motif tambal dan parang dalam satu karya. Hasilnya unik dan bernilai seni tinggi.",
      latitude: -6.9105,
      longitude: 109.7200,
      address: "RT 04 RW 02, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0019",
    },
    {
      id: "poi-020",
      title: "Rumah Ibu Pardi",
      category: "UMKM",
      namaPembatik: "Ibu Pardi Suryani",
      motifUnggulan: "Batik Pesisir",
      description:
        "Pembatik pesisir autentik. Motifnya terinspirasi dari kehidupan nelayan dan alam laut sekitar.",
      latitude: -6.9138,
      longitude: 109.7195,
      address: "RT 05 RW 02, Kalipucang Wetan, Kec. Batang",
      contact: "0812-3456-0020",
    },
  ];

  for (const poi of pois) {
    const result = await prisma.pointOfInterest.upsert({
      where: { id: poi.id },
      update: {},
      create: poi,
    });
    console.log(`✓ ${result.title} — ${result.namaPembatik}`);
  }

  console.log(`\n✓ ${pois.length} rumah ibu pembatik berhasil di-seed`);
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
