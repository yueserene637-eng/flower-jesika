import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shop/StatusBadge";
import { formatRupiah } from "@/lib/pricing";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/pesanan")({
  head: () => ({
    meta: [
      { title: "Riwayat Pesanan — Jesika's Flower" },
      { name: "description", content: "Lihat status pesanan bungamu." },
      { property: "og:title", content: "Riwayat Pesanan — Jesika's Flower" },
      { property: "og:description", content: "Lihat status pesanan bungamu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Pesanan,
});

function Pesanan() {
  const { session, orders, setAuthOpen } = useStore();
  if (!session) return (
    <div className="py-24 text-center"><p className="mb-4 text-muted-foreground">Masuk untuk melihat riwayat pesanan.</p><Button onClick={() => setAuthOpen(true)}>Masuk</Button></div>
  );
  const mine = orders.filter((o) => o.userEmail === session.email);
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl">Riwayat Pesanan</h1>
      {mine.length === 0 ? <p className="mt-8 text-muted-foreground">Belum ada pesanan.</p> : (
        <div className="mt-8 space-y-4">
          {mine.map((o) => (
            <div key={o.id} className="rounded-2xl border bg-card p-5 shadow-soft">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                <div className="min-w-0"><p className="font-semibold">{o.id}</p><p className="text-sm text-muted-foreground">{new Date(o.createdAt).toLocaleString("id-ID")}</p></div>
                <StatusBadge status={o.status} />
              </div>
              <ul className="mt-3 space-y-1 text-sm">{o.items.map((i) => <li key={i.id}>{i.quantity}× {i.name}</li>)}</ul>
              <p className="mt-3 text-sm text-muted-foreground">Kirim ke {o.customerName}, {o.deliveryDate} {o.deliveryTime} · {o.shippingMethod} · {o.paymentMethod}</p>
              <p className="mt-2 font-semibold text-primary">{formatRupiah(o.total)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
