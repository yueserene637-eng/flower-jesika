import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Package, Pencil, Plus, ShoppingCart, Trash2, Wallet } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { formatRupiah } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import { ORDER_STATUSES, type FlowerProduct, type OrderStatus } from "@/lib/types";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Dashboard Admin — Jesika's Flower" },
      { name: "description", content: "Kelola produk dan pesanan." },
      { property: "og:title", content: "Dashboard Admin — Jesika's Flower" },
      { property: "og:description", content: "Kelola produk dan pesanan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

const empty: FlowerProduct = { id: "", name: "", scientificName: "", category: "", price: 0, stock: 0, description: "", careTips: "", imageUrl: "", createdAt: "" };

function Admin() {
  const { session, products, orders, deleteProduct, saveProduct, setOrderStatus, setAuthOpen } = useStore();
  const [editing, setEditing] = useState<FlowerProduct | null>(null);

  if (session?.role !== "admin")
    return (
      <div className="py-24 text-center">
        <p className="mb-4 text-muted-foreground">Halaman ini hanya untuk admin.</p>
        <Button onClick={() => setAuthOpen(true)}>Masuk sebagai Admin</Button>
      </div>
    );

  const revenue = orders.filter((o) => o.status !== "Menunggu Pembayaran").reduce((s, o) => s + o.total, 0);
  const low = products.filter((p) => p.stock < 10);
  const days = [...Array(7)].map((_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    return { day: d.toLocaleDateString("id-ID", { weekday: "short" }), total: orders.filter((o) => o.createdAt.slice(0, 10) === key).reduce((s, o) => s + o.total, 0) };
  });
  const stats = [
    { l: "Total Pendapatan", v: formatRupiah(revenue), i: Wallet },
    { l: "Total Pesanan", v: orders.length, i: ShoppingCart },
    { l: "Produk Aktif", v: products.filter((p) => p.stock > 0).length, i: Package },
    { l: "Stok Menipis", v: low.length, i: AlertTriangle },
  ];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    saveProduct({ ...editing, id: editing.id || "p" + Date.now(), createdAt: editing.createdAt || new Date().toISOString() });
    toast.success(editing.id ? "Produk diperbarui" : "Bunga baru ditambahkan");
    setEditing(null);
  };
  const field = (k: keyof FlowerProduct, label: string, type = "text") => (
    <div className="space-y-1.5">
      <Label htmlFor={"f-" + k}>{label}</Label>
      <Input id={"f-" + k} type={type} required={k !== "scientificName"} value={editing?.[k] ?? ""} onChange={(e) => editing && setEditing({ ...editing, [k]: type === "number" ? Number(e.target.value) : e.target.value })} />
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl">Dashboard Admin</h1>
      <Tabs defaultValue="ringkasan" className="mt-6">
        <TabsList><TabsTrigger value="ringkasan">Ringkasan</TabsTrigger><TabsTrigger value="produk">Produk</TabsTrigger><TabsTrigger value="pesanan">Pesanan</TabsTrigger></TabsList>

        <TabsContent value="ringkasan" className="space-y-6 pt-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(({ l, v, i: I }) => (
              <div key={l} className="rounded-2xl border bg-card p-5 shadow-soft">
                <div className="flex items-center justify-between text-sm text-muted-foreground">{l}<I className="size-5 text-primary" /></div>
                <p className="mt-2 text-2xl font-semibold">{v}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border bg-card p-5 shadow-soft">
            <p className="mb-4 font-semibold">Penjualan 7 Hari Terakhir</p>
            <ChartContainer config={{ total: { label: "Penjualan", color: "var(--primary)" } }} className="h-64 w-full">
              <BarChart data={days}><CartesianGrid vertical={false} /><XAxis dataKey="day" tickLine={false} axisLine={false} /><ChartTooltip content={<ChartTooltipContent />} /><Bar dataKey="total" fill="var(--color-total)" radius={6} /></BarChart>
            </ChartContainer>
          </div>
        </TabsContent>

        <TabsContent value="produk" className="pt-4">
          <div className="mb-4 flex justify-end"><Button onClick={() => setEditing({ ...empty })}><Plus /> Tambah Bunga Baru</Button></div>
          <div className="overflow-x-auto rounded-2xl border bg-card">
            <Table>
              <TableHeader><TableRow><TableHead>Bunga</TableHead><TableHead>Kategori</TableHead><TableHead>Harga</TableHead><TableHead>Stok</TableHead><TableHead className="text-right">Aksi</TableHead></TableRow></TableHeader>
              <TableBody>
                {products.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell><div className="flex items-center gap-3">{p.imageUrl && <img src={p.imageUrl} alt="" className="size-10 rounded-md object-cover" />}<span className="font-medium">{p.name}</span></div></TableCell>
                    <TableCell>{p.category}</TableCell>
                    <TableCell>{formatRupiah(p.price)}</TableCell>
                    <TableCell className={p.stock < 10 ? "font-semibold text-destructive" : ""}>{p.stock}</TableCell>
                    <TableCell className="text-right">
                      <Button size="icon" variant="ghost" aria-label={`Edit ${p.name}`} onClick={() => setEditing(p)}><Pencil /></Button>
                      <Button size="icon" variant="ghost" aria-label={`Hapus ${p.name}`} onClick={() => { if (confirm(`Hapus ${p.name}?`)) { deleteProduct(p.id); toast.success("Produk dihapus"); } }}><Trash2 /></Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="pesanan" className="space-y-4 pt-4">
          {orders.length === 0 && <p className="text-muted-foreground">Belum ada pesanan masuk.</p>}
          {orders.map((o) => (
            <div key={o.id} className="rounded-2xl border bg-card p-5 shadow-soft">
              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px]">
                <div className="min-w-0 space-y-1 text-sm">
                  <p className="text-base font-semibold">{o.id} · {formatRupiah(o.total)}</p>
                  <p className="text-muted-foreground">{new Date(o.createdAt).toLocaleString("id-ID")} · {o.paymentMethod} · {o.shippingMethod}</p>
                  <p><b>Penerima:</b> {o.customerName} ({o.whatsapp})</p>
                  <p><b>Alamat:</b> {o.address}</p>
                  <p><b>Kirim:</b> {o.deliveryDate} {o.deliveryTime}</p>
                  <p><b>Item:</b> {o.items.map((i) => `${i.quantity}× ${i.name}`).join(", ")}</p>
                  {o.cardMessage && <p className="rounded-lg bg-secondary p-2 italic">“{o.cardMessage}”</p>}
                </div>
                <Select value={o.status} onValueChange={(v) => setOrderStatus(o.id, v as OrderStatus)}>
                  <SelectTrigger aria-label={`Status ${o.id}`}><SelectValue /></SelectTrigger>
                  <SelectContent>{ORDER_STATUSES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
          ))}
        </TabsContent>
      </Tabs>

      <Dialog open={!!editing} onOpenChange={(v) => !v && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editing?.id ? "Edit Bunga" : "Tambah Bunga Baru"}</DialogTitle></DialogHeader>
          <form onSubmit={submit} className="space-y-3">
            {field("name", "Nama")}
            {field("scientificName", "Nama Ilmiah")}
            {field("category", "Kategori")}
            <div className="grid grid-cols-2 gap-3">{field("price", "Harga (Rp)", "number")}{field("stock", "Stok", "number")}</div>
            {field("imageUrl", "URL Gambar")}
            <div className="space-y-1.5"><Label htmlFor="f-desc">Deskripsi</Label><Textarea id="f-desc" value={editing?.description ?? ""} onChange={(e) => editing && setEditing({ ...editing, description: e.target.value })} /></div>
            <div className="space-y-1.5"><Label htmlFor="f-care">Cara Perawatan</Label><Textarea id="f-care" value={editing?.careTips ?? ""} onChange={(e) => editing && setEditing({ ...editing, careTips: e.target.value })} /></div>
            <DialogFooter><Button type="submit">Simpan</Button></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
