"use client";

import { useState, useCallback } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { Plus, Loader2, RefreshCw, MapPin } from "lucide-react";
import PoiForm from "./PoiForm";
import PoiTable from "./PoiTable";
import GeoJsonExport from "./GeoJsonExport";
import GeoJsonImport from "./GeoJsonImport";

const AdminMap = dynamic(() => import("@/components/map/AdminMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-lg bg-gray-100">
      <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
    </div>
  ),
});

interface Poi {
  id: string;
  title: string;
  category: string;
  description: string | null;
  latitude: number;
  longitude: number;
  imageUrl: string | null;
  address: string | null;
  contact: string | null;
  _count?: { products: number; qrCodes: number };
}

interface PetaManagerProps {
  pois: Poi[];
}

export default function PetaManager({ pois: initialPois }: PetaManagerProps) {
  const [pois, setPois] = useState<Poi[]>(initialPois);
  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<"add" | "edit">("add");
  const [selectedPoi, setSelectedPoi] = useState<Poi | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [view, setView] = useState<"map" | "table">("map");

  const refreshPois = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/poi");
      const json = await res.json();
      if (json.success) setPois(json.data);
    } catch {
      // silent
    } finally {
      setRefreshing(false);
    }
  }, []);

  function handleAdd() {
    setFormMode("add");
    setSelectedPoi(null);
    setFormOpen(true);
  }

  function handleEdit(poi: Poi) {
    setFormMode("edit");
    setSelectedPoi(poi);
    setFormOpen(true);
  }

  function handleDelete(poi: Poi) {
    if (!confirm(`Hapus POI "${poi.title}"?`)) return;

    fetch(`/api/poi/${poi.id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          setPois((prev) => prev.filter((p) => p.id !== poi.id));
        }
      })
      .catch(() => {});
  }

  async function handleSave(data: {
    title: string;
    category: string;
    description: string;
    latitude: string;
    longitude: string;
    imageUrl: string;
    address: string;
    contact: string;
    id?: string;
  }) {
    const isEdit = formMode === "edit" && data.id;
    const url = isEdit ? `/api/poi/${data.id}` : "/api/poi";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: data.title,
        category: data.category,
        description: data.description || null,
        latitude: parseFloat(data.latitude),
        longitude: parseFloat(data.longitude),
        imageUrl: data.imageUrl || null,
        address: data.address || null,
        contact: data.contact || null,
      }),
    });

    const json = await res.json();
    if (!json.success) throw new Error(json.error);

    await refreshPois();
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">GIS Manager</h2>
          <p className="mt-1 text-sm text-gray-500">
            Kelola Point of Interest — Kecamatan Batang
          </p>
        </div>
        <div className="flex items-center gap-2">
          <GeoJsonExport />
          <GeoJsonImport onImportComplete={refreshPois} />
          <div className="flex rounded-md border bg-white">
            <button
              onClick={() => setView("map")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium ${
                view === "map"
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <MapPin className="h-3.5 w-3.5" />
              Peta
            </button>
            <button
              onClick={() => setView("table")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium ${
                view === "table"
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              Tabel
            </button>
          </div>
          <button
            onClick={refreshPois}
            disabled={refreshing}
            className="flex items-center gap-1.5 rounded-md border bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <button
            onClick={() => handleAdd()}
            className="flex items-center gap-1.5 rounded-md bg-blue-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah POI
          </button>
        </div>
      </div>

      {view === "map" ? (
        <div className="h-[calc(100vh-280px)] min-h-[400px] rounded-lg border shadow-sm">
          <AdminMap
            pois={pois}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      ) : (
        <PoiTable pois={pois} onEdit={handleEdit} onDelete={handleDelete} />
      )}

      <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
        <span>Total: {pois.length} POI</span>
        <span>Klik tombol &quot;Tambah POI&quot; untuk menambah POI baru</span>
      </div>

      {formOpen &&
        createPortal(
          <PoiForm
            mode={formMode}
            initialData={selectedPoi || undefined}
            onClose={() => setFormOpen(false)}
            onSave={handleSave}
          />,
          document.body
        )}
    </div>
  );
}
