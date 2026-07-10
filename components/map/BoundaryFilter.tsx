"use client";

import { Layers, Map, SplitSquareHorizontal, Hash } from "lucide-react";
import { cn } from "@/lib/cn";

interface BoundaryFilterProps {
  showDesa: boolean;
  showRw: boolean;
  showRt: boolean;
  onToggleDesa: () => void;
  onToggleRw: () => void;
  onToggleRt: () => void;
}

export default function BoundaryFilter({
  showDesa,
  showRw,
  showRt,
  onToggleDesa,
  onToggleRw,
  onToggleRt,
}: BoundaryFilterProps) {
  const layers = [
    {
      name: "Batas Desa",
      icon: Map,
      color: "#1e40af",
      visible: showDesa,
      onToggle: onToggleDesa,
    },
    {
      name: "Batas RW",
      icon: SplitSquareHorizontal,
      color: "#16a34a",
      visible: showRw,
      onToggle: onToggleRw,
    },
    {
      name: "Batas RT",
      icon: Hash,
      color: "#ea580c",
      visible: showRt,
      onToggle: onToggleRt,
    },
  ];

  return (
    <div className="rounded-lg border bg-white p-4 shadow-lg">
      <div className="mb-3 flex items-center gap-2">
        <Layers className="h-4 w-4 text-gray-600" />
        <h3 className="text-sm font-semibold text-gray-900">Batas Wilayah</h3>
      </div>

      <div className="space-y-1">
        {layers.map((layer) => {
          const Icon = layer.icon;
          return (
            <button
              key={layer.name}
              onClick={layer.onToggle}
              className={cn(
                "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors",
                layer.visible
                  ? "bg-gray-100 font-medium text-gray-900"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              )}
            >
              <span
                className={cn(
                  "flex h-5 w-5 items-center justify-center rounded",
                  layer.visible ? "text-white" : "text-white opacity-50"
                )}
                style={{ backgroundColor: layer.visible ? layer.color : "#9ca3af" }}
              >
                <Icon className="h-3 w-3" />
              </span>
              <span className="flex-1">{layer.name}</span>
              <div
                className={cn(
                  "h-4 w-7 rounded-full transition-colors",
                  layer.visible ? "bg-blue-600" : "bg-gray-300"
                )}
              >
                <div
                  className={cn(
                    "h-4 w-4 rounded-full bg-white shadow transition-transform",
                    layer.visible ? "translate-x-3" : "translate-x-0"
                  )}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
