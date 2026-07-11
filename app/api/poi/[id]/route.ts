import { auth } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";
import { getPoi } from "@/app/data/admin/get-poi";
import { updatePoi } from "@/app/data/admin/update-poi";
import { deletePoi } from "@/app/data/admin/delete-poi";
import { poiSchema } from "@/lib/validation";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const poi = await getPoi(id);

    if (!poi) {
      return NextResponse.json(
        { success: false, error: "POI tidak ditemukan" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: poi });
  } catch {
    return NextResponse.json(
      { success: false, error: "Gagal mengambil data POI" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await request.json();

    const existing = await getPoi(id);
    if (!existing) {
      return NextResponse.json(
        { success: false, error: "POI tidak ditemukan" },
        { status: 404 }
      );
    }

    const parse = poiSchema.partial().safeParse(body);
    if (!parse.success) {
      const issues = parse.error.issues.map((i) => i.message).join(", ");
      return NextResponse.json(
        { success: false, error: `Validasi gagal: ${issues}` },
        { status: 400 }
      );
    }

    const { title, category, description, latitude, longitude, imageUrl, address, contact, namaPembatik, motifUnggulan, statusAktif } = parse.data;

    const poi = await updatePoi(id, {
      title,
      category,
      description: description !== undefined ? (description || null) : undefined,
      latitude,
      longitude,
      imageUrl: imageUrl !== undefined ? (imageUrl || null) : undefined,
      address: address !== undefined ? (address || null) : undefined,
      contact: contact !== undefined ? (contact || null) : undefined,
      namaPembatik: namaPembatik !== undefined ? (namaPembatik || null) : undefined,
      motifUnggulan: motifUnggulan !== undefined ? (motifUnggulan || null) : undefined,
      statusAktif,
    });

    return NextResponse.json({ success: true, data: poi });
  } catch {
    return NextResponse.json(
      { success: false, error: "Gagal mengupdate POI" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    const existing = await getPoi(id);
    if (!existing) {
      return NextResponse.json(
        { success: false, error: "POI tidak ditemukan" },
        { status: 404 }
      );
    }

    await deletePoi(id);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, error: "Gagal menghapus POI" },
      { status: 500 }
    );
  }
}
