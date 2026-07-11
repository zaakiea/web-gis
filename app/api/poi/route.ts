import { auth } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";
import { getPois } from "@/app/data/admin/get-pois";
import { createPoi } from "@/app/data/admin/create-poi";
import { poiSchema } from "@/lib/validation";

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
    const session = await auth();
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const parse = poiSchema.safeParse(body);
    if (!parse.success) {
      const issues = parse.error.issues.map((i) => i.message).join(", ");
      return NextResponse.json(
        { success: false, error: `Validasi gagal: ${issues}` },
        { status: 400 }
      );
    }

    const { title, category, description, latitude, longitude, imageUrl, address, contact, namaPembatik, motifUnggulan, statusAktif } = parse.data;

    const poi = await createPoi({
      title,
      category,
      description: description || null,
      latitude,
      longitude,
      imageUrl: imageUrl || null,
      address: address || null,
      contact: contact || null,
      namaPembatik: namaPembatik || null,
      motifUnggulan: motifUnggulan || null,
      statusAktif: statusAktif ?? true,
    });

    return NextResponse.json({ success: true, data: poi }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, error: "Gagal membuat POI" },
      { status: 500 }
    );
  }
}
