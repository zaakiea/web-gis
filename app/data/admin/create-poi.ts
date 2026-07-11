import { db } from "@/lib/db";

interface CreatePoiInput {
  title: string;
  category: string;
  description?: string | null;
  latitude: number;
  longitude: number;
  imageUrl?: string | null;
  address?: string | null;
  contact?: string | null;
  namaPembatik?: string | null;
  motifUnggulan?: string | null;
  statusAktif?: boolean;
}

export async function createPoi(data: CreatePoiInput) {
  const poi = await db.pointOfInterest.create({ data });
  return poi;
}
