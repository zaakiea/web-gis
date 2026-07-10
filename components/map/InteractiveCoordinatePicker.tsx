"use client";

import { useCallback, useState } from "react";
import {
  MapContainer as LeafletMap,
  TileLayer,
  Marker,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";

const draggableIcon = new L.DivIcon({
  className: "draggable-marker",
  html: `<div style="background:#dc2626;width:24px;height:24px;border-radius:50%;border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);cursor:grab;"></div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 24],
});

interface InteractiveCoordinatePickerProps {
  latitude: number;
  longitude: number;
  onCoordinateChange: (lat: number, lng: number) => void;
}

function MarkerDragHandler({
  onCoordinateChange,
}: {
  onCoordinateChange: (lat: number, lng: number) => void;
}) {
  const map = useMapEvents({
    click(e) {
      onCoordinateChange(e.latlng.lat, e.latlng.lng);
    },
  });

  return null;
}

export default function InteractiveCoordinatePicker({
  latitude,
  longitude,
  onCoordinateChange,
}: InteractiveCoordinatePickerProps) {
  const [position, setPosition] = useState<[number, number]>([latitude, longitude]);

  const handleDragEnd = useCallback(
    (e: L.DragEndEvent) => {
      const latlng = e.target.getLatLng();
      setPosition([latlng.lat, latlng.lng]);
      onCoordinateChange(latlng.lat, latlng.lng);
    },
    [onCoordinateChange]
  );

  const handleMapClick = useCallback(
    (lat: number, lng: number) => {
      setPosition([lat, lng]);
      onCoordinateChange(lat, lng);
    },
    [onCoordinateChange]
  );

  return (
    <div className="rounded-lg border overflow-hidden">
      <div className="bg-gray-50 px-3 py-2 border-b">
        <p className="text-xs text-gray-600">
          Klik pada peta atau seret marker untuk mengatur koordinat
        </p>
        <p className="text-xs font-mono text-gray-500">
          Lat: {position[0].toFixed(6)}, Lng: {position[1].toFixed(6)}
        </p>
      </div>
      <LeafletMap
        center={position}
        zoom={15}
        style={{ height: "250px", width: "100%" }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MarkerDragHandler onCoordinateChange={handleMapClick} />
        <Marker
          position={position}
          icon={draggableIcon}
          draggable={true}
          eventHandlers={{ dragend: handleDragEnd }}
        />
      </LeafletMap>
    </div>
  );
}
