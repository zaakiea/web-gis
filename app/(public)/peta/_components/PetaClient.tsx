"use client";

import { useState, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import CategoryFilter from "@/components/map/CategoryFilter";
import BoundaryFilter from "@/components/map/BoundaryFilter";
import SearchBox from "@/components/map/SearchBox";
import { MapPin, Navigation, Crosshair, X } from "lucide-react";
import { cn } from "@/lib/cn";

const BaseMap = dynamic(() => import("@/components/map/BaseMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[calc(100vh-4rem)] w-full animate-pulse bg-gray-100" />
  ),
});

const MapMarkers = dynamic(() => import("@/components/map/MapMarkers"), {
  ssr: false,
});

const LocationMarker = dynamic(() => import("@/components/map/LocationMarker"), {
  ssr: false,
});

const RoutingMachine = dynamic(() => import("@/components/map/RoutingMachine"), {
  ssr: false,
});

const BoundaryLayer = dynamic(() => import("@/components/map/BoundaryLayer"), {
  ssr: false,
});

const MapFlyTo = dynamic(() => import("@/components/map/MapFlyTo"), {
  ssr: false,
});

interface POI {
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

interface PetaClientProps {
  pois: POI[];
}

export default function PetaClient({ pois }: PetaClientProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "UMKM",
    "Sejarah",
    "Fasilitas Publik",
    "Wisata",
    "Pendidikan",
  ]);
  const [userPosition, setUserPosition] = useState<[number, number] | null>(null);
  const [routingDestination, setRoutingDestination] = useState<[number, number] | null>(null);
  const [routeInfo, setRouteInfo] = useState<{ distance: string; duration: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchResults, setSearchResults] = useState<POI[]>([]);
  const [activeSearchId, setActiveSearchId] = useState<string | null>(null);
  const [flyToTarget, setFlyToTarget] = useState<{ lat: number; lng: number; zoom: number } | null>(null);
  const [openPopupId, setOpenPopupId] = useState<string | null>(null);

  const [showDesa, setShowDesa] = useState(true);
  const [showRw, setShowRw] = useState(false);
  const [showRt, setShowRt] = useState(false);

  // Category-filtered POIs for the map
  const filteredPois = useMemo(() => {
    return pois.filter((poi) => selectedCategories.includes(poi.category));
  }, [pois, selectedCategories]);

  // Search works on ALL POIs, not just filtered
  const handleSearchResultsChange = useCallback((results: POI[]) => {
    setSearchResults(results);
    setActiveSearchId(null);
    setOpenPopupId(null);
  }, []);

  const handleSearchSelect = useCallback((poi: POI) => {
    setActiveSearchId(poi.id);
    setOpenPopupId(poi.id);
    setRoutingDestination([poi.latitude, poi.longitude]);
    setRouteInfo(null);
    // Fly to location with zoom
    setFlyToTarget({ lat: poi.latitude, lng: poi.longitude, zoom: 17 });
  }, []);

  const handleClearSearch = useCallback(() => {
    setSearchResults([]);
    setActiveSearchId(null);
    setFlyToTarget(null);
    setOpenPopupId(null);
  }, []);

  // When search is active, show search results. Otherwise show category-filtered POIs
  const displayPois = useMemo(() => {
    if (searchResults.length > 0) {
      return searchResults.filter((poi) => selectedCategories.includes(poi.category));
    }
    return filteredPois;
  }, [searchResults, filteredPois, selectedCategories]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    pois.forEach((poi) => {
      counts[poi.category] = (counts[poi.category] || 0) + 1;
    });
    return counts;
  }, [pois]);

  const handleToggle = useCallback((category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  }, []);

  const handleSelectAll = useCallback(() => {
    setSelectedCategories(["UMKM", "Sejarah", "Fasilitas Publik", "Wisata", "Pendidikan"]);
  }, []);

  const handleClearAll = useCallback(() => {
    setSelectedCategories([]);
  }, []);

  const handleNavigate = useCallback((poi: POI) => {
    setRoutingDestination([poi.latitude, poi.longitude]);
    setRouteInfo(null);
  }, []);

  const handleLocationFound = useCallback((lat: number, lng: number) => {
    setUserPosition([lat, lng]);
  }, []);

  const handleRouteFound = useCallback((distance: string, duration: string) => {
    setRouteInfo({ distance, duration });
  }, []);

  const handleRouteClear = useCallback(() => {
    setRouteInfo(null);
    setRoutingDestination(null);
  }, []);

  const handleFlyToComplete = useCallback(() => {
    setFlyToTarget(null);
  }, []);

  return (
    <div className="relative h-[calc(100vh-4rem)]">
      <BaseMap className="h-full w-full">
        <BoundaryLayer
          layerType="desa"
          visible={showDesa}
          minZoom={11}
        />
        <BoundaryLayer
          layerType="rw"
          visible={showRw}
          minZoom={13}
        />
        <BoundaryLayer
          layerType="rt"
          visible={showRt}
          minZoom={15}
        />
        <MapMarkers 
          pois={displayPois} 
          onNavigate={handleNavigate} 
          highlightId={activeSearchId}
          openPopupId={openPopupId}
        />
        <LocationMarker onLocationFound={handleLocationFound} />
        <RoutingMachine
          userPosition={userPosition}
          destination={routingDestination}
          onRouteFound={handleRouteFound}
          onRouteClear={handleRouteClear}
        />
        <MapFlyTo target={flyToTarget} onComplete={handleFlyToComplete} />
      </BaseMap>

      {/* Sidebar Toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="absolute left-3 top-3 z-[1000] rounded-lg bg-white p-2 shadow-lg hover:bg-gray-50"
      >
        <MapPin className="h-5 w-5 text-gray-700" />
      </button>

      {/* Sidebar Panel */}
      <div
        className={cn(
          "absolute left-14 top-3 z-[1000] w-80 space-y-3 transition-all duration-200",
          sidebarOpen ? "opacity-100" : "pointer-events-none opacity-0"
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

        <CategoryFilter
          selectedCategories={selectedCategories}
          onToggle={handleToggle}
          onSelectAll={handleSelectAll}
          onClearAll={handleClearAll}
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

      {userPosition && (
        <div className="absolute bottom-20 left-3 z-[1000] rounded-lg bg-white px-3 py-2 shadow-lg">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <Crosshair className="h-3 w-3" />
            <span>
              {userPosition[0].toFixed(6)}, {userPosition[1].toFixed(6)}
            </span>
          </div>
        </div>
      )}

      {routeInfo && (
        <div className="absolute bottom-20 right-3 z-[1000] rounded-lg bg-white px-4 py-3 shadow-lg">
          <div className="flex items-center gap-2 text-sm">
            <Navigation className="h-4 w-4 text-blue-600" />
            <div>
              <p className="font-medium text-gray-900">{routeInfo.distance}</p>
              <p className="text-xs text-gray-500">{routeInfo.duration}</p>
            </div>
          </div>
          <button
            onClick={handleRouteClear}
            className="mt-2 w-full rounded bg-red-50 px-2 py-1 text-xs text-red-600 hover:bg-red-100"
          >
            Hapus Rute
          </button>
        </div>
      )}

      <div className="absolute bottom-3 left-3 z-[1000] rounded-lg bg-white px-3 py-2 shadow-lg">
        <p className="text-xs text-gray-500">
          {searchResults.length > 0 
            ? `${searchResults.length} hasil pencarian`
            : `${displayPois.length} dari ${pois.length} lokasi ditampilkan`
          }
        </p>
      </div>
    </div>
  );
}
