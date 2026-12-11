import { createFileRoute } from "@tanstack/react-router";
import anggrek from "@/assets/anggrek.jpg.asset.json";

export const Route = createFileRoute("/tentang")({
  head: () => ({
    meta: [
      { title: "Tentang Kami — Jesika's Flower" },
      { name: "description", content: "Cerita di balik Jesika's Flower, florist yang merangkai setiap rasa." },
      { property: "og:title", content: "Tentang Kami — Jesika's Flower" },
      { property: "og:description", content: "Cerita di balik Jesika's Flower, florist yang merangkai setiap rasa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
      <img src={anggrek.url} alt="Anggrek bulan ungu" className="aspect-square w-full rounded-3xl object-cover shadow-elegant" />
      <div className="space-y-5">
        <h1 className="font-display text-4xl">Tentang Jesika's Flower</h1>
        <p className="text-muted-foreground">Jesika's Flower lahir dari kecintaan pada keindahan bunga dan makna di balik setiap kelopaknya. Kami memilih bunga segar setiap pagi dan merangkainya dengan tangan untuk momen paling berharga dalam hidupmu.</p>
        <p className="text-muted-foreground">Dari buket romantis, ucapan duka cita, hingga hadiah wisuda — setiap pesanan kami kirim dengan kartu ucapan personal dan perhatian penuh.</p>
        <div className="grid grid-cols-3 gap-4 pt-4">
          {[["10+", "Jenis bunga"], ["3", "Opsi kirim"], ["100%", "Segar"]].map(([a, b]) => (
            <div key={b} className="rounded-2xl bg-secondary p-4 text-center"><p className="font-display text-2xl text-primary">{a}</p><p className="text-xs text-muted-foreground">{b}</p></div>
          ))}
        </div>
      </div>
    </div>
  ),
});
