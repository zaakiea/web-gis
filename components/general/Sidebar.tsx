"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Map } from "lucide-react";
import { cn } from "@/lib/cn";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 flex-col border-r bg-white">
      <div className="border-b px-6 py-5">
        <h2 className="text-xl font-bold text-gray-900">SIBATIK-GIS</h2>
        <p className="text-xs text-gray-500">Panel Administrasi</p>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        <Link
          href="/admin/peta"
          className={cn(
            "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
            pathname === "/admin/peta"
              ? "bg-blue-50 text-blue-700"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          )}
        >
          <Map className="h-5 w-5" />
          GIS Manager
        </Link>
      </nav>
    </aside>
  );
}
