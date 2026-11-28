import type { Category } from "@/data/products";
const labels: Record<Category, string> = {
  zeytin: "Zeytin",
  zeytinyagi: "Zeytinyağı",
  sabun: "Doğal sabun",
  peynir: "Yöresel peynir",
  diger: "Diğer",
};
export default function CategoryBadge({
  category,
  className = "",
}: {
  category: Category;
  className?: string;
}) {
  return (
    <span
      className={`inline-block text-xs font-bold uppercase tracking-[.12em] text-[var(--color-zeytun)] ${className}`}
    >
      {labels[category]}
    </span>
  );
}
