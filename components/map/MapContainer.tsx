"use client";

import dynamic from "next/dynamic";

const Map = dynamic(() => import("./Map"), { ssr: false });

export default function MapContainer({
  pois,
  center,
  zoom,
}: {
  pois: {
    id: string;
    title: string;
    category: string;
    description?: string | null;
    latitude: number;
    longitude: number;
    imageUrl?: string | null;
  }[];
  center?: [number, number];
  zoom?: number;
}) {
  return (
    <div className="h-[600px] w-full rounded-lg border">
      <Map pois={pois} center={center} zoom={zoom} />
    </div>
  );
}
