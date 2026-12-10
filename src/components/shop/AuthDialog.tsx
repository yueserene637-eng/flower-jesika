import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useStore } from "@/lib/store";
import type { UserSession } from "@/lib/types";

export function AuthDialog() {
  const { authOpen, setAuthOpen, login, register } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const done = (s: UserSession) => {
    setAuthOpen(false);
    setPassword("");
    toast.success(`Selamat datang, ${s.name}!`);
    void navigate({ to: s.role === "admin" ? "/admin" : "/katalog" });
  };
  const onLogin = (e: FormEvent) => {
    e.preventDefault();
    const s = login(email, password);
    if (s) done(s);
    else toast.error("Email atau password salah");
  };
  const onRegister = (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 6) return void toast.error("Password minimal 6 karakter");
    const s = register(name, email, password);
    if (s) done(s);
    else toast.error("Email sudah terdaftar");
  };
  const demo = (e: string, p: string) => { setEmail(e); setPassword(p); };

  return (
    <Dialog open={authOpen} onOpenChange={setAuthOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Jesika's Flower</DialogTitle>
          <DialogDescription>Masuk atau buat akun untuk berbelanja.</DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="masuk">
          <TabsList className="grid w-full grid-cols-2"><TabsTrigger value="masuk">Masuk</TabsTrigger><TabsTrigger value="daftar">Daftar</TabsTrigger></TabsList>
          <TabsContent value="masuk">
            <form onSubmit={onLogin} className="space-y-3 pt-2">
              <div className="space-y-1.5"><Label htmlFor="li-email">Email</Label><Input id="li-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
              <div className="space-y-1.5"><Label htmlFor="li-pass">Password</Label><Input id="li-pass" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></div>
              <Button type="submit" className="w-full">Masuk</Button>
              <div className="rounded-xl bg-secondary p-3">
                <p className="mb-2 text-xs font-medium text-secondary-foreground">Akun demo (1-klik isi otomatis)</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => demo("admin@jesikaflower.com", "admin123")}>Demo Admin</Button>
                  <Button type="button" variant="outline" size="sm" onClick={() => demo("pelanggan@jesikaflower.com", "user123")}>Demo Pelanggan</Button>
                </div>
              </div>
            </form>
          </TabsContent>
          <TabsContent value="daftar">
            <form onSubmit={onRegister} className="space-y-3 pt-2">
              <div className="space-y-1.5"><Label htmlFor="rg-name">Nama Lengkap</Label><Input id="rg-name" required value={name} onChange={(e) => setName(e.target.value)} /></div>
              <div className="space-y-1.5"><Label htmlFor="rg-email">Email</Label><Input id="rg-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></div>
              <div className="space-y-1.5"><Label htmlFor="rg-pass">Password</Label><Input id="rg-pass" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></div>
              <Button type="submit" className="w-full">Buat Akun</Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
