import Link from "next/link";
import { Leaf, Droplets, Flower2, Milk } from "lucide-react";
import { products } from "@/data/products";
const categories = [
  {
    id: "zeytin",
    label: "Zeytin",
    description: "Kahvaltının vazgeçilmezi",
    icon: Leaf,
  },
  {
    id: "zeytinyagi",
    label: "Zeytinyağı",
    description: "Her damlada bir lezzet",
    icon: Droplets,
  },
  {
    id: "peynir",
    label: "Yöresel peynir",
    description: "Sofralara geleneksel bir tat",
    icon: Milk,
  },
  {
    id: "sabun",
    label: "Doğal sabun",
    description: "Zeytinin başka bir güzelliği",
    icon: Flower2,
  },
];
export default function CategorySection() {
  return (
    <section
      className="site-container pt-14 md:pt-16"
      aria-labelledby="categories-title"
    >
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2
          id="categories-title"
          className="font-[family-name:var(--font-playfair-display)] text-2xl tracking-tight"
        >
          Doğadan gelen, size iyi gelen.
        </h2>
        <span className="text-sm text-[#697266]">
          Sofranızın yeni favorisini bulun
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {categories.map(({ id, label, description, icon: Icon }) => (
          <Link
            key={id}
            href={`/urunler?kategori=${id}`}
            className="group flex flex-col items-start gap-4 rounded-xl border border-[var(--color-saman)] p-5 transition-colors hover:border-[#a9b99c] hover:bg-[#f8faf6] sm:flex-row sm:items-center sm:gap-4 sm:p-6"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f2f5ed] text-[var(--color-zeytun)]">
              <Icon size={24} strokeWidth={1.3} />
            </span>
            <div>
              <h3 className="font-bold">{label}</h3>
              <p className="mt-1 hidden text-xs text-[#697266] xl:block">
                {description}
              </p>
              <p className="mt-1 text-xs text-[#697266]">
                {products.filter((p) => p.category === id).length} çeşit
                keşfedin
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
