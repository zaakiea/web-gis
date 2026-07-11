"use client";

import {
  MapContainer as LeafletMap,
  TileLayer,
  LayersControl,
  ZoomControl,
  ScaleControl,
} from "react-leaflet";

const { BaseLayer } = LayersControl;

interface BaseMapProps {
  center?: [number, number];
  zoom?: number;
  children?: React.ReactNode;
  className?: string;
}

export default function BaseMap({
  center = [-6.91, 109.73],
  zoom = 13,
  children,
  className = "h-[calc(100vh-4rem)] w-full",
}: BaseMapProps) {
  return (
    <LeafletMap
      center={center}
      zoom={zoom}
      scrollWheelZoom={true}
      maxBounds={[[-6.96, 109.67], [-6.88, 109.78]]}
      maxBoundsViscosity={1.0}
      minZoom={11}
      maxZoom={18}
      zoomControl={false}
      className={className}
    >
      <ZoomControl position="bottomright" />
      <ScaleControl position="bottomleft" />
      <LayersControl position="topright" collapsed={false}>
        <BaseLayer checked name="OpenStreetMap">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        </BaseLayer>
        <BaseLayer name="Satellite (Esri)">
          <TileLayer
            attribution='&copy; Esri, Maxar, Earthstar Geographics'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        </BaseLayer>
      </LayersControl>
      {children}
    </LeafletMap>
  );
}
