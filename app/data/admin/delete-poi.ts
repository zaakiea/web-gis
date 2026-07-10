import { db } from "@/lib/db";

export async function deletePoi(id: string) {
  await db.pointOfInterest.delete({ where: { id } });
}
