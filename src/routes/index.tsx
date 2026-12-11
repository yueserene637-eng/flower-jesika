import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, Truck, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/shop/ProductCard";
import { useStore } from "@/lib/store";
import hero from "@/assets/hero.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jesika's Flower — Toko Bunga Segar Online" },
      { name: "description", content: "Buket bunga segar, anggrek, dan rangkaian premium dengan pengiriman instan." },
      { property: "og:title", content: "Jesika's Flower — Toko Bunga Segar Online" },
      { property: "og:description", content: "Buket bunga segar, anggrek, dan rangkaian premium dengan pengiriman instan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { products } = useStore();
  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div className="space-y-6">
            <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">Florist Premium</span>
            <h1 className="font-display text-5xl leading-tight text-foreground lg:text-6xl">Rangkai setiap rasa dengan <em className="text-primary">bunga terindah</em></h1>
            <p className="max-w-lg text-lg text-muted-foreground">Bunga segar pilihan, dirangkai dengan cinta dan diantar tepat waktu ke orang tersayang.</p>
            <Button asChild size="lg" className="rounded-full px-8">
              <Link to="/katalog">Jelajahi Koleksi <ArrowRight /></Link>
            </Button>
          </div>
          <img src={hero.url} alt="Rangkaian bunga ungu dan putih" fetchPriority="high" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-elegant" />
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-12 sm:grid-cols-3 sm:px-6">
        {[{ i: Leaf, t: "Selalu Segar", d: "Dipetik dan dirangkai di hari yang sama." }, { i: Truck, t: "Kurir Instan", d: "Sampai dalam hitungan jam di kotamu." }, { i: Gift, t: "Kartu Ucapan", d: "Tulis pesan personal, gratis untuk setiap pesanan." }].map(({ i: I, t, d }) => (
          <div key={t} className="flex gap-4 rounded-2xl bg-soft p-5">
            <I className="size-6 shrink-0 text-primary" />
            <div><p className="font-semibold">{t}</p><p className="text-sm text-muted-foreground">{d}</p></div>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-3xl">Koleksi Pilihan</h2>
          <Link to="/katalog" className="text-sm font-medium text-primary">Lihat semua →</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  );
}
