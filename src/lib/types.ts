export interface FlowerProduct {
  id: string;
  name: string;
  scientificName: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  careTips: string;
  imageUrl: string;
  createdAt: string;
}

export interface CartItem extends FlowerProduct {
  quantity: number;
}

export type OrderStatus = "Menunggu Pembayaran" | "Dirangkai" | "Dikirim" | "Selesai";
export const ORDER_STATUSES: OrderStatus[] = ["Menunggu Pembayaran", "Dirangkai", "Dikirim", "Selesai"];

export interface Order {
  id: string;
  userEmail: string;
  customerName: string;
  whatsapp: string;
  address: string;
  deliveryDate: string;
  deliveryTime: string;
  shippingMethod: string;
  paymentMethod: string;
  cardMessage: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface UserSession {
  email: string;
  name: string;
  role: "admin" | "customer";
}

export interface StoredUser extends UserSession {
  password: string;
}
