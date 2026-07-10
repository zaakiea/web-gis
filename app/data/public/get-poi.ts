import { db } from "@/lib/db";

export async function getPOIs() {
  return db.pointOfInterest.findMany({
    include: { products: true },
    orderBy: { title: "asc" },
  });
}

export async function getPOIById(id: string) {
  return db.pointOfInterest.findUnique({
    where: { id },
    include: { products: true },
  });
}
