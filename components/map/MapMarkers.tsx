"use client";

import { Marker, Popup, useMap } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import L from "leaflet";
import { useEffect } from "react";

const CATEGORY_COLORS: Record<string, string> = {
  UMKM: "#2563eb",
  Sejarah: "#dc2626",
  "Fasilitas Publik": "#16a34a",
  Wisata: "#9333ea",
  Pendidikan: "#ea580c",
};

function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category] || "#6b7280";
}

function createCategoryIcon(category: string, isHighlighted: boolean = false) {
  const color = getCategoryColor(category);
  const scale = isHighlighted ? 1.3 : 1;
  const borderWidth = isHighlighted ? 4 : 3;
  const shadow = isHighlighted 
    ? '0 0 0 6px rgba(255,255,255,0.5), 0 4px 12px rgba(0,0,0,0.4)' 
    : '0 2px 6px rgba(0,0,0,0.3)';
    
  return new L.DivIcon({
    className: "category-marker",
    html: `<div style="background:${color};width:${28 * scale}px;height:${28 * scale}px;border-radius:50%;border:${borderWidth}px solid white;box-shadow:${shadow};display:flex;align-items:center;justify-content:center;transition:all 0.3s ease;">
      <svg width="${14 * scale}" height="${14 * scale}" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
    </div>`,
    iconSize: [28 * scale, 28 * scale],
    iconAnchor: [14 * scale, 28 * scale],
    popupAnchor: [0, -28 * scale],
  });
}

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

function OpenPopupEffect({ poiId }: { poiId: string | null }) {
  const map = useMap();
  useEffect(() => {
    if (!poiId) return;
    const timer = setTimeout(() => {
      map.eachLayer((layer: L.Layer & { poiId?: string; openPopup?: () => void }) => {
        if (layer.poiId === poiId && layer.openPopup) {
          layer.openPopup();
        }
      });
    }, 600);
    return () => clearTimeout(timer);
  }, [poiId, map]);
  return null;
}

interface MapMarkersProps {
  pois: POI[];
  onNavigate?: (poi: POI) => void;
  highlightId?: string | null;
  openPopupId?: string | null;
}

export default function MapMarkers({ pois, onNavigate, highlightId, openPopupId }: MapMarkersProps) {
  return (
    <MarkerClusterGroup
      chunkedLoading
      maxClusterRadius={50}
      spiderfyOnMaxZoom={true}
      showCoverageOnHover={false}
      zoomToBoundsOnClick={true}
    >
      <OpenPopupEffect poiId={openPopupId || null} />
      {pois.map((poi) => (
        <Marker
          key={poi.id}
          position={[poi.latitude, poi.longitude]}
          icon={createCategoryIcon(poi.category, poi.id === highlightId)}
          eventHandlers={{
            add: (e) => {
              (e.target as L.Marker & { poiId?: string }).poiId = poi.id;
            }
          }}
        >
          <Popup>
            <div className="min-w-[220px] max-w-[280px]">
              {poi.imageUrl && (
                <img
                  src={poi.imageUrl}
                  alt={poi.title}
                  className="mb-2 h-36 w-full rounded object-cover"
                />
              )}
              <h3 className="text-base font-bold text-gray-900">{poi.title}</h3>
              <span
                className="mb-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium text-white"
                style={{ backgroundColor: getCategoryColor(poi.category) }}
              >
                {poi.category}
              </span>
              {poi.description && (
                <p className="mt-1 text-sm text-gray-600 line-clamp-3">
                  {poi.description}
                </p>
              )}
              {poi.address && (
                <p className="mt-1 text-xs text-gray-500">{poi.address}</p>
              )}
              <div className="mt-2 flex gap-2">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${poi.latitude},${poi.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded bg-blue-600 px-3 py-1 text-xs font-medium text-white hover:bg-blue-700"
                >
                  Navigate Here
                </a>
                {onNavigate && (
                  <button
                    onClick={() => onNavigate(poi)}
                    className="rounded border border-blue-600 px-3 py-1 text-xs font-medium text-blue-600 hover:bg-blue-50"
                  >
                    Rute
                  </button>
                )}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MarkerClusterGroup>
  );
}
