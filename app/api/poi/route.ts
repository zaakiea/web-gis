import { NextRequest, NextResponse } from "next/server";
import { getPois } from "@/app/data/admin/get-pois";
import { createPoi } from "@/app/data/admin/create-poi";

export async function GET() {
  try {
    const pois = await getPois();
    return NextResponse.json({ success: true, data: pois });
  } catch {
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data POI" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, category, description, latitude, longitude, imageUrl, address, contact } = body;

    if (!title || !category || latitude == null || longitude == null) {
      return NextResponse.json(
        { success: false, error: "Field wajib: title, category, latitude, longitude" },
        { status: 400 }
      );
    }

    const poi = await createPoi({
      title,
      category,
      description: description || null,
      latitude: Number(latitude),
      longitude: Number(longitude),
      imageUrl: imageUrl || null,
      address: address || null,
      contact: contact || null,
    });

    return NextResponse.json({ success: true, data: poi }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, error: "Gagal membuat POI" },
      { status: 500 }
    );
  }
}
