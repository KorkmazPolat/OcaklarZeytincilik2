import Image from "next/image";
import type { Category } from "@/data/products";
const visuals: Record<Category, { src: string; label: string }> = {
  zeytin: { src: "/images/category-olives.webp", label: "Zeytin" },
  zeytinyagi: { src: "/images/category-oil.webp", label: "Zeytinyağı" },
  peynir: { src: "/images/category-cheese.webp", label: "Peynir" },
  sabun: { src: "/images/category-soap.webp", label: "Doğal sabun" },
  diger: { src: "/images/sofra-hero.webp", label: "Yöresel ürün" },
};
export default function ProductVisual({
  category,
  name,
  image: imageSource,
}: {
  category: Category;
  name: string;
  image?: string;
}) {
  const { src: fallbackSrc, label } = visuals[category];
  const src = imageSource ?? fallbackSrc;
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[#fafbf8]">
      <Image
        src={src}
        alt={`${name} için ${label.toLocaleLowerCase("tr-TR")} kategorisine ait temsili sunum`}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
      />
      <span className="absolute bottom-2 right-2 rounded-full bg-white/85 px-2 py-1 text-xs text-[#697266]">
        Temsili görsel
      </span>
    </div>
  );
}
