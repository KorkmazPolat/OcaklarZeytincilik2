"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import { Menu, X, Leaf, ShoppingBag, Search, MapPin } from "lucide-react";
import { useOrder } from "@/components/order/OrderProvider";
const links = [
  { name: "Ana sayfa", href: "/#top" },
  { name: "Ürünlerimiz", href: "/urunler" },
  { name: "Zeytinin yolculuğu", href: "/zeytinin-yolculugu" },
  { name: "Hikâyemiz", href: "/#hikayemiz" },
  { name: "İletişim", href: "/iletisim" },
];
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const { items } = useOrder();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  useEffect(() => {
    if (!isOpen) return;
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggle.current?.focus();
      }
    }
    function outside(event: PointerEvent) {
      if (
        !panel.current?.contains(event.target as Node) &&
        !toggle.current?.contains(event.target as Node)
      )
        setIsOpen(false);
    }
    function resize() {
      if (window.innerWidth >= 1024) setIsOpen(false);
    }
    window.addEventListener("keydown", keydown);
    window.addEventListener("pointerdown", outside);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("keydown", keydown);
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("resize", resize);
    };
  }, [isOpen]);
  const active = (href: string) =>
    (href === "/#top" ? pathname === "/" : href === pathname) ||
    (href === "/urunler" && pathname.startsWith("/urunler/"));
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--color-saman)] bg-white/95 backdrop-blur-xl">
      <div className="border-b border-[var(--color-saman)] text-center text-xs text-[var(--color-zeytun)]">
        <div className="site-container flex h-8 items-center justify-center gap-2">
          <Leaf size={13} aria-hidden="true" />
          <span>Ocaklar’dan sofranıza, doğanın en saf lezzetleri.</span>
          <span className="ml-auto hidden items-center gap-1.5 md:flex">
            <MapPin size={12} aria-hidden="true" /> Balıkesir · Ocaklar
          </span>
        </div>
      </div>
      <div className="site-container flex h-[76px] items-center justify-between gap-3">
        <Link
          href="/#top"
          aria-label="Ocaklar Zeytincilik ana sayfa"
          onClick={() => setIsOpen(false)}
          className="flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-zeytun)]/25 text-[var(--color-zeytun)]">
            <Leaf size={25} strokeWidth={1.35} aria-hidden="true" />
          </span>
          <span>
            <span className="block font-[family-name:var(--font-playfair-display)] text-[26px] leading-none tracking-tight">
              Ocaklar<span className="text-[var(--color-toprak)]">.</span>
            </span>
            <span className="mt-1.5 block text-[9px] font-bold uppercase tracking-[.25em] text-[var(--color-zeytun)]">
              Zeytincilik
            </span>
          </span>
        </Link>
        <nav
          aria-label="Ana menü"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active(link.href) ? "page" : undefined}
              className={`border-b-2 py-2 text-sm transition-colors hover:text-[var(--color-zeytun)] ${active(link.href) ? "border-[var(--color-zeytun)] font-bold text-[var(--color-zeytun)]" : "border-transparent text-[#647064]"}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/urunler#product-search"
            aria-label="Ürün ara"
            className="hidden rounded-full p-3 text-[var(--color-zeytun)] hover:bg-[#f3f6f1] sm:block"
          >
            <Search size={20} />
          </Link>
          <Link
            href="/siparis"
            onClick={() => setIsOpen(false)}
            aria-label={`Sipariş listem, ${count} adet`}
            className="flex min-h-11 items-center gap-2 rounded-lg border border-[var(--color-saman)] px-3 text-sm font-bold hover:bg-[#f3f6f1]"
          >
            <ShoppingBag size={18} aria-hidden="true" />
            <span className="hidden lg:inline">Listem</span>
            <span className="flex min-w-5 items-center justify-center rounded-full bg-[var(--color-zeytun)] px-1.5 py-0.5 text-xs text-white">
              {count}
            </span>
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-label={isOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-3 lg:hidden"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <nav
          ref={panel}
          id="mobile-navigation"
          aria-label="Mobil menü"
          className="absolute inset-x-0 top-full flex flex-col gap-1 border-b border-[var(--color-saman)] bg-white p-5 shadow-lg lg:hidden"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active(link.href) ? "page" : undefined}
              onClick={() => setIsOpen(false)}
              className={`rounded-lg px-4 py-3.5 ${active(link.href) ? "bg-[#f3f6f1] font-bold" : "hover:bg-[#f3f6f1]"}`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/siparis-ve-teslimat"
            onClick={() => setIsOpen(false)}
            className="px-4 py-3.5 text-sm text-[#647064]"
          >
            Sipariş ve teslimat
          </Link>
        </nav>
      )}
    </header>
  );
}
