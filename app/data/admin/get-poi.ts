import { db } from "@/lib/db";

export async function getPoi(id: string) {
  const poi = await db.pointOfInterest.findUnique({
    where: { id },
    include: { products: true, qrCodes: true },
  });

  return poi;
}
