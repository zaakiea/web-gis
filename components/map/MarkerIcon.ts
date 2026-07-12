import L from "leaflet";

export const CATEGORY_COLORS: Record<string, string> = {
  UMKM: "#2563eb",
  Sejarah: "#dc2626",
  "Fasilitas Publik": "#16a34a",
  Wisata: "#9333ea",
  Pendidikan: "#ea580c",
};

export function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category] || "#6b7280";
}

export interface MarkerIconOptions {
  color: string;
  scale?: number;
  borderWidth?: number;
  shadow?: string;
}

export function createBaseIcon({ color, scale = 1, borderWidth = 3, shadow = '0 2px 6px rgba(0,0,0,0.3)' }: MarkerIconOptions): L.DivIcon {
  return L.divIcon({
    html: `<div style="background:${color};width:${28 * scale}px;height:${28 * scale}px;border-radius:50%;border:${borderWidth}px solid white;box-shadow:${shadow};display:flex;align-items:center;justify-content:center;transition:all 0.3s ease;">
      <svg xmlns="http://www.w3.org/2000/svg" width="${14 * scale}" height="${14 * scale}" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
        <circle cx="12" cy="10" r="3" fill="${color}"/>
      </svg>
    </div>`,
    className: "",
    iconSize: [28 * scale, 28 * scale],
    iconAnchor: [14 * scale, 28 * scale],
    popupAnchor: [0, -28 * scale],
  });
}

export function createClusterIcon({ color, scale = 1, borderWidth = 3, shadow = '0 2px 6px rgba(0,0,0,0.3)' }: MarkerIconOptions): L.DivIcon {
  return new L.DivIcon({
    className: "category-marker",
    html: `<div style="background:${color};width:${28 * scale}px;height:${28 * scale}px;border-radius:50%;border:${borderWidth}px solid white;box-shadow:${shadow};display:flex;align-items:center;justify-content:center;transition:all 0.3s ease;">
      <svg width="${14 * scale}" height="${14 * scale}" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>
    </div>`,
    iconSize: [28 * scale, 28 * scale],
    iconAnchor: [14 * scale, 28 * scale],
    popupAnchor: [0, -28 * scale],
  });
}

export function createCategoryIcon(category: string, isHighlighted: boolean = false): L.DivIcon {
  const color = getCategoryColor(category);
  const scale = isHighlighted ? 1.3 : 1;
  const borderWidth = isHighlighted ? 4 : 3;
  const shadow = isHighlighted
    ? '0 0 0 6px rgba(255,255,255,0.5), 0 4px 12px rgba(0,0,0,0.4)'
    : '0 2px 6px rgba(0,0,0,0.3)';
  return createBaseIcon({ color, scale, borderWidth, shadow });
}
