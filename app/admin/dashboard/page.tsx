import { getCashflowSummary } from "@/app/data/admin/get-cashflow-summary";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

export const dynamic = "force-dynamic";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
}

export default async function DashboardPage() {
  const { totalIn, totalOut, balance } = await getCashflowSummary();

  const cards = [
    {
      title: "Total Cash In",
      value: totalIn,
      icon: TrendingUp,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Total Cash Out",
      value: totalOut,
      icon: TrendingDown,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      title: "Saldo",
      value: balance,
      icon: Wallet,
      color: balance >= 0 ? "text-blue-600" : "text-red-600",
      bg: balance >= 0 ? "bg-blue-50" : "bg-red-50",
    },
  ];

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-gray-900">Dashboard</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-lg border bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {card.title}
                </p>
                <p className={`mt-1 text-2xl font-bold ${card.color}`}>
                  {formatCurrency(card.value)}
                </p>
              </div>
              <div className={`rounded-full p-3 ${card.bg}`}>
                <card.icon className={`h-6 w-6 ${card.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
