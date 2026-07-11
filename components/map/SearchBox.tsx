"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Fuse from "fuse.js";
import { Search, X, MapPin, SlidersHorizontal, Check } from "lucide-react";

interface SearchResult {
  id: string;
  title: string;
  category: string;
  description: string | null;
  latitude: number;
  longitude: number;
  namaPembatik: string | null;
  motifUnggulan: string | null;
  address: string | null;
  imageUrl: string | null;
  contact: string | null;
  statusAktif: boolean;
}

interface SearchBoxProps {
  pois: SearchResult[];
  onSelect: (poi: SearchResult) => void;
  onResultsChange?: (results: SearchResult[]) => void;
  placeholder?: string;
  categories?: string[];
  selectedCategories?: string[];
  onCategoryChange?: (categories: string[]) => void;
}

const CATEGORY_OPTIONS = ["UMKM", "Sejarah", "Fasilitas Publik", "Wisata", "Pendidikan"];

const CATEGORY_LABELS: Record<string, string> = {
  UMKM: "UMKM",
  Sejarah: "Sejarah",
  "Fasilitas Publik": "Fasilitas Publik",
  Wisata: "Wisata",
  Pendidikan: "Pendidikan",
};

export default function SearchBox({
  pois,
  onSelect,
  onResultsChange,
  placeholder = "Cari judul POI...",
  categories,
  selectedCategories,
  onCategoryChange,
}: SearchBoxProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [filterOpen, setFilterOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);

  // Use passed categories or all categories
  const activeCategories = selectedCategories ?? categories ?? CATEGORY_OPTIONS;

  // Setup Fuse.js — search by title only
  const fuse = useMemo(() => {
    return new Fuse(pois, {
      keys: [{ name: "title", weight: 1 }],
      threshold: 0.4,
      includeScore: true,
      includeMatches: true,
    });
  }, [pois]);

  // Filter by category first, then search by title
  const categoryFiltered = useMemo(() => {
    return pois.filter((poi) => activeCategories.includes(poi.category));
  }, [pois, activeCategories]);

  // Perform search
  const results = useMemo(() => {
    if (!query.trim()) {
      onResultsChange?.([]);
      return [];
    }
    const searchResults = fuse.search(query).map((r) => r.item);
    // Intersect with category filter
    const filtered = searchResults.filter((poi) => activeCategories.includes(poi.category));
    onResultsChange?.(filtered);
    return filtered;
  }, [query, fuse, activeCategories, onResultsChange]);

  // Click outside to close
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
      if (
        filterRef.current &&
        !filterRef.current.contains(e.target as Node) &&
        !(e.target as HTMLElement).closest("[data-filter-btn]")
      ) {
        setFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation
  function handleKeyDown(e: React.KeyboardEvent) {
    if (!isOpen || results.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((prev) => Math.min(prev + 1, results.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((prev) => Math.max(prev - 1, -1));
        break;
      case "Enter":
        e.preventDefault();
        if (activeIndex >= 0 && activeIndex < results.length) {
          handleSelect(results[activeIndex]);
        } else if (results.length > 0) {
          handleSelect(results[0]);
        }
        break;
      case "Escape":
        setIsOpen(false);
        setFilterOpen(false);
        inputRef.current?.blur();
        break;
    }
  }

  function handleSelect(poi: SearchResult) {
    onSelect(poi);
    setQuery(poi.title);
    setIsOpen(false);
    setActiveIndex(-1);
  }

  function handleClear() {
    setQuery("");
    setIsOpen(false);
    setActiveIndex(-1);
    onResultsChange?.([]);
    inputRef.current?.focus();
  }

  function toggleCategory(cat: string) {
    if (!onCategoryChange) return;
    const next = activeCategories.includes(cat)
      ? activeCategories.filter((c) => c !== cat)
      : [...activeCategories, cat];
    onCategoryChange(next);
  }

  function selectAllCategories() {
    onCategoryChange?.(CATEGORY_OPTIONS);
  }

  function clearAllCategories() {
    onCategoryChange?.([]);
  }

  function highlightMatches(text: string, query: string): React.ReactNode {
    if (!query.trim()) return text;
    const parts = text.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} className="bg-yellow-200 text-gray-900 rounded-sm px-0.5">{part}</mark>
      ) : (
        part
      )
    );
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => query.trim() && setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-10 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          {query && (
            <button
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filter Button — only on admin side */}
        {onCategoryChange && (
          <button
            data-filter-btn
            onClick={() => setFilterOpen(!filterOpen)}
            className={`shrink-0 rounded-lg border px-3 py-2.5 shadow-sm transition-colors ${
              filterOpen || activeCategories.length < CATEGORY_OPTIONS.length
                ? "border-blue-500 bg-blue-50 text-blue-600"
                : "border-gray-300 bg-white text-gray-500 hover:bg-gray-50"
            }`}
            title="Filter Kategori"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Category Filter Dropdown */}
      {filterOpen && onCategoryChange && (
        <div
          ref={filterRef}
          className="absolute right-0 top-full z-[2000] mt-1 w-64 rounded-lg border bg-white p-3 shadow-lg"
        >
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
                  activeCategories.includes(cat)
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded border text-xs ${activeCategories.includes(cat) ? 'border-blue-500 bg-blue-500 text-white' : 'border-gray-300'}">
                  {activeCategories.includes(cat) && <Check className="h-3 w-3" />}
                </span>
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
          <div className="mt-2 border-t pt-2 text-xs text-gray-500">
            {activeCategories.length} dari {CATEGORY_OPTIONS.length} kategori dipilih
          </div>
        </div>
      )}

      {/* Search Results Dropdown */}
      {isOpen && results.length > 0 && (
        <div className="absolute z-[2000] mt-1 w-full max-h-72 overflow-y-auto rounded-lg border bg-white shadow-lg">
          <ul className="divide-y divide-gray-100">
            {results.map((poi, index) => (
              <li
                key={poi.id}
                onClick={() => handleSelect(poi)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`cursor-pointer px-4 py-3 transition-colors ${
                  index === activeIndex ? "bg-blue-50" : "hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-blue-600" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-gray-900">
                      {highlightMatches(poi.title, query)}
                    </p>
                    <p className="truncate text-xs text-gray-500">
                      {poi.category} · {poi.namaPembatik || poi.motifUnggulan || poi.address || "Tidak ada keterangan"}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {isOpen && query.trim() && results.length === 0 && (
        <div className="absolute z-[2000] mt-1 w-full rounded-lg border bg-white p-4 text-center shadow-lg">
          <p className="text-sm text-gray-500">
            Tidak ditemukan &quot;{query}&quot;
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Coba judul POI lain
          </p>
        </div>
      )}
    </div>
  );
}
