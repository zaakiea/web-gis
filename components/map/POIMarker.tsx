"use client";

import { Marker, Popup } from "react-leaflet";
import L from "leaflet";

const markerIcon = new L.DivIcon({
  className: "custom-marker",
  html: `<div style="background:#2563eb;width:24px;height:24px;border-radius:50%;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);"></div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

interface POI {
  id: string;
  title: string;
  category: string;
  description?: string | null;
  latitude: number;
  longitude: number;
  imageUrl?: string | null;
}

export default function POIMarker({ poi }: { poi: POI }) {
  return (
    <Marker position={[poi.latitude, poi.longitude]} icon={markerIcon}>
      <Popup>
        <div className="min-w-[200px]">
          {poi.imageUrl && (
            <img
              src={poi.imageUrl}
              alt={poi.title}
              className="mb-2 h-32 w-full rounded object-cover"
            />
          )}
          <h3 className="text-base font-bold text-gray-900">{poi.title}</h3>
          <span className="mb-1 inline-block rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
            {poi.category}
          </span>
          {poi.description && (
            <p className="mt-1 text-sm text-gray-600">{poi.description}</p>
          )}
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${poi.latitude},${poi.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm font-medium text-blue-600 hover:underline"
          >
            Buka di Google Maps →
          </a>
        </div>
      </Popup>
    </Marker>
  );
}
