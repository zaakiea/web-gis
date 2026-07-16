"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { GeoJSON, useMap } from "react-leaflet";
import L from "leaflet";

export type BoundaryType = "desa" | "rw" | "rt";

export interface BoundaryProperties {
  id: string;
  name: string;
  type: BoundaryType;
  rw?: string;
  rt?: string;
}

export interface BoundaryFeatureCollection {
  type: "FeatureCollection";
  features: Array<{
    type: "Feature";
    geometry: {
      type: "Polygon" | "LineString";
      coordinates: number[][] | number[][][];
    };
    properties: BoundaryProperties;
  }>;
}

const BOUNDARY_STYLES: Record<BoundaryType, L.PathOptions> = {
  desa: {
    color: "#1e40af",
    weight: 3,
    fillColor: "#3b82f6",
    fillOpacity: 0.08,
    dashArray: undefined,
  },
  rw: {
    color: "#16a34a",
    weight: 2.5,
    fillColor: "#22c55e",
    fillOpacity: 0.05,
    dashArray: "8, 6",
  },
  rt: {
    color: "#ea580c",
    weight: 2,
    fillColor: "#f97316",
    fillOpacity: 0.05,
    dashArray: "4, 4",
  },
};

function getCentroid(geometry: {
  type: string;
  coordinates: number[][] | number[][][];
}): [number, number] {
  if (geometry.type === "Polygon") {
    const coords = geometry.coordinates[0] as number[][];
    let lat = 0;
    let lng = 0;
    for (const [cLng, cLat] of coords) {
      lat += cLat;
      lng += cLng;
    }
    return [lat / coords.length, lng / coords.length];
  }

  const coords = geometry.coordinates as number[][];
  let lat = 0;
  let lng = 0;
  for (const [cLng, cLat] of coords) {
    lat += cLat;
    lng += cLng;
  }
  return [lat / coords.length, lng / coords.length];
}

interface BoundaryLayerProps {
  layerType: BoundaryType;
  visible?: boolean;
  minZoom?: number;
  onFeatureClick?: (properties: BoundaryProperties) => void;
}

export default function BoundaryLayer({
  layerType,
  visible = true,
  minZoom = 0,
  onFeatureClick,
}: BoundaryLayerProps) {
  const [data, setData] = useState<BoundaryFeatureCollection | null>(null);
  const [geoKey, setGeoKey] = useState(0);
  const map = useMap();
  const [currentZoom, setCurrentZoom] = useState(map.getZoom());
  const labelMarkersRef = useRef<L.Marker[]>([]);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch(`/geojson/batas-${layerType}.geojson`);
      if (!res.ok) return;
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(`Error loading boundary ${layerType}:`, err);
    }
  }, [layerType]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    const handleZoom = () => setCurrentZoom(map.getZoom());
    map.on("zoomend", handleZoom);
    return () => {
      map.off("zoomend", handleZoom);
    };
  }, [map]);

  useEffect(() => {
    setGeoKey((k) => k + 1);
  }, [visible, currentZoom]);

  useEffect(() => {
    return () => {
      if (!map) return;
      labelMarkersRef.current.forEach((marker) => {
        if (map.hasLayer(marker)) {
          map.removeLayer(marker);
        }
      });
      labelMarkersRef.current = [];
    };
  }, [geoKey, map]);

  if (!visible || !data?.features?.length) return null;

  if (currentZoom < minZoom) return null;

  return (
    <GeoJSON
      key={`boundary-${layerType}-${geoKey}`}
      data={data}
      style={() => BOUNDARY_STYLES[layerType]}
      onEachFeature={(feature, layer) => {
        if (layerType !== "rt") {
          layer.bindTooltip(feature.properties.name, {
            permanent: true,
            direction: "center",
            className: `boundary-label boundary-label--${layerType}`,
          });
        }

        if (onFeatureClick) {
          layer.on("click", (e: L.LeafletMouseEvent) => {
            L.DomEvent.stopPropagation(e.originalEvent);
            onFeatureClick(feature.properties);
          });
        }

        if (layerType === "rt") {
          const center = getCentroid(feature.geometry as {
            type: string;
            coordinates: number[][] | number[][][];
          });
          const icon = L.divIcon({
            className: "boundary-label-icon",
            html: `<span class="boundary-label boundary-label--rt">${feature.properties.name}</span>`,
            iconSize: [60, 16],
            iconAnchor: [30, 8],
          });
          const marker = L.marker(center, { icon, interactive: false }).addTo(map);
          labelMarkersRef.current.push(marker);
        }
      }}
    />
  );
}
