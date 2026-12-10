import type { FlowerProduct, StoredUser } from "./types";
import mawar from "@/assets/mawar.jpg.asset.json";
import lily from "@/assets/lily.jpg.asset.json";
import anggrek from "@/assets/anggrek.jpg.asset.json";
import tulip from "@/assets/tulip.jpg.asset.json";
import matahari from "@/assets/matahari.jpg.asset.json";
import babybreath from "@/assets/babybreath.jpg.asset.json";
import hydrangea from "@/assets/hydrangea.jpg.asset.json";
import anyelir from "@/assets/anyelir.jpg.asset.json";
import peony from "@/assets/peony.jpg.asset.json";
import lavender from "@/assets/lavender.jpg.asset.json";

export const INITIAL_PRODUCTS: FlowerProduct[] = [
  { id: "p1", name: 'Mawar Merah', scientificName: 'Rosa rubiginosa', category: 'Buket Romantis', price: 250000, stock: 25, description: 'Simbol cinta sejati dengan kelopak merah beludru segar dan aroma klasik yang memikat.', careTips: 'Potong batang miring 2 cm, ganti air setiap 2 hari, jauhkan dari sinar matahari langsung.', imageUrl: mawar.url, createdAt: "2026-12-01T08:00:00.000Z" },
  { id: "p2", name: 'Lily Putih', scientificName: 'Lilium candidum', category: 'Elegan & Duka Cita', price: 320000, stock: 15, description: 'Melambangkan kemurnian dan ketulusan dengan kelopak putih besar yang harum semerbak.', careTips: 'Buang benang sari agar kelopak tidak bernoda, gunakan air bersih bersuhu ruang.', imageUrl: lily.url, createdAt: "2026-12-02T08:00:00.000Z" },
  { id: "p3", name: 'Anggrek Bulan Ungu', scientificName: 'Phalaenopsis amabilis', category: 'Tanaman Hias', price: 450000, stock: 12, description: 'Anggrek eksotis berwarna ungu royal yang tahan lama, cocok untuk hadiah mewah atau dekorasi meja.', careTips: 'Siram seminggu sekali, letakkan di tempat terang tanpa sinar langsung, hindari genangan air.', imageUrl: anggrek.url, createdAt: "2026-12-03T08:00:00.000Z" },
  { id: "p4", name: 'Tulip Belanda', scientificName: 'Tulipa gesneriana', category: 'Buket Musiman', price: 380000, stock: 18, description: 'Bunga tulip impor berbatang jenjang dengan warna pastel lembut yang melambangkan kasih sayang sempurna.', careTips: 'Gunakan air dingin dan sedikit, tulip terus tumbuh di vas, simpan di ruangan sejuk.', imageUrl: tulip.url, createdAt: "2026-12-04T08:00:00.000Z" },
  { id: "p5", name: 'Bunga Matahari', scientificName: 'Helianthus annuus', category: 'Buket Wisuda & Semangat', price: 185000, stock: 30, description: 'Kelopak kuning cerah yang membawa energi positif, kebahagiaan, dan kehangatan.', careTips: 'Gunakan vas tinggi berisi banyak air, potong batang setiap 2 hari.', imageUrl: matahari.url, createdAt: "2026-12-05T08:00:00.000Z" },
  { id: "p6", name: "Baby's Breath", scientificName: 'Gypsophila paniculata', category: 'Buket Minimalis', price: 150000, stock: 40, description: 'Rangkaian bunga putih mungil menyerupai awan lembut, memberikan kesan estetik dan abadi.', careTips: 'Cukup sedikit air; bisa dikeringkan dengan menggantung terbalik di tempat teduh.', imageUrl: babybreath.url, createdAt: "2026-12-06T08:00:00.000Z" },
  { id: "p7", name: 'Hydrangea Biru-Ungu', scientificName: 'Hydrangea macrophylla', category: 'Buket Mewah', price: 340000, stock: 14, description: 'Kuntum bunga bulat rimbun dengan gradasi warna ungu-biru yang melambangkan rasa syukur mendalam.', careTips: 'Semprotkan air ke kelopak setiap hari dan rendam kepala bunga jika mulai layu.', imageUrl: hydrangea.url, createdAt: "2026-12-07T08:00:00.000Z" },
  { id: "p8", name: 'Anyelir Pink', scientificName: 'Dianthus caryophyllus', category: 'Hari Ibu & Apresiasi', price: 175000, stock: 28, description: 'Kelopak berenda lembut berwarna merah muda yang melambangkan kekaguman dan cinta seorang ibu.', careTips: 'Potong batang di atas ruas, ganti air setiap 3 hari, jauhkan dari buah matang.', imageUrl: anyelir.url, createdAt: "2026-12-08T08:00:00.000Z" },
  { id: "p9", name: 'Peony Merah Muda', scientificName: 'Paeonia lactiflora', category: 'Buket Premium', price: 520000, stock: 10, description: 'Bunga mewah berlapis kelopak penuh dengan aroma manis, simbol kemakmuran dan keberuntungan.', careTips: 'Letakkan di air hangat agar kuncup mekar, simpan jauh dari panas.', imageUrl: peony.url, createdAt: "2026-12-09T08:00:00.000Z" },
  { id: "p10", name: 'Lavender Kering', scientificName: 'Lavandula angustifolia', category: 'Aromaterapi & Dekorasi', price: 165000, stock: 35, description: 'Tangkai lavender ungu asli yang dikeringkan alami, memberikan efek relaksasi dan ketenangan ruangan.', careTips: 'Jangan diberi air; simpan di tempat kering dan remas lembut untuk menyegarkan aroma.', imageUrl: lavender.url, createdAt: "2026-12-01T08:00:00.000Z" },
];

export const DEMO_USERS: StoredUser[] = [
  { email: "admin@jesikaflower.com", password: "admin123", name: "Admin Jesika", role: "admin" },
  { email: "pelanggan@jesikaflower.com", password: "user123", name: "Pelanggan Setia", role: "customer" },
];
