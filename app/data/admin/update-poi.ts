import { db } from "@/lib/db";

interface UpdatePoiInput {
  title?: string;
  category?: string;
  description?: string | null;
  latitude?: number;
  longitude?: number;
  imageUrl?: string | null;
  address?: string | null;
  contact?: string | null;
  namaPembatik?: string | null;
  motifUnggulan?: string | null;
  statusAktif?: boolean;
}

export async function updatePoi(id: string, data: UpdatePoiInput) {
  const poi = await db.pointOfInterest.update({
    where: { id },
    data,
  });

  return poi;
}
