import { db } from "@/lib/db";

interface CreatePoiInput {
  title: string;
  category: string;
  description?: string;
  latitude: number;
  longitude: number;
  imageUrl?: string;
  address?: string;
  contact?: string;
}

export async function createPoi(data: CreatePoiInput) {
  const poi = await db.pointOfInterest.create({ data });
  return poi;
}
