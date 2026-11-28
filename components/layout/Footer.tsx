import Link from "next/link";
import { Leaf, MapPin, Phone, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { whatsappLink } from "@/lib/whatsapp";
export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-saman)] bg-white pb-7 pt-12">
      <div className="site-container">
        <div className="mb-10 grid gap-10 md:grid-cols-[1.3fr_1fr_1.2fr]">
          <div>
            <Link
              href="/#top"
              className="mb-5 inline-flex items-center gap-2.5"
            >
              <Leaf
                size={29}
                strokeWidth={1.4}
                className="text-[var(--color-zeytun)]"
              />
              <span className="font-[family-name:var(--font-playfair-display)] text-2xl">
                Ocaklar<span className="text-[var(--color-toprak)]">.</span>
              </span>
              <span className="border-l border-[var(--color-saman)] pl-3 text-xs tracking-wider">
                ZEYTİNCİLİK
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-[1.85] text-[#697266]">
              Toprağımızdan gelen lezzetleri, sofranızdaki güzel anlarla
              buluşturuyoruz.
            </p>
            <p className="mt-5 font-[family-name:var(--font-playfair-display)] text-lg italic text-[var(--color-zeytun)]">
              İyi lezzetin kökleri doğada.
            </p>
          </div>
          <div>
            <h2 className="mb-5 text-sm font-bold">Keşfetmeye devam edin</h2>
            <ul className="space-y-3 text-sm text-[#697266]">
              {[
                { href: "/urunler", name: "Tüm ürünlerimiz" },
                { href: "/#hikayemiz", name: "Hikâyemiz" },
                { href: "/zeytinin-yolculugu", name: "Zeytinin yolculuğu" },
                { href: "/siparis-ve-teslimat", name: "Sipariş ve teslimat" },
                { href: "/iletisim", name: "İletişim ve konum" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[var(--color-zeytun)] hover:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-5 text-sm font-bold">
              Bir merhaba kadar yakınız
            </h2>
            <address className="space-y-4 text-sm not-italic text-[#697266]">
              <p className="flex gap-3">
                <MapPin
                  size={17}
                  className="shrink-0 text-[var(--color-zeytun)]"
                />
                {SITE_CONFIG.address}
              </p>
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-3 hover:underline"
              >
                <Phone size={17} className="text-[var(--color-zeytun)]" />
                {SITE_CONFIG.phone}
              </a>
              <a
                href={whatsappLink("Merhaba, sitenizden ulaşıyorum.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-bold text-[var(--color-zeytun)] hover:underline"
              >
                <MessageCircle size={17} />
                WhatsApp’tan konuşalım
              </a>
            </address>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 border-t border-[var(--color-saman)] pt-6 text-xs leading-relaxed text-[#697266] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.shopName}. Tüm hakları
            saklıdır.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <span>{SITE_CONFIG.workingHours}</span>
            <Link href="/gizlilik" className="hover:underline">
              Site kullanımı ve gizlilik
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
