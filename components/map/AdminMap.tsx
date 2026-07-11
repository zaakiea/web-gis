"use client";

import { MapContainer, TileLayer, Marker, Popup, LayersControl, ZoomControl } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Pencil, Trash2, MapPin } from "lucide-react";
import dynamic from "next/dynamic";

const BoundaryLayer = dynamic(() => import("@/components/map/BoundaryLayer"), {
  ssr: false,
});

// Fix leaflet default icon issue
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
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
  namaPembatik: string | null;
  motifUnggulan: string | null;
  statusAktif: boolean;
}

interface AdminMapProps {
  pois: Poi[];
  onEdit: (poi: Poi) => void;
  onDelete: (poi: Poi) => void;
  showDesa?: boolean;
  showRw?: boolean;
  showRt?: boolean;
}

const CATEGORY_COLORS: Record<string, string> = {
  UMKM: "#2563eb",
  Sejarah: "#dc2626",
  "Fasilitas Publik": "#16a34a",
  Wisata: "#9333ea",
  Pendidikan: "#ea580c",
};

function createCategoryIcon(category: string) {
  const color = CATEGORY_COLORS[category] || "#6b7280";
  return L.divIcon({
    html: `<div style="background:${color};width:28px;height:28px;border-radius:50%;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
        <circle cx="12" cy="10" r="3" fill="${color}"/>
      </svg>
    </div>`,
    className: "",
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -28],
  });
}

export default function AdminMap({
  pois,
  onEdit,
  onDelete,
  showDesa = true,
  showRw = false,
  showRt = false,
}: AdminMapProps) {
  const center: [number, number] = [-6.91, 109.73];

  return (
    <MapContainer
      center={center}
      zoom={12}
      maxBounds={[[-6.96, 109.67], [-6.88, 109.78]]}
      maxBoundsViscosity={1.0}
      minZoom={11}
      maxZoom={18}
      zoomControl={false}
      className="h-full w-full rounded-lg"
      style={{ height: "100%", width: "100%" }}
    >
      <ZoomControl position="bottomright" />
      
      <LayersControl position="topright">
        <LayersControl.BaseLayer checked name="Peta">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </LayersControl.BaseLayer>
        <LayersControl.BaseLayer name="Satelit">
          <TileLayer
            attribution='&copy; <a href="https://www.esri.com">Esri</a>'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        </LayersControl.BaseLayer>
      </LayersControl>
      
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

      {pois.map((poi) => (
        <Marker
          key={poi.id}
          position={[poi.latitude, poi.longitude]}
          icon={createCategoryIcon(poi.category)}
        >
          <Popup>
            <div className="min-w-[220px] p-1">
              <div className="mb-1 flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-blue-600" />
                <span className="text-xs font-semibold text-gray-900">{poi.title}</span>
              </div>
              <span className="mb-1 inline-block rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-medium text-blue-700">
                {poi.category}
              </span>
              {poi.namaPembatik && (
                <p className="mt-1 text-xs text-gray-600">
                  <strong>Pembatik:</strong> {poi.namaPembatik}
                </p>
              )}
              {poi.motifUnggulan && (
                <p className="text-xs text-gray-600">
                  <strong>Motif:</strong> {poi.motifUnggulan}
                </p>
              )}
              {poi.description && (
                <p className="mt-1 text-xs text-gray-600 line-clamp-2">{poi.description}</p>
              )}
              <p className="mt-1 text-[10px] text-gray-400">
                {poi.latitude.toFixed(6)}, {poi.longitude.toFixed(6)}
              </p>
              <div className="mt-2 flex gap-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(poi);
                  }}
                  className="flex items-center gap-1 rounded bg-blue-600 px-2 py-1 text-[10px] font-medium text-white hover:bg-blue-700"
                >
                  <Pencil className="h-3 w-3" />
                  Edit
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(poi);
                  }}
                  className="flex items-center gap-1 rounded bg-red-600 px-2 py-1 text-[10px] font-medium text-white hover:bg-red-700"
                >
                  <Trash2 className="h-3 w-3" />
                  Hapus
                </button>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
