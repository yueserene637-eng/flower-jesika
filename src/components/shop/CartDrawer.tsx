import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { SHIPPING_OPTIONS, calcTotals, formatRupiah, promoRate, type ShippingId } from "@/lib/pricing";
import { useStore } from "@/lib/store";

const PAYMENTS = ["Transfer Bank", "QRIS", "COD"];

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty, removeFromCart, placeOrder, session } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState<"cart" | "checkout">("cart");
  const [cardMessage, setCardMessage] = useState("");
  const [shipping, setShipping] = useState<ShippingId>("reguler");
  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState("");
  const [payment, setPayment] = useState("Transfer Bank");
  const [form, setForm] = useState({ customerName: "", whatsapp: "", address: "", deliveryDate: "", deliveryTime: "" });

  const subtotal = cart.reduce((s, c) => s + c.price * c.quantity, 0);
  const t = calcTotals(subtotal, shipping, promo);
  const shipLabel = SHIPPING_OPTIONS.find((s) => s.id === shipping)?.label ?? "";

  const applyPromo = () => {
    if (promoRate(promoInput) > 0) { setPromo(promoInput); toast.success("Kode promo diterapkan"); }
    else { setPromo(""); toast.error("Kode promo tidak valid"); }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const order = placeOrder({ ...form, cardMessage, shippingMethod: shipLabel, paymentMethod: payment, subtotal, shippingCost: t.shipping, discount: t.discount, total: t.total });
    toast.success(`Pesanan ${order.id} berhasil dibuat!`);
    setStep("cart"); setCardMessage(""); setPromo(""); setPromoInput("");
    setForm({ customerName: "", whatsapp: "", address: "", deliveryDate: "", deliveryTime: "" });
    setCartOpen(false);
    if (session) void navigate({ to: "/pesanan" });
  };

  const f = (k: keyof typeof form) => ({ value: form[k], onChange: (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value }) });

  return (
    <Sheet open={cartOpen} onOpenChange={(v) => { setCartOpen(v); if (!v) setStep("cart"); }}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b p-5">
          <SheetTitle className="font-display text-2xl">{step === "cart" ? "Keranjang Belanja" : "Checkout"}</SheetTitle>
          <SheetDescription>{step === "cart" ? `${cart.length} jenis bunga` : "Lengkapi data pengiriman"}</SheetDescription>
        </SheetHeader>
        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <ShoppingBag className="size-12 text-accent" />
            <p className="text-muted-foreground">Keranjangmu masih kosong.</p>
            <Button onClick={() => { setCartOpen(false); void navigate({ to: "/katalog" }); }}>Jelajahi Koleksi</Button>
          </div>
        ) : step === "cart" ? (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {cart.map((c) => (
                <div key={c.id} className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-3">
                  <img src={c.imageUrl} alt={c.name} className="size-16 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <p className="truncate font-medium">{c.name}</p>
                    <p className="text-sm text-muted-foreground">{formatRupiah(c.price)}</p>
                    <div className="mt-1 flex items-center gap-1">
                      <Button size="icon" variant="outline" className="size-7" aria-label="Kurangi" onClick={() => setQty(c.id, c.quantity - 1)}><Minus /></Button>
                      <span className="w-8 text-center text-sm font-medium">{c.quantity}</span>
                      <Button size="icon" variant="outline" className="size-7" aria-label="Tambah" onClick={() => setQty(c.id, c.quantity + 1)}><Plus /></Button>
                    </div>
                  </div>
                  <Button size="icon" variant="ghost" aria-label={`Hapus ${c.name}`} onClick={() => removeFromCart(c.id)}><Trash2 /></Button>
                </div>
              ))}
              <Separator />
              <div className="space-y-1.5">
                <Label htmlFor="card-msg">Pesan Kartu Ucapan</Label>
                <Textarea id="card-msg" placeholder="Selamat ulang tahun, sayang..." value={cardMessage} onChange={(e) => setCardMessage(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Pengiriman</Label>
                <RadioGroup value={shipping} onValueChange={(v) => setShipping(v as ShippingId)}>
                  {SHIPPING_OPTIONS.map((s) => (
                    <label key={s.id} className="flex cursor-pointer items-center justify-between rounded-lg border p-3 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-secondary">
                      <span className="flex items-center gap-2 text-sm"><RadioGroupItem value={s.id} /> {s.label}</span>
                      <span className="text-sm font-medium">{s.cost ? formatRupiah(s.cost) : "Gratis"}</span>
                    </label>
                  ))}
                </RadioGroup>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="promo">Kode Promo</Label>
                <div className="flex gap-2">
                  <Input id="promo" placeholder="JESIKA10" value={promoInput} onChange={(e) => setPromoInput(e.target.value)} />
                  <Button variant="secondary" onClick={applyPromo}>Pakai</Button>
                </div>
              </div>
            </div>
            <Summary t={t} />
            <div className="p-5 pt-0"><Button className="w-full" size="lg" onClick={() => setStep("checkout")}>Lanjut ke Checkout</Button></div>
          </>
        ) : (
          <form onSubmit={submit} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              <div className="space-y-1.5"><Label htmlFor="co-name">Nama Penerima</Label><Input id="co-name" required {...f("customerName")} /></div>
              <div className="space-y-1.5"><Label htmlFor="co-wa">No. WhatsApp</Label><Input id="co-wa" type="tel" required placeholder="08xxxxxxxxxx" {...f("whatsapp")} /></div>
              <div className="space-y-1.5"><Label htmlFor="co-addr">Alamat Lengkap</Label><Textarea id="co-addr" required {...f("address")} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5"><Label htmlFor="co-date">Tanggal Kirim</Label><Input id="co-date" type="date" required {...f("deliveryDate")} /></div>
                <div className="space-y-1.5"><Label htmlFor="co-time">Jam Kirim</Label><Input id="co-time" type="time" required {...f("deliveryTime")} /></div>
              </div>
              <div className="space-y-2">
                <Label>Metode Pembayaran</Label>
                <RadioGroup value={payment} onValueChange={setPayment} className="grid grid-cols-3 gap-2">
                  {PAYMENTS.map((p) => (
                    <label key={p} className="flex cursor-pointer items-center gap-2 rounded-lg border p-2.5 text-sm has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-secondary"><RadioGroupItem value={p} /> {p}</label>
                  ))}
                </RadioGroup>
              </div>
            </div>
            <Summary t={t} />
            <div className="grid grid-cols-[auto_1fr] gap-2 p-5 pt-0">
              <Button type="button" variant="outline" onClick={() => setStep("cart")}>Kembali</Button>
              <Button type="submit" size="lg">Buat Pesanan</Button>
            </div>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
}

function Summary({ t }: { t: ReturnType<typeof calcTotals> }) {
  return (
    <div className="space-y-1.5 border-t bg-muted/60 p-5 text-sm">
      <Row l="Subtotal" r={formatRupiah(t.subtotal)} />
      <Row l="Pengiriman" r={t.shipping ? formatRupiah(t.shipping) : "Gratis"} />
      {t.discount > 0 && <Row l="Diskon promo" r={"- " + formatRupiah(t.discount)} />}
      <div className="flex justify-between pt-1 text-base font-semibold"><span>Total</span><span className="text-primary">{formatRupiah(t.total)}</span></div>
    </div>
  );
}
const Row = ({ l, r }: { l: string; r: string }) => <div className="flex justify-between text-muted-foreground"><span>{l}</span><span>{r}</span></div>;
