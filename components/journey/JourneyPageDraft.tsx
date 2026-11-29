import Link from "next/link";
import { Leaf } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import JourneyExperience from "@/components/journey/JourneyExperience";
export const metadata = pageMetadata(
  "Zeytinin Yolculuğu",
  "Zeytinin ağaçtan şişeye uzanan yolculuğunu etkileşimli 3B animasyonla keşfedin. Hasat, ayıklama, yıkama, kırma, yoğurma, sıkım ve dolum.",
  "/zeytinin-yolculugu",
);
export default function JourneyPageDraft() {
  return (
    <div className="bg-white pb-16 pt-[108px]">
      <header className="site-container pb-8 pt-8 md:pt-12">
        <nav
          aria-label="İçerik yolu"
          className="mb-7 flex gap-2 text-sm text-[#697266]"
        >
          <Link href="/" className="hover:underline">
            Ana sayfa
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Zeytinin yolculuğu</span>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="eyebrow mb-3">Bir damlanın ardındaki emek</span>
            <h1 className="section-title mb-4">
              Ağaçta başlar.
              <br className="sm:hidden" /> Sofranızda hayat bulur.
            </h1>
            <p className="max-w-2xl leading-relaxed text-[#697266]">
              Bir zeytinin yolculuğuna eşlik edin. Daldan ilk meyveyi toplayın,
              her adımı izleyin ve sonunda şişeye ulaşan emeği keşfedin.
            </p>
          </div>
          <span className="flex items-center gap-2 rounded-full border border-[var(--color-saman)] px-4 py-2.5 text-sm text-[var(--color-zeytun)]">
            <Leaf size={16} /> Etkileşimli 3B hikâye
          </span>
        </div>
      </header>
      <div className="site-container">
        <JourneyExperience />
      </div>
      <section
        className="site-container mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--color-saman)] pt-10"
        aria-labelledby="journey-products-title"
      >
        <div>
          <h2
            id="journey-products-title"
            className="font-[family-name:var(--font-playfair-display)] text-2xl"
          >
            Şimdi bu hikâyenin lezzetiyle tanışın.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#697266]">
            Zeytin ve zeytinyağı çeşitlerimizi keşfedin; merak ettiklerinizi
            bize sorun.
          </p>
        </div>
        <Link href="/urunler?kategori=zeytinyagi" className="button-primary">
          Zeytinyağlarını keşfet
        </Link>
      </section>
    </div>
  );
}
