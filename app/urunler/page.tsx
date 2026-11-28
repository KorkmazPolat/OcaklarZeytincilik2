import { connection } from "next/server";
import Link from "next/link";
import { Leaf, MessageCircle } from "lucide-react";
import ProductCatalog from "@/components/catalog/ProductCatalog";
export default async function ProductsPage() {
  await connection();
  return (
    <div className="min-h-screen bg-white pb-20 pt-[108px]">
      <header className="site-container pb-10 pt-8 md:pb-12 md:pt-12">
        <nav
          aria-label="İçerik yolu"
          className="mb-7 flex items-center gap-2 text-sm text-[#697266]"
        >
          <Link href="/" className="hover:underline">
            Ana sayfa
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Ürünlerimiz</span>
        </nav>
        <span className="eyebrow mb-4">Doğadan gelen seçkimiz</span>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="section-title mb-5">Sofranıza bir parça Ocaklar.</h1>
            <p className="max-w-2xl leading-relaxed text-[#697266]">
              Kahvaltının ilk lokmasından, yemeğinize son dokunuşa. Size en çok
              yakışan lezzetleri keşfedin.
            </p>
          </div>
          <div className="flex gap-4 text-sm text-[#697266]">
            <span className="flex items-center gap-2">
              <Leaf size={16} />
              Özenli seçim
            </span>
            <span className="flex items-center gap-2">
              <MessageCircle size={16} />
              Doğrudan iletişim
            </span>
          </div>
        </div>
      </header>
      <div className="site-container">
        <ProductCatalog />
      </div>
    </div>
  );
}
