"use client";

import { Download, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function GeoJsonExport() {
  const [loading, setLoading] = useState(false);

  async function handleExport() {
    setLoading(true);
    try {
      const res = await fetch("/api/poi/geojson");
      if (!res.ok) throw new Error("Gagal mengunduh GeoJSON");

      const geojson = await res.json();
      const blob = new Blob([JSON.stringify(geojson, null, 2)], {
        type: "application/geo+json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sibatik-poi-${new Date().toISOString().split("T")[0]}.geojson`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("GeoJSON berhasil diunduh");
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Gagal mengunduh GeoJSON");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleExport}
      disabled={loading}
      className="flex items-center gap-2 rounded-md border border-green-300 bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100 disabled:opacity-50"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Download className="h-4 w-4" />
      )}
      Export GeoJSON
    </button>
  );
}
