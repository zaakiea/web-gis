"use client";

import { Upload, Loader2, FileText } from "lucide-react";
import { useState, useRef } from "react";
import { toast } from "sonner";

interface GeoJsonImportProps {
  onImportComplete?: () => void;
}

export default function GeoJsonImport({ onImportComplete }: GeoJsonImportProps) {
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setLoading(true);

    try {
      const text = await file.text();
      const geojson = JSON.parse(text);

      if (geojson.type !== "FeatureCollection") {
        toast.error("File harus berformat GeoJSON FeatureCollection");
        setLoading(false);
        return;
      }

      const features = geojson.features || [];
      let imported = 0;

      for (const feature of features) {
        if (feature.type !== "Feature" || feature.geometry?.type !== "Point") {
          continue;
        }

        const [longitude, latitude] = feature.geometry.coordinates;
        const props = feature.properties || {};

        await fetch("/api/poi", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: props.title || "POI Import",
            category: props.category || "UMKM",
            description: props.description || null,
            latitude,
            longitude,
            imageUrl: props.imageUrl || null,
            address: props.address || null,
            contact: props.contact || null,
          }),
        });

        imported++;
      }

      toast.success(`Berhasil mengimpor ${imported} POI`);
      onImportComplete?.();
      setFileName(null);
      if (fileRef.current) fileRef.current.value = "";
    } catch (error) {
      console.error("Import error:", error);
      toast.error("Gagal mengimpor GeoJSON. Pastikan format file benar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <input
        ref={fileRef}
        type="file"
        accept=".geojson,.json"
        onChange={handleImport}
        className="hidden"
        id="geojson-import"
      />
      <label
        htmlFor="geojson-import"
        className="flex cursor-pointer items-center gap-2 rounded-md border border-blue-300 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : fileName ? (
          <FileText className="h-4 w-4" />
        ) : (
          <Upload className="h-4 w-4" />
        )}
        {fileName ? `Mengimpor: ${fileName}` : "Import GeoJSON"}
      </label>
    </div>
  );
}
