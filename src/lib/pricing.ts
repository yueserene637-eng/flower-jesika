export const SHIPPING_OPTIONS = [
  { id: "instan", label: "Instan Kurir", cost: 25000 },
  { id: "reguler", label: "Reguler", cost: 15000 },
  { id: "ambil", label: "Ambil di Toko", cost: 0 },
] as const;

export type ShippingId = (typeof SHIPPING_OPTIONS)[number]["id"];

export const PROMO_CODES: Record<string, number> = { JESIKA10: 0.1 };

export function promoRate(code: string): number {
  return PROMO_CODES[code.trim().toUpperCase()] ?? 0;
}

export function shippingCost(id: ShippingId): number {
  return SHIPPING_OPTIONS.find((s) => s.id === id)?.cost ?? 0;
}

export function calcTotals(subtotal: number, shipping: ShippingId, promo: string) {
  const discount = Math.round(subtotal * promoRate(promo));
  const ship = shippingCost(shipping);
  return { subtotal, discount, shipping: ship, total: subtotal - discount + ship };
}

export const formatRupiah = (n: number) =>
  "Rp " + new Intl.NumberFormat("id-ID").format(n);
