export const pricingPlans = [
  {
    id: "paket-harian",
    name: "Paket Main Harian",
    price: 10000,
    unit: "/ jersey",
    minQty: 1,
    popular: false,
    description:
      "Cocok untuk latihan, mabar, atau pertandingan sehari-hari.",
    features: [
      "Durasi sewa 24 jam.",
      "Jersey bersih dan sudah disetrika.",
      "Bisa memilih ukuran sesuai ketersediaan stok.",
      "Konfirmasi pemesanan melalui WhatsApp.",
    ],
    ctaLabel: "Pesan Jersey",
  },
  {
    id: "paket-tim",
    name: "Paket Tim & Turnamen",
    price: 12000,
    unit: "/ jersey",
    minQty: 10,
    minNote: "Minimal pemesanan: 10 jersey.",
    popular: true,
    badge: "BEST VALUE",
    description:
      "Pilihan untuk kebutuhan skuad futsal, tim kampus, komunitas, atau turnamen.",
    features: [
      "Harga khusus pemesanan minimal 10 jersey.",
      "Prioritas ketersediaan stok ukuran tim.",
      "Jersey bersih dan siap digunakan.",
      "Konsultasi ukuran dan jadwal fleksibel.",
    ],
    ctaLabel: "Booking Paket Tim",
  },
  {
    id: "paket-weekend",
    name: "Paket Akhir Pekan",
    price: 15000,
    unit: "/ jersey",
    minQty: 1,
    popular: false,
    description:
      "Pilihan untuk pertandingan dan kegiatan olahraga pada hari Sabtu–Minggu.",
    features: [
      "Jadwal sewa akhir pekan lebih fleksibel.",
      "Tidak perlu terburu-buru setelah satu sesi.",
      "Jersey bersih dan siap digunakan.",
      "Dukungan admin melalui WhatsApp.",
    ],
    ctaLabel: "Booking Weekend",
  },
];
