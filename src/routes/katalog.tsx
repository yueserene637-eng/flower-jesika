import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/shop/ProductCard";
import { useStore } from "@/lib/store";

const schema = z.object({
  q: z.string().optional(),
  cat: z.string().optional(),
  min: z.number().optional(),
  max: z.number().optional(),
  sort: z.string().optional(),
});

export const Route = createFileRoute("/katalog")({
  validateSearch: schema,
  head: () => ({
    meta: [
      { title: "Katalog Bunga — Jesika's Flower" },
      { name: "description", content: "Temukan mawar, lily, anggrek, tulip, peony dan lainnya." },
      { property: "og:title", content: "Katalog Bunga — Jesika's Flower" },
      { property: "og:description", content: "Temukan mawar, lily, anggrek, tulip, peony dan lainnya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Katalog,
});

function Katalog() {
  const { products } = useStore();
  const s = Route.useSearch();
  const navigate = Route.useNavigate();
  const set = (patch: Partial<z.infer<typeof schema>>) => void navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true });
  const cats = [...new Set(products.map((p) => p.category))];
  const q = (s.q ?? "").toLowerCase();
  let list = products.filter(
    (p) =>
      (!q || p.name.toLowerCase().includes(q) || p.scientificName.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) &&
      (!s.cat || p.category === s.cat) &&
      (s.min === undefined || p.price >= s.min) &&
      (s.max === undefined || p.price <= s.max),
  );
  const sort = s.sort ?? "terbaru";
  list = [...list].sort((a, b) => (sort === "termurah" ? a.price - b.price : sort === "termahal" ? b.price - a.price : b.createdAt.localeCompare(a.createdAt)));
  const num = (v: string) => (v === "" ? undefined : Number(v));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl">Katalog Bunga</h1>
      <p className="mt-1 text-muted-foreground">{list.length} bunga ditemukan</p>
      <div className="mt-6 grid gap-3 rounded-2xl bg-soft p-4 sm:grid-cols-2 lg:grid-cols-5">
        <Input aria-label="Cari" placeholder="Cari nama bunga..." value={s.q ?? ""} onChange={(e) => set({ q: e.target.value || undefined })} />
        <Select value={s.cat ?? "all"} onValueChange={(v) => set({ cat: v === "all" ? undefined : v })}>
          <SelectTrigger aria-label="Kategori"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Kategori</SelectItem>
            {cats.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
        <Input type="number" aria-label="Harga minimum" placeholder="Harga min" value={s.min ?? ""} onChange={(e) => set({ min: num(e.target.value) })} />
        <Input type="number" aria-label="Harga maksimum" placeholder="Harga maks" value={s.max ?? ""} onChange={(e) => set({ max: num(e.target.value) })} />
        <Select value={sort} onValueChange={(v) => set({ sort: v })}>
          <SelectTrigger aria-label="Urutkan"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="terbaru">Terbaru</SelectItem>
            <SelectItem value="termurah">Harga Terendah</SelectItem>
            <SelectItem value="termahal">Harga Tertinggi</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {list.length === 0 ? (
        <div className="py-20 text-center text-muted-foreground">
          Tidak ada bunga yang cocok. <Button variant="link" onClick={() => void navigate({ to: ".", search: {} })}>Reset filter</Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </div>
  );
}
