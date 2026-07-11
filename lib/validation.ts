import { z } from "zod";

export const poiSchema = z.object({
  title: z.string().min(1, "Judul wajib diisi"),
  category: z.string().min(1, "Kategori wajib diisi"),
  description: z.string().optional().nullable(),
  latitude: z.number({ message: "Latitude harus berupa angka" }),
  longitude: z.number({ message: "Longitude harus berupa angka" }),
  imageUrl: z.string().optional().nullable(),
  address: z.string().optional().nullable(),
  contact: z.string().optional().nullable(),
  namaPembatik: z.string().optional().nullable(),
  motifUnggulan: z.string().optional().nullable(),
  statusAktif: z.boolean().optional().default(true),
});

export type POIInput = z.infer<typeof poiSchema>;
