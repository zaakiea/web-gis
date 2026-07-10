"use client";

import { MapContainer as LeafletMap, TileLayer } from "react-leaflet";
import POIMarker from "./POIMarker";

interface POI {
  id: string;
  title: string;
  category: string;
  description?: string | null;
  latitude: number;
  longitude: number;
  imageUrl?: string | null;
}

export default function Map({
  pois,
  center = [-6.91, 109.73],
  zoom = 13,
}: {
  pois: POI[];
  center?: [number, number];
  zoom?: number;
}) {
  return (
    <LeafletMap
      center={center}
      zoom={zoom}
      scrollWheelZoom={true}
      maxBounds={[[-6.96, 109.67], [-6.88, 109.78]]}
      maxBoundsViscosity={1.0}
      minZoom={11}
      maxZoom={18}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {pois.map((poi) => (
        <POIMarker key={poi.id} poi={poi} />
      ))}
    </LeafletMap>
  );
}
