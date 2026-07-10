import { db } from "@/lib/db";

interface UpdatePoiInput {
  title?: string;
  category?: string;
  description?: string;
  latitude?: number;
  longitude?: number;
  imageUrl?: string;
  address?: string;
  contact?: string;
}

export async function updatePoi(id: string, data: UpdatePoiInput) {
  const poi = await db.pointOfInterest.update({
    where: { id },
    data,
  });

  return poi;
}
