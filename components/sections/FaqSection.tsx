import Link from "next/link";
import { Plus } from "lucide-react";
const questions = [
  {
    q: "Nasıl sipariş verebilirim?",
    a: "Ürün kartından ambalaj ve adet seçip sipariş listenize ekleyin. Listenizi WhatsApp’ta açarak güncel fiyat, stok ve teslimat bilgisini tek mesajla sorabilirsiniz. Mesajı WhatsApp’ta kendiniz gönderirsiniz.",
  },
  {
    q: "Ürün fiyatlarını nasıl öğrenebilirim?",
    a: "Güncel fiyat ve stok bilgisini WhatsApp üzerinden paylaşıyoruz. Ürün kartındaki “WhatsApp’tan fiyat sor” bağlantısını kullanabilir veya birden fazla ürün için listenizi hazırlayabilirsiniz.",
  },
  {
    q: "Teslimat ve ödeme seçenekleri nelerdir?",
    a: "Teslimat bölgesi, kargo ücreti, tahmini süre ve ödeme seçenekleri için bize yazın. Siparişinizi onaylamadan önce bu bilgileri birlikte netleştirelim.",
  },
  {
    q: "Zeytin ve zeytinyağını nasıl saklamalıyım?",
    a: "Ambalajdaki saklama talimatlarını takip edin. Zeytinyağını ışık ve ısıdan uzakta, kapağı kapalı şekilde saklayın. Açılmış zeytinlerde ürünün etiketindeki koşulları esas alın.",
  },
];
export default function FaqSection() {
  return (
    <section
      className="border-t border-[var(--color-saman)] bg-white py-14 md:py-20"
      aria-labelledby="faq-title"
    >
      <div className="site-container grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div>
          <span className="eyebrow mb-3">Merak ettikleriniz</span>
          <h2 id="faq-title" className="section-title mb-5">
            Aklınızda bir
            <br />
            soru kalmasın.
          </h2>
          <p className="mb-6 max-w-xs leading-relaxed text-[#697266]">
            Ürün seçimi veya sipariş hakkında yardımcı olmaktan mutluluk
            duyarız.
          </p>
          <Link
            href="/iletisim"
            className="text-sm font-bold text-[var(--color-zeytun)] underline underline-offset-4"
          >
            Bize ulaşın
          </Link>
        </div>
        <div>
          {questions.map(({ q, a }) => (
            <details
              key={q}
              className="faq-item border-b border-[var(--color-saman)]"
            >
              <summary className="flex min-h-20 items-center justify-between gap-5 py-5 font-semibold">
                {q}
                <Plus
                  size={19}
                  className="faq-plus shrink-0 text-[var(--color-zeytun)] transition-transform"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-6 pr-7 text-sm leading-[1.85] text-[#697266]">
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
