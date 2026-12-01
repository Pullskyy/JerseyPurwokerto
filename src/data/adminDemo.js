export const DEMO_ADMIN_ACCOUNT = {
  email: "admin@jerseyku.id",
  username: "admin",
  password: "jerseyku123",
  name: "Admin JerseyKu",
  role: "Super Admin",
};

export const INITIAL_DEMO_ORDERS = [
  {
    id: "ORD-2401",
    customerName: "Rizky Pratama",
    phone: "0812-3456-7890",
    jerseyName: "Jersey Home Classic Purwokerto",
    size: "L",
    qty: 12,
    days: 2,
    totalEstimate: 600000,
    pickupSpot: "GOR Satria Purwokerto",
    status: "Menunggu Konfirmasi",
    date: "Hari ini, 14:30",
  },
  {
    id: "ORD-2402",
    customerName: "Tim Futsal Unsoed FC",
    phone: "0857-9988-1122",
    jerseyName: "Jersey Training Pro Mesh",
    size: "XL",
    qty: 10,
    days: 1,
    totalEstimate: 220000,
    pickupSpot: "Area Unsoed / Kampus",
    status: "Sedang Disewa",
    date: "Kemarin, 18:00",
  },
  {
    id: "ORD-2403",
    customerName: "Bagas Saputra",
    phone: "0813-2244-5566",
    jerseyName: "Jersey Retro Heritage Series",
    size: "M",
    qty: 2,
    days: 3,
    totalEstimate: 150000,
    pickupSpot: "Pusat Kota Purwokerto",
    status: "Selesai",
    date: "2 hari lalu",
  },
];

export const ORDER_STATUS_OPTIONS = [
  "Menunggu Konfirmasi",
  "Sedang Disewa",
  "Selesai",
  "Dibatalkan",
];
