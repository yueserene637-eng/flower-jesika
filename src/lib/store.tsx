import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { DEMO_USERS, INITIAL_PRODUCTS } from "./data";
import type { CartItem, FlowerProduct, Order, OrderStatus, StoredUser, UserSession } from "./types";

const KEY = "jesika-flower-v1";

interface Persisted {
  products: FlowerProduct[];
  cart: CartItem[];
  orders: Order[];
  users: StoredUser[];
  session: UserSession | null;
}

const initial: Persisted = { products: INITIAL_PRODUCTS, cart: [], orders: [], users: DEMO_USERS, session: null };

interface Store extends Persisted {
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  authOpen: boolean;
  setAuthOpen: (v: boolean) => void;
  addToCart: (p: FlowerProduct) => boolean;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  placeOrder: (o: Omit<Order, "id" | "createdAt" | "status" | "items" | "userEmail">) => Order;
  login: (email: string, password: string) => UserSession | null;
  register: (name: string, email: string, password: string) => UserSession | null;
  logout: () => void;
  saveProduct: (p: FlowerProduct) => void;
  deleteProduct: (id: string) => void;
  setOrderStatus: (id: string, s: OrderStatus) => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Persisted>(initial);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setData({ ...initial, ...(JSON.parse(raw) as Partial<Persisted>) });
    } catch {
      /* ignore broken storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(data));
  }, [data, ready]);

  const addToCart = useCallback(
    (p: FlowerProduct) => {
      const inCart = data.cart.find((c) => c.id === p.id)?.quantity ?? 0;
      const stock = data.products.find((x) => x.id === p.id)?.stock ?? 0;
      if (inCart + 1 > stock) return false;
      setData((d) => ({
        ...d,
        cart: inCart
          ? d.cart.map((c) => (c.id === p.id ? { ...c, quantity: c.quantity + 1 } : c))
          : [...d.cart, { ...p, quantity: 1 }],
      }));
      return true;
    },
    [data.cart, data.products],
  );

  const value: Store = useMemo(
    () => ({
      ...data,
      cartOpen,
      setCartOpen,
      authOpen,
      setAuthOpen,
      addToCart,
      setQty: (id, qty) =>
        setData((d) => {
          const stock = d.products.find((p) => p.id === id)?.stock ?? 0;
          const q = Math.min(Math.max(qty, 0), stock);
          return {
            ...d,
            cart: q === 0 ? d.cart.filter((c) => c.id !== id) : d.cart.map((c) => (c.id === id ? { ...c, quantity: q } : c)),
          };
        }),
      removeFromCart: (id) => setData((d) => ({ ...d, cart: d.cart.filter((c) => c.id !== id) })),
      placeOrder: (o) => {
        const order: Order = {
          ...o,
          id: "JF-" + Date.now().toString(36).toUpperCase(),
          createdAt: new Date().toISOString(),
          status: "Menunggu Pembayaran",
          items: data.cart,
          userEmail: data.session?.email ?? "tamu",
        };
        setData((d) => ({
          ...d,
          orders: [order, ...d.orders],
          cart: [],
          products: d.products.map((p) => {
            const it = d.cart.find((c) => c.id === p.id);
            return it ? { ...p, stock: Math.max(0, p.stock - it.quantity) } : p;
          }),
        }));
        return order;
      },
      login: (email, password) => {
        const u = data.users.find((x) => x.email.toLowerCase() === email.trim().toLowerCase() && x.password === password);
        if (!u) return null;
        const session: UserSession = { email: u.email, name: u.name, role: u.role };
        setData((d) => ({ ...d, session }));
        return session;
      },
      register: (name, email, password) => {
        if (data.users.some((x) => x.email.toLowerCase() === email.trim().toLowerCase())) return null;
        const u: StoredUser = { name, email: email.trim(), password, role: "customer" };
        const session: UserSession = { email: u.email, name, role: "customer" };
        setData((d) => ({ ...d, users: [...d.users, u], session }));
        return session;
      },
      logout: () => setData((d) => ({ ...d, session: null })),
      saveProduct: (p) =>
        setData((d) => ({
          ...d,
          products: d.products.some((x) => x.id === p.id) ? d.products.map((x) => (x.id === p.id ? p : x)) : [p, ...d.products],
        })),
      deleteProduct: (id) => setData((d) => ({ ...d, products: d.products.filter((p) => p.id !== id), cart: d.cart.filter((c) => c.id !== id) })),
      setOrderStatus: (id, s) => setData((d) => ({ ...d, orders: d.orders.map((o) => (o.id === id ? { ...o, status: s } : o)) })),
    }),
    [data, cartOpen, authOpen, addToCart],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be inside StoreProvider");
  return s;
}
