"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Fuse from "fuse.js";
import { Search, X, MapPin } from "lucide-react";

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
}

export default function SearchBox({
  pois,
  onSelect,
  onResultsChange,
  placeholder = "Cari nama pembatik, motif, alamat...",
}: SearchBoxProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Setup Fuse.js
  const fuse = useMemo(() => {
    return new Fuse(pois, {
      keys: [
        { name: "namaPembatik", weight: 0.5 },
        { name: "title", weight: 0.3 },
        { name: "motifUnggulan", weight: 0.1 },
        { name: "address", weight: 0.05 },
        { name: "description", weight: 0.05 },
      ],
      threshold: 0.4,
      includeScore: true,
      includeMatches: true,
    });
  }, [pois]);

  // Perform search
  const results = useMemo(() => {
    if (!query.trim()) {
      onResultsChange?.([]);
      return [];
    }
    const searchResults = fuse.search(query).map((r) => r.item);
    onResultsChange?.(searchResults);
    return searchResults;
  }, [query, fuse, onResultsChange]);

  // Click outside to close
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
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
      <div className="relative">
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
                    {poi.namaPembatik && (
                      <p className="truncate text-xs text-gray-500">
                        {highlightMatches(poi.namaPembatik, query)} · {poi.motifUnggulan || poi.category}
                      </p>
                    )}
                    {!poi.namaPembatik && (
                      <p className="text-xs text-gray-500">{poi.category}</p>
                    )}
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
            Coba kata kunci lain: nama pembatik, motif, atau alamat
          </p>
        </div>
      )}
    </div>
  );
}
