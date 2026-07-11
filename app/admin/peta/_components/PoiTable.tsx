"use client";

import { useState, useMemo } from "react";
import { Pencil, Trash2, MapPin, Search, X, SlidersHorizontal, Check } from "lucide-react";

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

interface PoiTableProps {
  pois: Poi[];
  onEdit: (poi: Poi) => void;
  onDelete: (poi: Poi) => void;
  currentPage?: number;
  itemsPerPage?: number;
}

const CATEGORY_OPTIONS = ["UMKM", "Sejarah", "Fasilitas Publik", "Wisata", "Pendidikan"];

const CATEGORY_LABELS: Record<string, string> = {
  UMKM: "UMKM",
  Sejarah: "Sejarah",
  "Fasilitas Publik": "Fasilitas Publik",
  Wisata: "Wisata",
  Pendidikan: "Pendidikan",
};

const CATEGORY_BADGES: Record<string, string> = {
  UMKM: "bg-blue-100 text-blue-700",
  Sejarah: "bg-red-100 text-red-700",
  "Fasilitas Publik": "bg-green-100 text-green-700",
  Wisata: "bg-purple-100 text-purple-700",
  Pendidikan: "bg-amber-100 text-amber-700",
};

export default function PoiTable({ pois, onEdit, onDelete, currentPage = 1, itemsPerPage = 10 }: PoiTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(CATEGORY_OPTIONS);
  const [filterOpen, setFilterOpen] = useState(false);

  // Filter by category first, then by title search
  const filteredPois = useMemo(() => {
    let result = pois.filter((poi) => selectedCategories.includes(poi.category));
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter((poi) =>
        poi.title.toLowerCase().includes(query)
      );
    }
    
    return result;
  }, [pois, searchQuery, selectedCategories]);

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const selectAllCategories = () => setSelectedCategories(CATEGORY_OPTIONS);
  const clearAllCategories = () => setSelectedCategories([]);

  if (pois.length === 0) {
    return (
      <div className="rounded-lg border border-dashed bg-white p-8 text-center">
        <MapPin className="mx-auto h-10 w-10 text-gray-300" />
        <p className="mt-2 text-sm text-gray-500">Belum ada data POI</p>
        <p className="text-xs text-gray-400">Klik peta atau tombol &quot;Tambah&quot; untuk menambahkan POI baru</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Search Bar + Filter */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul POI..."
            className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-10 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {searchQuery && (
            <button
              onClick={handleClearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        
        {/* Filter Button */}
        <div className="relative">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={`shrink-0 rounded-lg border px-3 py-2 shadow-sm transition-colors ${
              filterOpen || selectedCategories.length < CATEGORY_OPTIONS.length
                ? "border-blue-500 bg-blue-50 text-blue-600"
                : "border-gray-300 bg-white text-gray-500 hover:bg-gray-50"
            }`}
            title="Filter Kategori"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
          
          {/* Filter Dropdown */}
          {filterOpen && (
            <div className="absolute right-0 top-full z-50 mt-1 w-64 rounded-lg border bg-white p-3 shadow-lg">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Filter Kategori</span>
                <div className="flex gap-2">
                  <button
                    onClick={selectAllCategories}
                    className="text-xs text-blue-600 hover:text-blue-800"
                  >
                    Semua
                  </button>
                  <button
                    onClick={clearAllCategories}
                    className="text-xs text-gray-500 hover:text-gray-700"
                  >
                    Kosongkan
                  </button>
                </div>
              </div>
              <div className="space-y-1">
                {CATEGORY_OPTIONS.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors ${
                      selectedCategories.includes(cat)
                        ? "bg-blue-50 text-blue-700"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border text-xs ${
                      selectedCategories.includes(cat) ? 'border-blue-500 bg-blue-500 text-white' : 'border-gray-300'
                    }`}>
                      {selectedCategories.includes(cat) && <Check className="h-3 w-3" />}
                    </span>
                    {CATEGORY_LABELS[cat]}
                  </button>
                ))}
              </div>
              <div className="mt-2 border-t pt-2 text-xs text-gray-500">
                {selectedCategories.length} dari {CATEGORY_OPTIONS.length} kategori dipilih
              </div>
            </div>
          )}
        </div>

        {(searchQuery || selectedCategories.length < CATEGORY_OPTIONS.length) && (
          <span className="text-sm text-gray-500">
            {filteredPois.length} hasil
          </span>
        )}
      </div>

      <div className="overflow-hidden rounded-lg border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-gray-50 text-xs font-medium uppercase text-gray-500">
              <tr>
                <th className="px-4 py-3">No</th>
                <th className="px-4 py-3">Judul / Pembatik</th>
                <th className="px-4 py-3">Kategori</th>
                <th className="px-4 py-3">Motif</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Latitude</th>
                <th className="px-4 py-3">Longitude</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredPois.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-sm text-gray-500">
                    {searchQuery ? (
                      <>Tidak ada hasil untuk &quot;{searchQuery}&quot;</>
                    ) : (
                      "Tidak ada data dalam kategori yang dipilih"
                    )}
                  </td>
                </tr>
              ) : (
                filteredPois.map((poi, index) => (
                  <tr key={poi.id} className={poi.statusAktif ? "" : "bg-gray-50"}>
                    <td className="px-4 py-3 text-gray-500">{(currentPage - 1) * itemsPerPage + index + 1}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{poi.title}</div>
                      {poi.namaPembatik && (
                        <div className="mt-0.5 text-xs text-gray-600">{poi.namaPembatik}</div>
                      )}
                      {poi.description && (
                        <div className="mt-0.5 text-xs text-gray-500 line-clamp-1">
                          {poi.description}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                          CATEGORY_BADGES[poi.category] || "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {poi.category}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {poi.motifUnggulan && (
                        <div className="text-xs text-gray-600">{poi.motifUnggulan}</div>
                      )}
                      {!poi.motifUnggulan && (
                        <span className="text-xs text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                        poi.statusAktif ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                      }`}>
                        {poi.statusAktif ? "Aktif" : "Nonaktif"}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-600">
                      {poi.latitude.toFixed(6)}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-600">
                      {poi.longitude.toFixed(6)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => onEdit(poi)}
                          className="rounded p-1.5 text-gray-400 hover:bg-blue-50 hover:text-blue-600"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => onDelete(poi)}
                          className="rounded p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
                          title="Hapus"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
