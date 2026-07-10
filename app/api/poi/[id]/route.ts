import { NextRequest, NextResponse } from "next/server";
import { getPoi } from "@/app/data/admin/get-poi";
import { updatePoi } from "@/app/data/admin/update-poi";
import { deletePoi } from "@/app/data/admin/delete-poi";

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
    const { id } = await params;
    const body = await request.json();
    const { title, category, description, latitude, longitude, imageUrl, address, contact } = body;

    const existing = await getPoi(id);
    if (!existing) {
      return NextResponse.json(
        { success: false, error: "POI tidak ditemukan" },
        { status: 404 }
      );
    }

    const poi = await updatePoi(id, {
      title: title ?? undefined,
      category: category ?? undefined,
      description: description !== undefined ? (description || null) : undefined,
      latitude: latitude != null ? Number(latitude) : undefined,
      longitude: longitude != null ? Number(longitude) : undefined,
      imageUrl: imageUrl !== undefined ? (imageUrl || null) : undefined,
      address: address !== undefined ? (address || null) : undefined,
      contact: contact !== undefined ? (contact || null) : undefined,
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
