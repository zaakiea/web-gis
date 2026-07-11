import { db } from "@/lib/db";

export async function getPois() {
  const pois = await db.pointOfInterest.findMany({
    orderBy: { title: "asc" },
  });

  return pois;
}
