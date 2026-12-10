import { useState } from "react";
import { Eye, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatRupiah } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import type { FlowerProduct } from "@/lib/types";

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) return <Badge variant="destructive">Habis</Badge>;
  if (stock < 15) return <Badge variant="secondary">Sisa {stock}</Badge>;
  return <Badge variant="secondary">Tersedia</Badge>;
}

export function ProductCard({ product }: { product: FlowerProduct }) {
  const { addToCart, setCartOpen } = useStore();
  const [open, setOpen] = useState(false);
  const add = () => {
    if (addToCart(product)) {
      toast.success(`${product.name} masuk keranjang`, { action: { label: "Lihat", onClick: () => setCartOpen(true) } });
    } else toast.error("Stok tidak mencukupi");
  };
  return (
    <article className="group overflow-hidden rounded-2xl border bg-card shadow-soft transition hover:-translate-y-1 hover:shadow-elegant">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img src={product.imageUrl} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3"><StockBadge stock={product.stock} /></div>
      </div>
      <div className="space-y-3 p-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-primary">{product.category}</p>
          <h3 className="mt-1 font-display text-xl text-foreground">{product.name}</h3>
          <p className="text-sm italic text-muted-foreground">{product.scientificName}</p>
        </div>
        <p className="text-lg font-semibold text-foreground">{formatRupiah(product.price)}</p>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" onClick={() => setOpen(true)}><Eye /> Lihat Detail</Button>
          <Button size="sm" onClick={add} disabled={product.stock === 0}><Plus /> Keranjang</Button>
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <div className="grid gap-6 sm:grid-cols-2">
            <img src={product.imageUrl} alt={product.name} className="aspect-square w-full rounded-xl object-cover" />
            <div className="space-y-4">
              <DialogHeader>
                <p className="text-xs font-medium uppercase tracking-wider text-primary">{product.category}</p>
                <DialogTitle className="font-display text-2xl">{product.name}</DialogTitle>
                <DialogDescription className="italic">{product.scientificName}</DialogDescription>
              </DialogHeader>
              <p className="text-sm text-muted-foreground">{product.description}</p>
              <div className="rounded-xl bg-secondary p-4">
                <p className="text-sm font-semibold text-secondary-foreground">Cara Perawatan</p>
                <p className="mt-1 text-sm text-muted-foreground">{product.careTips}</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-semibold">{formatRupiah(product.price)}</span>
                <StockBadge stock={product.stock} />
              </div>
              <Button className="w-full" onClick={add} disabled={product.stock === 0}><Plus /> Tambah ke Keranjang</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </article>
  );
}
