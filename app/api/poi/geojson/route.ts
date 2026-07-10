import { NextResponse } from "next/server";
import { getPOIsAsGeoJSON } from "@/app/data/public/get-poi-geojson";

export async function GET() {
  try {
    const geojson = await getPOIsAsGeoJSON();
    return NextResponse.json(geojson, {
      headers: {
        "Content-Type": "application/geo+json",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (error) {
    console.error("Error generating GeoJSON:", error);
    return NextResponse.json(
      { error: "Failed to generate GeoJSON" },
      { status: 500 }
    );
  }
}
