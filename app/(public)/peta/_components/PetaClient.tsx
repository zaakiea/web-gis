"use client";

import { useState, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import CategoryFilter from "@/components/map/CategoryFilter";
import BoundaryFilter from "@/components/map/BoundaryFilter";
import { MapPin, Navigation, Crosshair } from "lucide-react";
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

interface POI {
  id: string;
  title: string;
  category: string;
  description?: string | null;
  latitude: number;
  longitude: number;
  imageUrl?: string | null;
  address?: string | null;
  contact?: string | null;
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

  const [showDesa, setShowDesa] = useState(true);
  const [showRw, setShowRw] = useState(false);
  const [showRt, setShowRt] = useState(false);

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
        <MapMarkers pois={filteredPois} onNavigate={handleNavigate} />
        <LocationMarker onLocationFound={handleLocationFound} />
        <RoutingMachine
          userPosition={userPosition}
          destination={routingDestination}
          onRouteFound={handleRouteFound}
          onRouteClear={handleRouteClear}
        />
      </BaseMap>

      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="absolute left-3 top-3 z-[1000] rounded-lg bg-white p-2 shadow-lg hover:bg-gray-50"
      >
        <MapPin className="h-5 w-5 text-gray-700" />
      </button>

      <div
        className={cn(
          "absolute left-14 top-3 z-[1000] w-64 space-y-3 transition-all duration-200",
          sidebarOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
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
          {filteredPois.length} dari {pois.length} lokasi ditampilkan
        </p>
      </div>
    </div>
  );
}
