"use client";

import { useEffect, useState } from "react";
import { Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

const userIcon = new L.DivIcon({
  className: "user-location-marker",
  html: `<div style="width:20px;height:20px;border-radius:50%;background:#3b82f6;border:3px solid white;box-shadow:0 0 0 4px rgba(59,130,246,0.3),0 2px 6px rgba(0,0,0,0.3);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

interface LocationMarkerProps {
  onLocationFound?: (lat: number, lng: number) => void;
}

export default function LocationMarker({ onLocationFound }: LocationMarkerProps) {
  const map = useMap();
  const [position, setPosition] = useState<[number, number] | null>(null);

  useEffect(() => {
    map.locate({ setView: false, maxZoom: 16 });

    const onFound = (e: L.LocationEvent) => {
      const latlng = e.latlng;
      setPosition([latlng.lat, latlng.lng]);
      onLocationFound?.(latlng.lat, latlng.lng);
    };

    map.on("locationfound", onFound);

    return () => {
      map.off("locationfound", onFound);
    };
  }, [map, onLocationFound]);

  if (!position) return null;

  return (
    <Marker position={position} icon={userIcon}>
      <Popup>
        <div className="text-sm">
          <p className="font-medium text-gray-900">Lokasi Anda</p>
          <p className="text-xs text-gray-500">
            {position[0].toFixed(6)}, {position[1].toFixed(6)}
          </p>
        </div>
      </Popup>
    </Marker>
  );
}
