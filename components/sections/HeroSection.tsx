import Image from "next/image";
import Link from "next/link";
import { Leaf, MapPin, MessageCircle, Sprout } from "lucide-react";
export default function HeroSection() {
  return (
    <section id="top" className="bg-white pt-[108px]" aria-labelledby="hero-title">
      <div className="site-container grid items-center gap-10 pb-12 pt-10 md:grid-cols-2 md:gap-8 md:pb-14 md:pt-14 lg:gap-16 lg:py-16">
        <div className="max-w-xl">
          <span className="eyebrow mb-5 flex items-center gap-2">
            <span className="h-px w-7 bg-[var(--color-toprak)]" />{" "}
            Toprağımızdan, sofranıza
          </span>
          <h1
            id="hero-title"
            className="font-[family-name:var(--font-playfair-display)] text-[clamp(2.8rem,5.4vw,4.8rem)] font-medium leading-[1.12] tracking-[-.055em]"
          >
            İyi lezzetin
            <br />
            kökleri{" "}
            <span className="italic text-[var(--color-zeytun)]">doğada.</span>
          </h1>
          <p className="mb-8 mt-6 max-w-[420px] text-base leading-[1.85] text-[#697266] lg:text-lg">
            Ocaklar’ın zeytin kokan sofralarından size uzanan bir hikâye.
            Zeytin, zeytinyağı ve özenle seçtiğimiz yöresel lezzetlerle tanışın.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/urunler" className="button-primary">
              Ürünleri keşfet
            </Link>
            <Link href="#hikayemiz" className="button-secondary">
              Hikâyemizi okuyun
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[var(--color-saman)] pt-6 text-sm text-[#697266]">
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-[var(--color-zeytun)]" />{" "}
              Balıkesir, Ocaklar
            </span>
            <span className="flex items-center gap-2">
              <Leaf size={16} className="text-[var(--color-zeytun)]" /> Özenle
              seçilen ürünler
            </span>
          </div>
        </div>
        <div className="hero-photo relative mx-auto w-full max-w-[560px]">
          <div className="relative aspect-[1.12] overflow-hidden rounded-[24px] bg-[#f5f6f2] md:rounded-bl-[90px]">
            <Image
              src="/images/sofra-hero.webp"
              fill
              alt="Beyaz sofrada zeytin, zeytinyağı ve taze zeytin dallarından oluşan temsili sunum"
              className="object-cover"
              preload
              sizes="(max-width: 767px) 100vw, 50vw"
            />
            <span className="absolute bottom-4 right-4 rounded-full bg-white/85 px-3 py-1 text-xs text-[#5b6657]">
              Temsili sunum
            </span>
          </div>
          <div className="absolute -bottom-4 left-4 flex items-center gap-3 rounded-xl border border-[var(--color-saman)] bg-white px-5 py-4 shadow-[0_8px_28px_#20372b0d] md:-left-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f4eb] text-[var(--color-zeytun)]">
              <Sprout size={23} strokeWidth={1.5} />
            </span>
            <div>
              <p className="font-[family-name:var(--font-playfair-display)] text-lg">
                Sadelik. Emek. Lezzet.
              </p>
              <p className="mt-1 text-xs text-[#697266]">
                Ocaklar’dan bir parça doğallık.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-y border-[var(--color-saman)]">
        <div className="site-container grid grid-cols-1 divide-y divide-[var(--color-saman)] py-3 text-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            {
              icon: Leaf,
              title: "Yöresel lezzetler",
              text: "Köklü bir sofra geleneği",
            },
            {
              icon: Sprout,
              title: "Özenli seçim",
              text: "Her güne yakışan çeşitler",
            },
            {
              icon: MessageCircle,
              title: "Doğrudan iletişim",
              text: "WhatsApp ile kolayca bilgi alın",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex items-center justify-center gap-3 py-4"
            >
              <Icon
                size={22}
                strokeWidth={1.4}
                className="shrink-0 text-[var(--color-zeytun)]"
              />
              <div>
                <p className="font-bold">{title}</p>
                <p className="mt-1 text-xs text-[#697266]">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
