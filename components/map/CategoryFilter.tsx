"use client";

import { Filter, MapPin, Store, Landmark, Trees, GraduationCap, Building2 } from "lucide-react";
import { cn } from "@/lib/cn";

const CATEGORIES = [
  { name: "UMKM", color: "#2563eb", icon: Store },
  { name: "Sejarah", color: "#dc2626", icon: Landmark },
  { name: "Fasilitas Publik", color: "#16a34a", icon: Building2 },
  { name: "Wisata", color: "#9333ea", icon: Trees },
  { name: "Pendidikan", color: "#ea580c", icon: GraduationCap },
];

interface CategoryFilterProps {
  selectedCategories: string[];
  onToggle: (category: string) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
  counts?: Record<string, number>;
}

export default function CategoryFilter({
  selectedCategories,
  onToggle,
  onSelectAll,
  onClearAll,
  counts = {},
}: CategoryFilterProps) {
  const allSelected = selectedCategories.length === CATEGORIES.length;

  return (
    <div className="rounded-lg border bg-white p-4 shadow-lg">
      <div className="mb-3 flex items-center gap-2">
        <Filter className="h-4 w-4 text-gray-600" />
        <h3 className="text-sm font-semibold text-gray-900">Filter Kategori</h3>
      </div>

      <div className="mb-3 flex gap-2">
        <button
          onClick={onSelectAll}
          className={cn(
            "rounded px-2 py-1 text-xs font-medium transition-colors",
            allSelected
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          )}
        >
          Semua
        </button>
        <button
          onClick={onClearAll}
          className={cn(
            "rounded px-2 py-1 text-xs font-medium transition-colors",
            selectedCategories.length === 0
              ? "bg-red-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          )}
        >
          Hapus
        </button>
      </div>

      <div className="space-y-1">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategories.includes(cat.name);
          const Icon = cat.icon;
          const count = counts[cat.name] || 0;

          return (
            <button
              key={cat.name}
              onClick={() => onToggle(cat.name)}
              className={cn(
                "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors",
                isSelected
                  ? "bg-gray-100 font-medium text-gray-900"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              )}
            >
              <span
                className={cn(
                  "flex h-5 w-5 items-center justify-center rounded",
                  isSelected ? "text-white" : "text-white opacity-50"
                )}
                style={{ backgroundColor: isSelected ? cat.color : "#9ca3af" }}
              >
                <Icon className="h-3 w-3" />
              </span>
              <span className="flex-1">{cat.name}</span>
              <span className="text-xs text-gray-400">{count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
