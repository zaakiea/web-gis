import { db } from "@/lib/db";

export interface GeoJSONFeature {
  type: "Feature";
  geometry: {
    type: "Point";
    coordinates: [number, number];
  };
  properties: {
    id: string;
    title: string;
    category: string;
    description: string | null;
    imageUrl: string | null;
    address: string | null;
    contact: string | null;
  };
}

export interface GeoJSONFeatureCollection {
  type: "FeatureCollection";
  features: GeoJSONFeature[];
}

export async function getPOIsAsGeoJSON(): Promise<GeoJSONFeatureCollection> {
  const pois = await db.pointOfInterest.findMany({
    where: { statusAktif: true },
    orderBy: { title: "asc" },
    select: {
      id: true,
      title: true,
      category: true,
      description: true,
      latitude: true,
      longitude: true,
      imageUrl: true,
      address: true,
      contact: true,
    },
  });

  const features: GeoJSONFeature[] = pois.map((poi) => ({
    type: "Feature",
    geometry: {
      type: "Point",
      coordinates: [poi.longitude, poi.latitude],
    },
    properties: {
      id: poi.id,
      title: poi.title,
      category: poi.category,
      description: poi.description,
      imageUrl: poi.imageUrl,
      address: poi.address,
      contact: poi.contact,
    },
  }));

  return {
    type: "FeatureCollection",
    features,
  };
}

export async function getPOICategories(): Promise<string[]> {
  const results = await db.pointOfInterest.findMany({
    select: { category: true },
    distinct: ["category"],
    orderBy: { category: "asc" },
  });

  return results.map((r) => r.category);
}
