import { pageMetadata } from "@/lib/metadata";
import { whatsappLink } from "@/lib/whatsapp";
import ContactComposer from "@/components/sections/ContactComposer";
import ContactMap from "@/components/sections/ContactMap";
import { SITE_CONFIG } from "@/lib/constants";
import { MessageCircle, MapPin, Phone, Clock } from "lucide-react";
import Link from "next/link";
export const metadata = pageMetadata(
  "İletişim ve konum",
  "Ocaklar Zeytincilik ile iletişime geçin. Ürün, stok ve teslimat sorularınızı WhatsApp üzerinden bize iletin.",
  "/iletisim",
);
export default function IletisimPage() {
  return (
    <div className="bg-white pb-6 pt-[108px]">
      <header className="site-container pb-10 pt-8 md:pt-12">
        <nav
          aria-label="İçerik yolu"
          className="mb-7 flex gap-2 text-sm text-[#697266]"
        >
          <Link href="/" className="hover:underline">
            Ana sayfa
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">İletişim</span>
        </nav>
        <span className="eyebrow mb-4">Bir merhaba kadar yakınız</span>
        <h1 className="section-title mb-5">Güzel bir sohbetle başlayalım.</h1>
        <p className="max-w-xl leading-relaxed text-[#697266]">
          Ürün seçerken bir sorunuz mu var? Sofranıza en uygun lezzeti birlikte
          bulalım.
        </p>
      </header>
      <div className="site-container mb-16 grid gap-10 lg:grid-cols-2 lg:gap-20">
        <section aria-labelledby="contact-info-title" className="py-4">
          <h2
            id="contact-info-title"
            className="mb-8 font-[family-name:var(--font-playfair-display)] text-2xl"
          >
            Bize ulaşın, tanışalım.
          </h2>
          <ul className="mb-8 space-y-6">
            {[
              { icon: MapPin, label: "Dükkânımız", value: SITE_CONFIG.address },
              { icon: Phone, label: "Telefon", value: SITE_CONFIG.phone },
              {
                icon: Clock,
                label: "Çalışma saatleri",
                value: SITE_CONFIG.workingHours,
              },
            ].map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--color-saman)] text-[var(--color-zeytun)]">
                  <Icon size={21} strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="mb-1 text-sm font-bold">{label}</h3>
                  {label === "Telefon" ? (
                    <a
                      href={`tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, "")}`}
                      className="text-[#697266] hover:underline"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="leading-relaxed text-[#697266]">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <a
            href={whatsappLink("Merhaba, bilgi almak istiyorum.")}
            target="_blank"
            rel="noopener noreferrer"
            className="button-primary"
          >
            <MessageCircle size={19} />
            WhatsApp’tan konuşalım
          </a>
        </section>
        <ContactComposer />
      </div>
      <ContactMap />
    </div>
  );
}
