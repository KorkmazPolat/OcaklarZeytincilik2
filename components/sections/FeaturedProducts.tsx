import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";
export default function FeaturedProducts() {
  const featured = [
    "siyah-kuru-sele",
    "soguk-sikim-1l",
    "yesil-cizik",
    "ezine-peyniri",
  ].map((id) => products.find((product) => product.id === id)!);
  return (
    <section
      id="secilen-urunler"
      className="site-container scroll-mt-32 py-14 md:py-20"
      aria-labelledby="featured-title"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <span className="eyebrow mb-3">Sofranın favorileri</span>
          <h2 id="featured-title" className="section-title">
            Bir kez tadınca, hep sofranızda.
          </h2>
        </div>
        <Link
          href="/urunler"
          className="border-b border-[var(--color-zeytun)] pb-1.5 text-sm font-bold text-[var(--color-zeytun)]"
        >
          Tüm ürünleri incele
        </Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-[#697266]">
        Güncel fiyat, stok ve teslimat bilgilerini WhatsApp üzerinden birlikte
        netleştirelim.
      </p>
    </section>
  );
}
