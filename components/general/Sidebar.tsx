"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Map,
  ShoppingBag,
  Archive,
  QrCode,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/buku-kas", label: "Buku Kas", icon: BookOpen },
  { href: "/admin/peta", label: "GIS Manager", icon: Map },
  { href: "/admin/katalog", label: "Produk", icon: ShoppingBag },
  { href: "/admin/arsip", label: "Arsip", icon: Archive },
  { href: "/admin/qr", label: "QR Manager", icon: QrCode },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 flex-col border-r bg-white">
      <div className="border-b px-6 py-5">
        <h2 className="text-xl font-bold text-gray-900">SIBATIK-GIS</h2>
        <p className="text-xs text-gray-500">Panel Administrasi</p>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
