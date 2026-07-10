import { db } from "@/lib/db";

export async function getCashflowSummary() {
  const cashIns = await db.cashflow.aggregate({
    where: { type: "IN" },
    _sum: { amount: true },
  });

  const cashOuts = await db.cashflow.aggregate({
    where: { type: "OUT" },
    _sum: { amount: true },
  });

  const totalIn = Number(cashIns._sum.amount ?? 0);
  const totalOut = Number(cashOuts._sum.amount ?? 0);
  const balance = totalIn - totalOut;

  return { totalIn, totalOut, balance };
}
