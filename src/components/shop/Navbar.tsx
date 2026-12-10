import { useEffect, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Flower2, LayoutDashboard, LogOut, Package, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useStore } from "@/lib/store";

export function Navbar() {
  const { cart, setCartOpen, session, setAuthOpen, logout } = useStore();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const count = cart.reduce((s, c) => s + c.quantity, 0);

  useEffect(() => {
    if (!q) return;
    const t = setTimeout(() => void navigate({ to: "/katalog", search: (prev) => ({ ...prev, q }) }), 250);
    return () => clearTimeout(t);
  }, [q, navigate]);

  const link = "text-sm font-medium text-muted-foreground transition hover:text-primary";
  const active = { className: "text-sm font-semibold text-primary" };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground"><Flower2 className="size-5" /></span>
          <span className="font-display text-xl text-foreground">Jesika's Flower</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/" className={link} activeProps={active} activeOptions={{ exact: true }}>Beranda</Link>
          <Link to="/katalog" className={link} activeProps={active}>Katalog</Link>
          <Link to="/tentang" className={link} activeProps={active}>Tentang Kami</Link>
        </nav>
        <div className="relative ml-auto hidden w-full max-w-xs sm:block">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input aria-label="Cari bunga" placeholder="Cari bunga..." value={q} onChange={(e) => setQ(e.target.value)} className="rounded-full bg-muted pl-9" />
        </div>
        <Button variant="ghost" size="icon" className="relative ml-auto sm:ml-0" aria-label="Keranjang belanja" onClick={() => setCartOpen(true)}>
          <ShoppingBag />
          {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{count}</span>}
        </Button>
        {session ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="sm" className="rounded-full"><User /> <span className="hidden sm:inline">{session.name}</span></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{session.email}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {session.role === "admin" && <DropdownMenuItem onClick={() => void navigate({ to: "/admin" })}><LayoutDashboard /> Dashboard Admin</DropdownMenuItem>}
              <DropdownMenuItem onClick={() => void navigate({ to: "/pesanan" })}><Package /> Riwayat Pesanan</DropdownMenuItem>
              <DropdownMenuItem onClick={() => { logout(); void navigate({ to: "/" }); }}><LogOut /> Keluar</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button size="sm" className="rounded-full" onClick={() => setAuthOpen(true)}>Masuk</Button>
        )}
      </div>
    </header>
  );
}
