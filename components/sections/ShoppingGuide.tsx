import Link from "next/link";
import { Search, ListPlus, MessageCircle } from "lucide-react";
const steps = [
  {
    icon: Search,
    title: "Lezzetinizi keşfedin",
    description: "Kategorilere göz atın, sofranıza yakışan ürünleri bulun.",
  },
  {
    icon: ListPlus,
    title: "Listenizi hazırlayın",
    description:
      "Ambalaj ve adet seçin. Beğendiklerinizi tek bir listede toplayın.",
  },
  {
    icon: MessageCircle,
    title: "Birlikte netleştirelim",
    description:
      "Listenizi WhatsApp’ta açın; fiyat, stok ve teslimatı bize sorun.",
  },
];
export default function ShoppingGuide() {
  return (
    <section className="bg-white py-14 md:py-20" aria-labelledby="guide-title">
      <div className="site-container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="eyebrow mb-3">Dükkânımız kadar yakın</span>
            <h2 id="guide-title" className="section-title">
              Güzel bir sofra, üç kolay adım.
            </h2>
          </div>
          <Link
            href="/siparis-ve-teslimat"
            className="border-b border-[var(--color-zeytun)] pb-1.5 text-sm font-bold text-[var(--color-zeytun)]"
          >
            Sipariş hakkında bilgi alın
          </Link>
        </div>
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="rounded-xl border border-[var(--color-saman)] bg-white p-7"
            >
              <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#f1f5ec] text-[var(--color-zeytun)]">
                <Icon size={23} strokeWidth={1.5} />
              </span>
              <h3 className="mb-3 font-[family-name:var(--font-playfair-display)] text-xl">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-[#697266]">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
