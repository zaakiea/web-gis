"use client";

import { useState, useCallback, useMemo } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { Plus, Loader2, RefreshCw, MapPin, Filter, Search, ChevronLeft, ChevronRight, X } from "lucide-react";
import { toast } from "sonner";
import PoiForm from "./PoiForm";
import PoiTable from "./PoiTable";
import GeoJsonExport from "./GeoJsonExport";
import GeoJsonImport from "./GeoJsonImport";
import CategoryFilter from "@/components/map/CategoryFilter";
import BoundaryFilter from "@/components/map/BoundaryFilter";
import SearchBox from "@/components/map/SearchBox";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { cn } from "@/lib/cn";

const AdminMap = dynamic(() => import("@/components/map/AdminMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-lg bg-gray-100">
      <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
    </div>
  ),
});

const BoundaryLayer = dynamic(() => import("@/components/map/BoundaryLayer"), {
  ssr: false,
});

const MapFlyTo = dynamic(() => import("@/components/map/MapFlyTo"), {
  ssr: false,
});

interface SearchResult {
  id: string;
  title: string;
  category: string;
  description: string | null;
  latitude: number;
  longitude: number;
  namaPembatik?: string | null;
  address?: string | null;
  imageUrl?: string | null;
  contact?: string | null;
  motifUnggulan?: string | null;
  statusAktif?: boolean;
}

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
  namaPembatik: string | null;
  motifUnggulan: string | null;
  statusAktif: boolean;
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
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<Poi[]>([]);
  const [activeSearchId, setActiveSearchId] = useState<string | null>(null);

  // Confirmation modal state
  const [confirmModal, setConfirmModal] = useState<{
    open: boolean;
    poi: Poi | null;
  }>({ open: false, poi: null });

  // Filter states
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "UMKM",
    "Sejarah",
    "Fasilitas Publik",
    "Wisata",
    "Pendidikan",
  ]);
  const [showDesa, setShowDesa] = useState(true);
  const [showRw, setShowRw] = useState(false);
  const [showRt, setShowRt] = useState(false);

  // Pagination states for table
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const filteredPois = useMemo(() => {
    return pois.filter((poi) => selectedCategories.includes(poi.category));
  }, [pois, selectedCategories]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    pois.forEach((poi) => {
      counts[poi.category] = (counts[poi.category] || 0) + 1;
    });
    return counts;
  }, [pois]);

  // Pagination logic
  const totalPages = Math.ceil(pois.length / itemsPerPage);
  const paginatedPois = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return pois.slice(start, start + itemsPerPage);
  }, [pois, currentPage]);

  const refreshPois = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/poi");
      const json = await res.json();
      if (json.success) {
        setPois(json.data);
        toast.success("Data berhasil diperbarui");
      } else {
        toast.error("Gagal memperbarui data");
      }
    } catch {
      toast.error("Terjadi kesalahan saat memperbarui data");
    } finally {
      setRefreshing(false);
    }
  }, []);

  const handleToggleCategory = useCallback((category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  }, []);

  const handleSelectAllCategories = useCallback(() => {
    setSelectedCategories(["UMKM", "Sejarah", "Fasilitas Publik", "Wisata", "Pendidikan"]);
  }, []);

  const handleClearAllCategories = useCallback(() => {
    setSelectedCategories([]);
  }, []);

  const [flyToTarget, setFlyToTarget] = useState<{ lat: number; lng: number; zoom: number } | null>(null);
  const [openPopupId, setOpenPopupId] = useState<string | null>(null);

  const handleSearchSelect = useCallback((poi: SearchResult) => {
    // Fly to location on map + auto-open popup (sama seperti peta user)
    setFlyToTarget({ lat: poi.latitude, lng: poi.longitude, zoom: 17 });
    setActiveSearchId(poi.id);
    setOpenPopupId(poi.id);
  }, []);

  const handleSearchResultsChange = useCallback((results: Poi[]) => {
    setSearchResults(results);
    setActiveSearchId(null);
    setOpenPopupId(null);
  }, []);

  const handleClearSearch = useCallback(() => {
    setSearchResults([]);
    setActiveSearchId(null);
    setFlyToTarget(null);
    setOpenPopupId(null);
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
    setConfirmModal({ open: true, poi });
  }

  function executeDelete() {
    const poi = confirmModal.poi;
    if (!poi) return;

    fetch(`/api/poi/${poi.id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          setPois((prev) => prev.filter((p) => p.id !== poi.id));
          toast.success(`POI "${poi.title}" berhasil dihapus`);
        } else {
          toast.error(json.error || "Gagal menghapus POI");
        }
      })
      .catch(() => {
        toast.error("Terjadi kesalahan saat menghapus POI");
      })
      .finally(() => {
        setConfirmModal({ open: false, poi: null });
      });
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
    namaPembatik: string;
    motifUnggulan: string;
    statusAktif: boolean;
    id?: string;
  }) {
    const isEdit = formMode === "edit" && data.id;
    const url = isEdit ? `/api/poi/${data.id}` : "/api/poi";
    const method = isEdit ? "PUT" : "POST";

    try {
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
          namaPembatik: data.namaPembatik || null,
          motifUnggulan: data.motifUnggulan || null,
          statusAktif: data.statusAktif,
        }),
      });

      const json = await res.json();
      if (!json.success) throw new Error(json.error);

      await refreshPois();
      toast.success(isEdit ? `POI "${data.title}" berhasil diperbarui` : `POI "${data.title}" berhasil ditambahkan`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Gagal menyimpan POI";
      toast.error(message);
      throw err;
    }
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
              onClick={() => {
                setView("map");
                setSearchOpen(false);
              }}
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
              onClick={() => {
                setView("table");
                setSidebarOpen(false);
              }}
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
        <div className="relative h-[calc(100vh-280px)] min-h-[400px] rounded-lg border shadow-sm">
          <AdminMap
            pois={filteredPois}
            onEdit={handleEdit}
            onDelete={handleDelete}
            showDesa={showDesa}
            showRw={showRw}
            showRt={showRt}
            highlightId={activeSearchId}
            flyToTarget={flyToTarget}
            openPopupId={openPopupId}
          />

          {/* Search Button */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="absolute right-3 top-16 z-[1000] rounded-lg bg-white p-2 shadow-lg hover:bg-gray-50"
          >
            <Search className="h-5 w-5 text-gray-700" />
          </button>

          {/* Search Panel (sama seperti peta user) */}
          <div
            className={cn(
              "absolute right-3 top-28 z-[1000] w-80 space-y-3 transition-all duration-200",
              searchOpen ? "opacity-100" : "pointer-events-none opacity-0"
            )}
          >
            <div className="rounded-lg border bg-white p-4 shadow-lg">
              <SearchBox 
                pois={pois} 
                onSelect={handleSearchSelect}
                onResultsChange={handleSearchResultsChange}
                placeholder="Cari POI..."
              />
              
              {/* Search Results List */}
              {searchResults.length > 0 && (
                <div className="mt-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">
                      {searchResults.length} hasil ditemukan
                    </span>
                    <button
                      onClick={handleClearSearch}
                      className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800"
                    >
                      <X className="h-3 w-3" />
                      Tampilkan semua
                    </button>
                  </div>
                  <div className="max-h-60 overflow-y-auto rounded-md border border-gray-200 bg-gray-50">
                    {searchResults.map((poi) => (
                      <button
                        key={poi.id}
                        onClick={() => handleSearchSelect(poi)}
                        className={cn(
                          "w-full border-b border-gray-200 px-4 py-3 text-left text-sm transition-colors last:border-b-0",
                          activeSearchId === poi.id
                            ? "bg-blue-50"
                            : "hover:bg-white"
                        )}
                      >
                        <div className="font-medium text-gray-900">{poi.title}</div>
                        <div className="text-xs text-gray-500">
                          {poi.namaPembatik && poi.motifUnggulan
                            ? `${poi.namaPembatik} · ${poi.motifUnggulan}`
                            : poi.namaPembatik || poi.motifUnggulan || poi.category}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="absolute left-3 top-16 z-[1000] rounded-lg bg-white p-2 shadow-lg hover:bg-gray-50"
          >
            <Filter className="h-5 w-5 text-gray-700" />
          </button>

          {/* Filter Panel */}
          <div
            className={cn(
              "absolute left-14 top-16 z-[1000] w-64 space-y-3 transition-all duration-200",
              sidebarOpen ? "opacity-100" : "pointer-events-none opacity-0"
            )}
          >
            <CategoryFilter
              selectedCategories={selectedCategories}
              onToggle={handleToggleCategory}
              onSelectAll={handleSelectAllCategories}
              onClearAll={handleClearAllCategories}
              counts={categoryCounts}
            />
            <BoundaryFilter
              showDesa={showDesa}
              showRw={showRw}
              showRt={showRt}
              onToggleDesa={() => setShowDesa(!showDesa)}
              onToggleRw={() => setShowRw(!showRw)}
              onToggleRt={() => setShowRt(!showRt)}
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <PoiTable
            pois={paginatedPois}
            onEdit={handleEdit}
            onDelete={handleDelete}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
          />

          {/* Pagination Controls */}
          <div className="flex items-center justify-between rounded-lg border bg-white p-3 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">
                Tampilkan
              </span>
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="rounded-md border border-gray-300 px-2 py-1 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
              <span className="text-sm text-gray-600">
                per halaman
              </span>
            </div>

            <div className="text-sm text-gray-600">
              Halaman {currentPage} dari {totalPages || 1}
            </div>

            <div className="flex gap-1">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage <= 1}
                className="flex items-center rounded-md border bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages || 1, p + 1))}
                disabled={currentPage >= totalPages}
                className="flex items-center rounded-md border bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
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

      <ConfirmModal
        isOpen={confirmModal.open}
        title="Konfirmasi Hapus"
        message={confirmModal.poi ? `Apakah Anda yakin ingin menghapus POI "${confirmModal.poi.title}"? Tindakan ini tidak dapat dibatalkan.` : ""}
        confirmLabel="Hapus"
        cancelLabel="Batal"
        variant="danger"
        onConfirm={executeDelete}
        onCancel={() => setConfirmModal({ open: false, poi: null })}
      />
    </div>
  );
}
