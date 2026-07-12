import { db } from "@/lib/db";

export async function getPois() {
  return db.pointOfInterest.findMany({
    where: { statusAktif: true },
    orderBy: { title: "asc" },
  });
}

export async function getPoiById(id: string) {
  return db.pointOfInterest.findUnique({
    where: { id },
  });
}
