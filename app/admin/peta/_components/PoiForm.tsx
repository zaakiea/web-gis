"use client";

import { useState } from "react";
import { X, Loader2, MapPin } from "lucide-react";
import dynamic from "next/dynamic";

const InteractiveCoordinatePicker = dynamic(
  () => import("@/components/map/InteractiveCoordinatePicker"),
  { ssr: false }
);

interface PoiFormData {
  title: string;
  category: string;
  description: string;
  latitude: string;
  longitude: string;
  imageUrl: string;
  address: string;
  contact: string;
  namaPembatik: string;
  motifUnggulan: string;
  statusAktif: boolean;
}

interface PoiFormProps {
  mode: "add" | "edit";
  initialData?: {
    id: string;
    title: string;
    category: string;
    description: string | null;
    latitude: number;
    longitude: number;
    imageUrl: string | null;
    address: string | null;
    contact: string | null;
    namaPembatik: string | null;
    motifUnggulan: string | null;
    statusAktif: boolean;
  };
  onClose: () => void;
  onSave: (data: PoiFormData & { id?: string }) => Promise<void>;
}

const CATEGORIES = [
  "UMKM",
  "Sejarah",
  "Fasilitas Publik",
  "Wisata",
  "Pendidikan",
];

export default function PoiForm({
  mode,
  initialData,
  onClose,
  onSave,
}: PoiFormProps) {
  const [form, setForm] = useState<PoiFormData>({
    title: initialData?.title || "",
    category: initialData?.category || CATEGORIES[0],
    description: initialData?.description || "",
    latitude: initialData?.latitude?.toString() || "-6.91",
    longitude: initialData?.longitude?.toString() || "109.73",
    imageUrl: initialData?.imageUrl || "",
    address: initialData?.address || "",
    contact: initialData?.contact || "",
    namaPembatik: initialData?.namaPembatik || "",
    motifUnggulan: initialData?.motifUnggulan || "",
    statusAktif: initialData?.statusAktif ?? true,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleCoordinateChange(lat: number, lng: number) {
    setForm((prev) => ({
      ...prev,
      latitude: lat.toFixed(6),
      longitude: lng.toFixed(6),
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Judul wajib diisi");
      return;
    }
    if (!form.latitude || !form.longitude) {
      setError("Latitude dan Longitude wajib diisi");
      return;
    }

    const lat = parseFloat(form.latitude);
    const lng = parseFloat(form.longitude);

    if (isNaN(lat) || isNaN(lng)) {
      setError("Latitude dan Longitude harus berupa angka");
      return;
    }
    if (lat < -90 || lat > 90) {
      setError("Latitude harus antara -90 dan 90");
      return;
    }
    if (lng < -180 || lng > 180) {
      setError("Longitude harus antara -180 dan 180");
      return;
    }

    setLoading(true);
    try {
      await onSave({
        ...form,
        latitude: lat.toString(),
        longitude: lng.toString(),
        id: initialData?.id,
      });
      onClose();
    } catch {
      setError("Gagal menyimpan data");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50">
      <div className="mx-4 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">
              {mode === "add" ? "Tambah POI Baru" : "Edit POI"}
            </h3>
          </div>
          <button onClick={onClose} className="rounded-md p-1 hover:bg-gray-100">
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {error && (
            <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{error}</div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Judul <span className="text-red-500">*</span>
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Nama lokasi / POI"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Kategori <span className="text-red-500">*</span>
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Deskripsi
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Deskripsi singkat tentang lokasi"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Alamat
            </label>
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Alamat lengkap lokasi"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Kontak
            </label>
            <input
              name="contact"
              value={form.contact}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Nomor telepon / WhatsApp"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Nama Pembatik
            </label>
            <input
              name="namaPembatik"
              value={form.namaPembatik}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Contoh: Ibu Siti Aminah"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Motif Unggulan
            </label>
            <input
              name="motifUnggulan"
              value={form.motifUnggulan}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Contoh: Parang Klasik, Truntum"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              id="statusAktif"
              name="statusAktif"
              type="checkbox"
              checked={form.statusAktif}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, statusAktif: e.target.checked }))
              }
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="statusAktif" className="text-sm text-gray-700">
              Status Aktif (tampil di peta)
            </label>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Koordinat <span className="text-red-500">*</span>
            </label>
            <InteractiveCoordinatePicker
              latitude={parseFloat(form.latitude) || -6.91}
              longitude={parseFloat(form.longitude) || 109.73}
              onCoordinateChange={handleCoordinateChange}
            />
            <div className="mt-2 grid grid-cols-2 gap-2">
              <input
                name="latitude"
                type="number"
                step="any"
                value={form.latitude}
                onChange={handleChange}
                className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Latitude"
              />
              <input
                name="longitude"
                type="number"
                step="any"
                value={form.longitude}
                onChange={handleChange}
                className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Longitude"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              URL Gambar
            </label>
            <input
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="https://contoh.com/gambar.jpg"
            />
          </div>

          <div className="flex justify-end gap-3 border-t pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {mode === "add" ? "Tambah" : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
