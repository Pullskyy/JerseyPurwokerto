export const STANDARD_JERSEY_PRICE_PER_DAY = 10000;

/**
 * Mengembalikan tarif sewa per set per hari sesuai aturan bisnis (Rp10.000).
 * Menggunakan `pricePerDay` sebagai sumber utama dan mencegah nilai lama/invalid.
 */
export function resolveJerseyPricePerDay(jersey) {
  const parsed = Number(jersey?.pricePerDay);
  if (Number.isFinite(parsed) && parsed === STANDARD_JERSEY_PRICE_PER_DAY) {
    return parsed;
  }
  return STANDARD_JERSEY_PRICE_PER_DAY;
}

/**
 * Memigrasikan satu item jersey dari struktur lama (`price` atau tarif berbeda)
 * ke struktur standar dengan `pricePerDay: 10000` tanpa menghapus data katalog.
 */
export function normalizeJerseyItem(item) {
  if (!item || typeof item !== "object") return item;
  const { price: _legacyPrice, ...rest } = item;
  return {
    ...rest,
    pricePerDay: STANDARD_JERSEY_PRICE_PER_DAY,
  };
}

/**
 * Memigrasikan daftar jersey (misalnya dari localStorage lama) secara aman.
 */
export function normalizeJerseyList(list, fallbackList = jerseys) {
  if (!Array.isArray(list)) {
    return fallbackList.map(normalizeJerseyItem);
  }
  return list
    .filter((item) => item && typeof item === "object")
    .map(normalizeJerseyItem);
}

export const jerseyCategories = ["All", "Football", "Training", "Retro"];

export const jerseys = [
  {
    id: 1,
    name: "Jersey Home Classic Purwokerto",
    category: "Football",
    pricePerDay: STANDARD_JERSEY_PRICE_PER_DAY,
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Bahan dry-fit breathable dengan detail kerah klasik dan sablon presisi untuk latihan maupun casual.",
  },
  {
    id: 2,
    name: "Jersey Away Street Edition",
    category: "Football",
    pricePerDay: STANDARD_JERSEY_PRICE_PER_DAY,
    image:
      "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Potongan modern ringan yang menyerap keringat cepat dengan tampilan bersih untuk aktivitas harian.",
  },
  {
    id: 3,
    name: "Jersey Training Pro Mesh",
    category: "Training",
    pricePerDay: STANDARD_JERSEY_PRICE_PER_DAY,
    image:
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80",
    sizes: ["M", "L", "XL", "XXL"],
    description:
      "Ventilasi pori mikro di bagian punggung agar tetap sejuk saat sesi latihan intensitas tinggi.",
  },
  {
    id: 4,
    name: "Jersey Retro Heritage Series",
    category: "Retro",
    pricePerDay: STANDARD_JERSEY_PRICE_PER_DAY,
    image:
      "https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=900&q=80",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Sentuhan gaya vintage dengan kombinasi warna kontras dan kain lembut yang nyaman dipakai seharian.",
  },
];