import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
export default function AboutSnippet() {
  return (
    <section
      id="hikayemiz"
      className="scroll-mt-32 border-y border-[var(--color-saman)] bg-white py-14 md:py-20"
      aria-labelledby="story-title"
    >
      <div className="site-container grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div className="relative aspect-[1.15] overflow-hidden rounded-2xl rounded-tr-[80px] bg-[#f4f6f0]">
            <Image
              src="/images/olive-grove.webp"
              fill
              alt="Zeytinlikte ağaçların arasından süzülen gün ışığı; temsili doğa görseli"
              className="object-cover object-right"
              sizes="(max-width: 1023px) 100vw, 50vw"
            />
            <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs text-[#697266]">
              Temsili doğa görseli
            </span>
          </div>
          <span className="absolute bottom-5 left-5 rounded-lg bg-white/95 px-5 py-3 font-[family-name:var(--font-playfair-display)] text-lg italic">
            Zeytinin gölgesinde bir hikâye.
          </span>
        </div>
        <div>
          <span className="eyebrow mb-4">Bizim hikâyemiz</span>
          <h2 id="story-title" className="section-title mb-6">
            Kökümüz Ocaklar’da.
            <br />
            <span className="italic text-[var(--color-zeytun)]">
              Yerimiz sofranızda.
            </span>
          </h2>
          <p className="mb-5 leading-[1.85] text-[#697266]">
            Bizim için iyi bir sofra, nereden geldiğini bildiğiniz lezzetlerle
            başlar. Ocaklar’ın zeytincilik kültüründen ilham alıyor, bu güzel
            geleneği günlük hayatınıza taşıyoruz.
          </p>
          <p className="mb-7 leading-[1.85] text-[#697266]">
            Sabah kahvaltısındaki bir avuç zeytinden, yemeğinize son dokunuşu
            yapan zeytinyağına kadar; küçük anlara eşlik eden ürünleri özenle
            seçiyoruz.
          </p>
          <ul className="mb-8 space-y-3 text-sm">
            {[
              "Zeytin ve zeytinyağında farklı lezzet seçenekleri",
              "İhtiyacınıza uygun ambalajlar",
              "Ürün seçerken doğrudan bizimle iletişim",
            ].map((text) => (
              <li key={text} className="flex items-start gap-3">
                <Check
                  size={18}
                  className="mt-0.5 shrink-0 text-[var(--color-zeytun)]"
                />
                {text}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Link href="/zeytinin-yolculugu" className="button-primary">
              Zeytinin yolculuğunu izle
            </Link>
            <Link href="/iletisim" className="button-secondary">
              Bizimle tanışın
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
